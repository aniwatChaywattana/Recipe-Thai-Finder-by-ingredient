<?php
require_once __DIR__ . '/db.php';

$pdo = get_db();
if (!$pdo) {
    json_response([
        'ok' => true,
        'db_connected' => false,
        'exact_matches' => [],
        'near_matches' => [],
        'recipe' => null,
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
    return $stmt->fetchAll();
}

// 1. ดึงรายละเอียดสูตรเดี่ยว
if (isset($_GET['id']) && is_numeric($_GET['id'])) {
    $recipeId = (int) $_GET['id'];
    try {
        $stmt = $pdo->prepare('SELECT * FROM recipes WHERE id = ? LIMIT 1');
        $stmt->execute([$recipeId]);
        $recipe = $stmt->fetch();

        if (!$recipe) {
            json_response(['ok' => false, 'error' => 'ไม่พบสูตรอาหาร'], 404);
        }

        $recipe['steps'] = json_decode((string) $recipe['steps_json'], true) ?: [];
        unset($recipe['steps_json']);
        $recipe['ingredients'] = fetch_recipe_ingredients($pdo, $recipeId);

        json_response([
            'ok' => true,
            'db_connected' => true,
            'recipe' => $recipe,
        ]);
    } catch (Throwable $e) {
        json_response(['ok' => false, 'error' => 'ไม่สามารถอ่านข้อมูลสูตรอาหารได้'], 500);
    }
}

// 2. ค้นหาและจับคู่วัตถุดิบ (Exact 100% + Near-Match ขาด 1-2 อย่าง)
$selectedIds = [];
if (!empty($_GET['ingredients'])) {
    foreach (explode(',', (string) $_GET['ingredients']) as $raw) {
        if (is_numeric(trim($raw))) {
            $selectedIds[] = (int) trim($raw);
        }
    }
    $selectedIds = array_values(array_unique($selectedIds));
}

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

    foreach ($recipes as $r) {
        $rid = (int) $r['id'];
        $ings = fetch_recipe_ingredients($pdo, $rid);
        $r['steps'] = json_decode((string) $r['steps_json'], true) ?: [];
        unset($r['steps_json']);
        $r['ingredients'] = $ings;

        $required = array_values(array_filter(
            $ings,
            fn ($item) => ((int) $item['is_optional'] === 0) && ((int) $item['is_pantry_staple'] === 0)
        ));

        if (count($required) === 0) {
            $required = $ings;
        }

        $totalReq = count($required);
        $matchedReq = 0;
        $missing = [];
        $substitutions = [];

        foreach ($required as $item) {
            if (in_array((int) $item['id'], $selectedIds, true)) {
                $matchedReq++;
            } else {
                $missing[] = [
                    'id' => (int) $item['id'],
                    'name_th' => $item['name_th'],
                    'icon_path' => $item['icon_path'],
                    'substitute_note' => $item['substitute_note'],
                ];
                if (!empty($item['substitute_note'])) {
                    $substitutions[] = $item['name_th'] . ': ' . $item['substitute_note'];
                }
            }
        }

        $matchPercent = $totalReq > 0 ? (int) round(($matchedReq / $totalReq) * 100) : 100;
        $r['match_percent'] = $matchPercent;
        $r['matched_count'] = $matchedReq;
        $r['required_count'] = $totalReq;
        $r['missing_count'] = count($missing);
        $r['missing_ingredients'] = $missing;
        $r['substitutions'] = $substitutions;

        if (count($selectedIds) === 0) {
            $exactMatches[] = $r;
        } elseif (count($missing) === 0) {
            $exactMatches[] = $r;
        } elseif (count($missing) <= 2 && $matchedReq > 0) {
            $nearMatches[] = $r;
        }
    }

    usort($nearMatches, fn ($a, $b) => $b['match_percent'] <=> $a['match_percent']);

    json_response([
        'ok' => true,
        'db_connected' => true,
        'exact_matches' => $exactMatches,
        'near_matches' => $nearMatches,
    ]);
} catch (Throwable $e) {
    json_response(['ok' => false, 'error' => 'ไม่สามารถค้นหาสูตรอาหารได้'], 500);
}
