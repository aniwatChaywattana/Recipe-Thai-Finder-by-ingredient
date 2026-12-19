<?php
/**
 * Shared recipe matching, batch ingredient fetching, allergy exclusion,
 * and fridge-aware randomizer helpers for api/recipes.php and api/random.php.
 */

if (
    PHP_SAPI !== 'cli'
    && isset($_SERVER['SCRIPT_FILENAME'])
    && realpath((string) $_SERVER['SCRIPT_FILENAME']) === __FILE__
) {
    http_response_code(403);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => false, 'error' => 'Forbidden'], JSON_UNESCAPED_UNICODE);
    exit;
}

function get_allergy_slug_map(): array
{
    return [
        'ไม่ทานเนื้อวัว' => ['beef'],
        'beef' => ['beef'],
        'แพ้กุ้ง / อาหารทะเล' => ['shrimp', 'fish', 'squid', 'canned_fish', 'crab_stick'],
        'แพ้กุ้ง/อาหารทะเล' => ['shrimp', 'fish', 'squid', 'canned_fish', 'crab_stick'],
        'แพ้อาหารทะเล' => ['shrimp', 'fish', 'squid', 'canned_fish', 'crab_stick'],
        'seafood' => ['shrimp', 'fish', 'squid', 'canned_fish', 'crab_stick'],
        'แพ้ถั่วลิสง' => ['peanut'],
        'peanut' => ['peanut'],
        'ไม่ทานนม / เนย' => ['butter', 'milk'],
        'ไม่ทานนม/เนย' => ['butter', 'milk'],
        'dairy' => ['butter', 'milk'],
        'ไม่ทานหมู' => ['minced_pork', 'pork_belly', 'pork_sausage', 'bacon', 'naem'],
        'pork' => ['minced_pork', 'pork_belly', 'pork_sausage', 'bacon', 'naem'],
    ];
}

function normalize_allergy_key(string $label): string
{
    $collapsed = preg_replace('/\s+/u', ' ', trim($label));
    $text = is_string($collapsed) ? $collapsed : trim($label);
    return function_exists('mb_strtolower')
        ? mb_strtolower($text, 'UTF-8')
        : strtolower($text);
}

function parse_allergy_list($raw): array
{
    if (is_array($raw)) {
        $tokens = $raw;
    } else {
        $str = trim((string) $raw);
        if ($str === '') {
            return [];
        }
        $tokens = explode(',', $str);
    }

    $result = [];
    $seen = [];
    foreach ($tokens as $item) {
        $clean = trim((string) $item);
        if ($clean === '') {
            continue;
        }
        $key = normalize_allergy_key($clean);
        if (!isset($seen[$key])) {
            $seen[$key] = true;
            $result[] = $clean;
        }
    }

    return $result;
}

function resolve_excluded_allergen_slugs(array $allergies): array
{
    if (count($allergies) === 0) {
        return [];
    }

    $map = get_allergy_slug_map();
    $slugs = [];

    foreach ($allergies as $label) {
        $key = normalize_allergy_key((string) $label);
        if (isset($map[$key])) {
            foreach ($map[$key] as $slug) {
                $slugs[$slug] = true;
            }
        }
    }

    return array_keys($slugs);
}

function get_allowed_appliances(): array
{
    return ['pan', 'pot', 'airfryer', 'microwave', 'mortar'];
}

function parse_appliance_list($raw): array
{
    if (is_array($raw)) {
        $tokens = $raw;
    } else {
        $str = trim((string) $raw);
        if ($str === '') {
            return [];
        }
        $tokens = explode(',', $str);
    }

    $allowed = array_flip(get_allowed_appliances());
    $result = [];
    $seen = [];

    foreach ($tokens as $item) {
        if (!is_scalar($item)) {
            continue;
        }
        $slug = strtolower(trim((string) $item));
        if ($slug === '') {
            continue;
        }
        if ($slug === 'all') {
            return [];
        }
        if (isset($allowed[$slug]) && !isset($seen[$slug])) {
            $seen[$slug] = true;
            $result[] = $slug;
        }
    }

    return $result;
}

function parse_bool_flag($raw): bool
{
    if (is_bool($raw)) {
        return $raw;
    }
    if (is_int($raw)) {
        return $raw === 1;
    }
    $val = strtolower(trim((string) $raw));
    return in_array($val, ['1', 'true', 'yes', 'on'], true);
}

function parse_recipe_search_params(array $query): array
{
    $maxTimeRaw = trim((string) ($query['max_time'] ?? 'all'));
    $maxTimeMinutes = ($maxTimeRaw !== '' && $maxTimeRaw !== 'all' && ctype_digit($maxTimeRaw) && (int) $maxTimeRaw > 0)
        ? (int) $maxTimeRaw
        : null;

    $allowedSorts = ['match', 'time', 'calories'];
    $sort = strtolower(trim((string) ($query['sort'] ?? 'match')));
    if (!in_array($sort, $allowedSorts, true)) {
        $sort = 'match';
    }

    $selectedIds = [];
    $selectedSlugs = [];
    if (!empty($query['ingredients'])) {
        $rawIngredients = is_array($query['ingredients'])
            ? $query['ingredients']
            : explode(',', (string) $query['ingredients']);

        foreach ($rawIngredients as $raw) {
            $token = trim((string) $raw);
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

    $appliances = parse_appliance_list($query['appliance'] ?? ($query['appliances'] ?? 'all'));
    $applianceString = count($appliances) > 0 ? implode(',', $appliances) : 'all';
    $strictPantry = parse_bool_flag($query['strict_pantry'] ?? false);

    $allergies = parse_allergy_list($query['allergies'] ?? '');
    $excludedSlugs = resolve_excluded_allergen_slugs($allergies);

    $excludeIdRaw = trim((string) ($query['exclude_id'] ?? ''));
    $excludeId = ($excludeIdRaw !== '' && ctype_digit($excludeIdRaw) && (int) $excludeIdRaw > 0)
        ? (int) $excludeIdRaw
        : null;

    return [
        'selected_ids' => $selectedIds,
        'selected_slugs' => $selectedSlugs,
        'has_selected_ingredients' => (count($selectedIds) > 0 || count($selectedSlugs) > 0),
        'spice' => trim((string) ($query['spice'] ?? 'all')),
        'appliance' => $applianceString,
        'appliances' => $appliances,
        'strict_pantry' => $strictPantry,
        'max_time' => $maxTimeMinutes,
        'q' => trim((string) ($query['q'] ?? '')),
        'sort' => $sort,
        'allergies' => $allergies,
        'excluded_allergen_slugs' => $excludedSlugs,
        'exclude_id' => $excludeId,
    ];
}

function normalize_recipe_row(array $recipe): array
{
    $recipe['id'] = (int) ($recipe['id'] ?? 0);
    $recipe['prep_minutes'] = (int) ($recipe['prep_minutes'] ?? 0);
    $recipe['calories'] = (int) ($recipe['calories'] ?? 0);
    $recipe['servings'] = (int) ($recipe['servings'] ?? 2);

    if (array_key_exists('steps_json', $recipe)) {
        $recipe['steps'] = json_decode((string) ($recipe['steps_json'] ?? '[]'), true) ?: [];
        unset($recipe['steps_json']);
    } elseif (!isset($recipe['steps']) || !is_array($recipe['steps'])) {
        $recipe['steps'] = [];
    }

    return $recipe;
}

function fetch_recipes_ingredients_batch(PDO $pdo, array $recipeIds): array
{
    $ids = [];
    foreach ($recipeIds as $id) {
        $intId = (int) $id;
        if ($intId > 0) {
            $ids[$intId] = $intId;
        }
    }
    $ids = array_values($ids);

    if (count($ids) === 0) {
        return [];
    }

    $grouped = [];
    foreach ($ids as $id) {
        $grouped[$id] = [];
    }

    $placeholders = implode(', ', array_fill(0, count($ids), '?'));
    $sql = "SELECT ri.recipe_id,
                   i.id, i.slug, i.name_th, i.category_slug, i.icon_path, i.is_pantry_staple,
                   ri.amount_text, ri.is_optional, ri.substitute_note
            FROM recipe_ingredients ri
            INNER JOIN ingredients i ON i.id = ri.ingredient_id
            WHERE ri.recipe_id IN ($placeholders)
            ORDER BY ri.recipe_id ASC, ri.is_optional ASC, i.is_pantry_staple ASC, i.id ASC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($ids);

    foreach ($stmt->fetchAll() as $row) {
        $rid = (int) $row['recipe_id'];
        unset($row['recipe_id']);
        $row['id'] = (int) $row['id'];
        $row['is_pantry_staple'] = (int) $row['is_pantry_staple'];
        $row['is_optional'] = (int) $row['is_optional'];
        $grouped[$rid][] = $row;
    }

    return $grouped;
}

function fetch_recipe_ingredients(PDO $pdo, int $recipeId): array
{
    if ($recipeId <= 0) {
        return [];
    }
    $batch = fetch_recipes_ingredients_batch($pdo, [$recipeId]);
    return $batch[$recipeId] ?? [];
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

function recipe_contains_allergen(array $ingredients, array $excludedSlugLookup): bool
{
    if (count($excludedSlugLookup) === 0) {
        return false;
    }

    foreach ($ingredients as $item) {
        $slug = strtolower((string) ($item['slug'] ?? ''));
        if ($slug !== '' && isset($excludedSlugLookup[$slug])) {
            return true;
        }
    }

    return false;
}

function match_recipes_in_memory(array $recipeRows, array $ingredientsByRecipeId, array $params): array
{
    $selectedIds = $params['selected_ids'] ?? [];
    $selectedSlugs = $params['selected_slugs'] ?? [];
    $hasSelectedIngredients = (bool) ($params['has_selected_ingredients'] ?? false);
    $strictPantry = (bool) ($params['strict_pantry'] ?? false);
    $sort = (string) ($params['sort'] ?? 'match');
    $excludedSlugs = $params['excluded_allergen_slugs'] ?? [];
    $excludedSlugLookup = count($excludedSlugs) > 0 ? array_fill_keys($excludedSlugs, true) : [];

    $exactMatches = [];
    $nearMatches = [];
    $allSafe = [];
    $excludedByAllergyCount = 0;

    foreach ($recipeRows as $row) {
        $r = normalize_recipe_row($row);
        $rid = $r['id'];
        $ings = $ingredientsByRecipeId[$rid] ?? [];
        $r['ingredients'] = $ings;

        if (recipe_contains_allergen($ings, $excludedSlugLookup)) {
            $excludedByAllergyCount++;
            continue;
        }

        if ($strictPantry) {
            // Strict pantry mode: pantry staples (is_pantry_staple = 1, is_optional = 0) count as required
            $required = array_values(array_filter(
                $ings,
                static fn (array $item): bool => ((int) ($item['is_optional'] ?? 0) === 0)
            ));
        } else {
            // Default mode: pantry staples (is_pantry_staple = 1) and optional ingredients do not count as missing
            $required = array_values(array_filter(
                $ings,
                static fn (array $item): bool => ((int) ($item['is_optional'] ?? 0) === 0) && ((int) ($item['is_pantry_staple'] ?? 0) === 0)
            ));
        }

        if (count($required) === 0) {
            $required = $ings;
        }

        $totalReq = count($required);
        $matchedReq = 0;
        $missing = [];
        $substitutions = [];

        foreach ($required as $item) {
            $itemId = (int) ($item['id'] ?? 0);
            $itemSlug = strtolower((string) ($item['slug'] ?? ''));
            $isMatched = in_array($itemId, $selectedIds, true)
                || ($itemSlug !== '' && in_array($itemSlug, $selectedSlugs, true));

            if ($isMatched) {
                $matchedReq++;
            } else {
                $missing[] = [
                    'id' => $itemId,
                    'slug' => $item['slug'] ?? '',
                    'name_th' => $item['name_th'] ?? '',
                    'icon_path' => $item['icon_path'] ?? null,
                    'substitute_note' => $item['substitute_note'] ?? null,
                ];
                if (!empty($item['substitute_note'])) {
                    $substitutions[] = ($item['name_th'] ?? '') . ': ' . $item['substitute_note'];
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
            $allSafe[] = $r;
            continue;
        }

        $matchPercent = $totalReq > 0 ? (int) round(($matchedReq / $totalReq) * 100) : 100;
        $r['match_percent'] = $matchPercent;
        $r['matched_count'] = $matchedReq;
        $r['required_count'] = $totalReq;
        $r['missing_count'] = count($missing);
        $r['missing_ingredients'] = $missing;
        $r['substitutions'] = $substitutions;

        $allSafe[] = $r;

        if ($r['missing_count'] === 0) {
            $exactMatches[] = $r;
        } elseif ($r['missing_count'] <= 2 && $matchedReq > 0) {
            $nearMatches[] = $r;
        }
    }

    sort_recipe_matches($exactMatches, $sort);
    sort_recipe_matches($nearMatches, $sort);

    return [
        'exact_matches' => $exactMatches,
        'near_matches' => $nearMatches,
        'all_safe' => $allSafe,
        'excluded_by_allergy_count' => $excludedByAllergyCount,
    ];
}

function fetch_filtered_recipe_rows(PDO $pdo, array $params): array
{
    $sql = 'SELECT * FROM recipes WHERE 1=1';
    $bind = [];

    $spice = (string) ($params['spice'] ?? 'all');
    $appliances = parse_appliance_list($params['appliances'] ?? ($params['appliance'] ?? 'all'));
    $maxTime = $params['max_time'] ?? null;
    $query = (string) ($params['q'] ?? '');

    if ($spice !== '' && $spice !== 'all') {
        $sql .= ' AND spice_level = ?';
        $bind[] = $spice;
    }
    if (count($appliances) > 0) {
        $placeholders = implode(', ', array_fill(0, count($appliances), '?'));
        $sql .= " AND appliance IN ($placeholders)";
        foreach ($appliances as $appSlug) {
            $bind[] = $appSlug;
        }
    }
    if ($maxTime !== null) {
        $sql .= ' AND prep_minutes <= ?';
        $bind[] = (int) $maxTime;
    }
    if ($query !== '') {
        $sql .= ' AND (title_th LIKE ? OR title_en LIKE ? OR description_th LIKE ? OR EXISTS ('
            . 'SELECT 1 FROM recipe_ingredients ri_q '
            . 'INNER JOIN ingredients i_q ON i_q.id = ri_q.ingredient_id '
            . 'WHERE ri_q.recipe_id = recipes.id '
            . 'AND (i_q.name_th LIKE ? OR i_q.slug LIKE ?)'
            . '))';
        $like = '%' . $query . '%';
        $bind[] = $like;
        $bind[] = $like;
        $bind[] = $like;
        $bind[] = $like;
        $bind[] = $like;
    }

    $sql .= ' ORDER BY id ASC';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($bind);
    return $stmt->fetchAll();
}

function search_recipes(PDO $pdo, array $params): array
{
    $recipeRows = fetch_filtered_recipe_rows($pdo, $params);
    if (count($recipeRows) === 0) {
        return [
            'exact_matches' => [],
            'near_matches' => [],
            'all_safe' => [],
            'excluded_by_allergy_count' => 0,
        ];
    }

    $recipeIds = array_map(static fn (array $row): int => (int) $row['id'], $recipeRows);
    $ingredientsByRecipeId = fetch_recipes_ingredients_batch($pdo, $recipeIds);

    return match_recipes_in_memory($recipeRows, $ingredientsByRecipeId, $params);
}

function pick_random_from_pool(array $pool, ?int $excludeId = null): ?array
{
    $count = count($pool);
    if ($count === 0) {
        return null;
    }

    $candidates = array_values($pool);
    if ($excludeId !== null && $count > 1) {
        $filtered = array_values(array_filter(
            $candidates,
            static fn (array $recipe): bool => (int) ($recipe['id'] ?? 0) !== $excludeId
        ));
        if (count($filtered) > 0) {
            $candidates = $filtered;
        }
    }

    return $candidates[random_int(0, count($candidates) - 1)];
}

function pick_smart_random_recipe(PDO $pdo, array $params): array
{
    $search = search_recipes($pdo, $params);

    if (count($search['exact_matches']) > 0) {
        $pool = $search['exact_matches'];
        $matchTier = 'exact';
        $excludedCount = $search['excluded_by_allergy_count'];
    } elseif (count($search['near_matches']) > 0) {
        $pool = $search['near_matches'];
        $matchTier = 'near';
        $excludedCount = $search['excluded_by_allergy_count'];
    } else {
        $appliances = parse_appliance_list($params['appliances'] ?? ($params['appliance'] ?? 'all'));
        $hasSqlFilters = (($params['spice'] ?? 'all') !== '' && ($params['spice'] ?? 'all') !== 'all')
            || (count($appliances) > 0)
            || (($params['max_time'] ?? null) !== null)
            || (($params['q'] ?? '') !== '');

        if ($hasSqlFilters) {
            $relaxedParams = $params;
            $relaxedParams['spice'] = 'all';
            $relaxedParams['appliance'] = 'all';
            $relaxedParams['appliances'] = [];
            $relaxedParams['max_time'] = null;
            $relaxedParams['q'] = '';
            $fallback = search_recipes($pdo, $relaxedParams);
            $pool = $fallback['all_safe'];
            $excludedCount = $fallback['excluded_by_allergy_count'];
        } else {
            $pool = $search['all_safe'];
            $excludedCount = $search['excluded_by_allergy_count'];
        }
        $matchTier = 'all';
    }

    $poolSize = count($pool);
    $recipe = pick_random_from_pool($pool, $params['exclude_id'] ?? null);

    return [
        'recipe' => $recipe,
        'match_tier' => $matchTier,
        'pool_size' => $poolSize,
        'excluded_by_allergy_count' => $excludedCount,
    ];
}
