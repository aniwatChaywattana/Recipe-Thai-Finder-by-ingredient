<?php
require_once __DIR__ . '/db.php';

$pdo = get_db();

$maxTimeRaw = trim((string) ($_GET['max_time'] ?? 'all'));
$maxTimeMinutes = ($maxTimeRaw !== '' && $maxTimeRaw !== 'all' && ctype_digit($maxTimeRaw) && (int) $maxTimeRaw > 0)
    ? (int) $maxTimeRaw
    : null;

$allowedSorts = ['match', 'time', 'calories'];
$sort = strtolower(trim((string) ($_GET['sort'] ?? 'match')));
if (!in_array($sort, $allowedSorts, true)) {
    $sort = 'match';
}

if (!$pdo) {
    json_response([
        'ok' => true,
        'db_connected' => false,
        'exact_matches' => [],
        'near_matches' => [],
        'recipe' => null,
        'filters' => [
            'max_time' => $maxTimeMinutes ?? 'all',
            'sort' => $sort,
        ],
        'message' => 'ยังไม่เชื่อมต่อ MySQL (กำลังแสดงโหมดรอข้อมูล)',
    ]);
}

function fetch_recipe_ingredients(PDO $pdo, int $recipeId): array
{
    $stmt = $pdo->prepare(
        'SELECT i.id, i.slug, i.name_th, i.category_slug, i.icon_path, i.is_pantry_staple,
                ri.amount_text, ri.is_optional, ri.substitute_note
         FROM recipe_ingredients ri
         INNER JOIN ingredients i ON i.id = ri.ingredient_id
         WHERE ri.recipe_id = ?
         ORDER BY ri.is_optional ASC, i.is_pantry_staple ASC, i.id ASC'
    );
    $stmt->execute([$recipeId]);
    return array_map(static function (array $row): array {
        $row['id'] = (int) $row['id'];
        $row['is_pantry_staple'] = (int) $row['is_pantry_staple'];
        $row['is_optional'] = (int) $row['is_optional'];
        return $row;
    }, $stmt->fetchAll());
}

function normalize_recipe_row(array $recipe): array
{
    $recipe['id'] = (int) $recipe['id'];
    $recipe['prep_minutes'] = (int) ($recipe['prep_minutes'] ?? 0);
    $recipe['calories'] = (int) ($recipe['calories'] ?? 0);
    $recipe['servings'] = (int) ($recipe['servings'] ?? 2);
    $recipe['steps'] = json_decode((string) ($recipe['steps_json'] ?? '[]'), true) ?: [];
    unset($recipe['steps_json']);
    return $recipe;
}

function sort_recipe_matches(array &$list, string $sort): void
{
    usort($list, static function (array $a, array $b) use ($sort): int {
        if ($sort === 'time') {
            return ($a['prep_minutes'] <=> $b['prep_minutes'])
                ?: ($b['match_percent'] <=> $a['match_percent'])
                ?: ($a['missing_count'] <=> $b['missing_count'])
                ?: ($a['id'] <=> $b['id']);
        }
        if ($sort === 'calories') {
            return ($a['calories'] <=> $b['calories'])
                ?: ($b['match_percent'] <=> $a['match_percent'])
                ?: ($a['missing_count'] <=> $b['missing_count'])
                ?: ($a['id'] <=> $b['id']);
        }
        // Default: 'match'
        return ($b['match_percent'] <=> $a['match_percent'])
            ?: ($a['missing_count'] <=> $b['missing_count'])
            ?: ($a['prep_minutes'] <=> $b['prep_minutes'])
            ?: ($a['id'] <=> $b['id']);
    });
}

// 1. ดึงรายละเอียดสูตรเดี่ยว
if (isset($_GET['id']) && is_numeric($_GET['id'])) {
    $recipeId = (int) $_GET['id'];
    try {
        $stmt = $pdo->prepare('SELECT * FROM recipes WHERE id = ? LIMIT 1');
        $stmt->execute([$recipeId]);
        $recipe = $stmt->fetch();

        if (!$recipe) {
            json_response(['ok' => false, 'db_connected' => true, 'recipe' => null, 'error' => 'ไม่พบสูตรอาหาร'], 404);
        }

        $recipe = normalize_recipe_row($recipe);
        $recipe['ingredients'] = fetch_recipe_ingredients($pdo, $recipeId);

        json_response([
            'ok' => true,
            'db_connected' => true,
            'recipe' => $recipe,
        ]);
    } catch (Throwable $e) {
        json_response(['ok' => false, 'db_connected' => true, 'error' => 'ไม่สามารถอ่านข้อมูลสูตรอาหารได้'], 500);
    }
}

// 2. ค้นหาและจับคู่วัตถุดิบ (รองรับทั้ง numeric IDs และ slugs, Exact 100% + Near-Match ขาด 1-2 อย่าง)
$selectedIds = [];
$selectedSlugs = [];
if (!empty($_GET['ingredients'])) {
    foreach (explode(',', (string) $_GET['ingredients']) as $raw) {
        $token = trim($raw);
        if ($token === '') {
            continue;
        }
        if (ctype_digit($token)) {
            $selectedIds[] = (int) $token;
        } else {
            $selectedSlugs[] = strtolower($token);
        }
    }
    $selectedIds = array_values(array_unique($selectedIds));
    $selectedSlugs = array_values(array_unique($selectedSlugs));
}
$hasSelectedIngredients = (count($selectedIds) > 0 || count($selectedSlugs) > 0);

$spice = trim((string) ($_GET['spice'] ?? 'all'));
$appliance = trim((string) ($_GET['appliance'] ?? 'all'));
$query = trim((string) ($_GET['q'] ?? ''));

try {
    $sql = 'SELECT * FROM recipes WHERE 1=1';
    $params = [];

    if ($spice !== '' && $spice !== 'all') {
        $sql .= ' AND spice_level = ?';
        $params[] = $spice;
    }
    if ($appliance !== '' && $appliance !== 'all') {
        $sql .= ' AND appliance = ?';
        $params[] = $appliance;
    }
    if ($maxTimeMinutes !== null) {
        $sql .= ' AND prep_minutes <= ?';
        $params[] = $maxTimeMinutes;
    }
    if ($query !== '') {
        $sql .= ' AND (title_th LIKE ? OR title_en LIKE ? OR description_th LIKE ?)';
        $like = '%' . $query . '%';
        $params[] = $like;
        $params[] = $like;
        $params[] = $like;
    }

    $sql .= ' ORDER BY id ASC';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $recipes = $stmt->fetchAll();

    $exactMatches = [];
    $nearMatches = [];

    foreach ($recipes as $row) {
        $r = normalize_recipe_row($row);
        $rid = $r['id'];
        $ings = fetch_recipe_ingredients($pdo, $rid);
        $r['ingredients'] = $ings;

        // Pantry staples (is_pantry_staple = 1) and optional ingredients do not count as missing
        $required = array_values(array_filter(
            $ings,
            static fn (array $item): bool => ((int) $item['is_optional'] === 0) && ((int) $item['is_pantry_staple'] === 0)
        ));

        if (count($required) === 0) {
            $required = $ings;
        }

        $totalReq = count($required);
        $matchedReq = 0;
        $missing = [];
        $substitutions = [];

        foreach ($required as $item) {
            $itemId = (int) $item['id'];
            $itemSlug = strtolower((string) ($item['slug'] ?? ''));
            $isMatched = in_array($itemId, $selectedIds, true)
                || ($itemSlug !== '' && in_array($itemSlug, $selectedSlugs, true));

            if ($isMatched) {
                $matchedReq++;
            } else {
                $missing[] = [
                    'id' => $itemId,
                    'slug' => $item['slug'] ?? '',
                    'name_th' => $item['name_th'],
                    'icon_path' => $item['icon_path'],
                    'substitute_note' => $item['substitute_note'],
                ];
                if (!empty($item['substitute_note'])) {
                    $substitutions[] = $item['name_th'] . ': ' . $item['substitute_note'];
                }
            }
        }

        if (!$hasSelectedIngredients) {
            $r['match_percent'] = 100;
            $r['matched_count'] = $totalReq;
            $r['required_count'] = $totalReq;
            $r['missing_count'] = 0;
            $r['missing_ingredients'] = [];
            $r['substitutions'] = [];
            $exactMatches[] = $r;
            continue;
        }

        $matchPercent = $totalReq > 0 ? (int) round(($matchedReq / $totalReq) * 100) : 100;
        $r['match_percent'] = $matchPercent;
        $r['matched_count'] = $matchedReq;
        $r['required_count'] = $totalReq;
        $r['missing_count'] = count($missing);
        $r['missing_ingredients'] = $missing;
        $r['substitutions'] = $substitutions;

        if ($r['missing_count'] === 0) {
            $exactMatches[] = $r;
        } elseif ($r['missing_count'] <= 2 && $matchedReq > 0) {
            $nearMatches[] = $r;
        }
    }

    sort_recipe_matches($exactMatches, $sort);
    sort_recipe_matches($nearMatches, $sort);

    json_response([
        'ok' => true,
        'db_connected' => true,
        'exact_matches' => $exactMatches,
        'near_matches' => $nearMatches,
        'filters' => [
            'max_time' => $maxTimeMinutes ?? 'all',
            'sort' => $sort,
        ],
    ]);
} catch (Throwable $e) {
    json_response(['ok' => false, 'db_connected' => true, 'error' => 'ไม่สามารถค้นหาสูตรอาหารได้'], 500);
}
