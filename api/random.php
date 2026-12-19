<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/recipe_matcher.php';

$pdo = get_db();
$params = parse_recipe_search_params($_GET);

$filtersPayload = [
    'appliance' => $params['appliance'],
    'appliances' => $params['appliances'],
    'strict_pantry' => $params['strict_pantry'],
    'max_time' => $params['max_time'] ?? 'all',
    'allergies' => $params['allergies'],
];

if (!$pdo) {
    json_response([
        'ok' => true,
        'db_connected' => false,
        'recipe' => null,
        'match_tier' => null,
        'pool_size' => 0,
        'filters' => $filtersPayload,
        'message' => 'ยังไม่เชื่อมต่อ MySQL หรือยังไม่มีเมนูอาหารในฐานข้อมูล',
    ]);
}

try {
    $picked = pick_smart_random_recipe($pdo, $params);

    if ($picked['recipe'] === null) {
        json_response([
            'ok' => true,
            'db_connected' => true,
            'recipe' => null,
            'match_tier' => $picked['match_tier'],
            'pool_size' => 0,
            'excluded_by_allergy_count' => $picked['excluded_by_allergy_count'],
            'filters' => $filtersPayload,
            'message' => 'ยังไม่มีสูตรอาหารในฐานข้อมูลที่ตรงเงื่อนไขสำหรับสุ่ม',
        ]);
    }

    json_response([
        'ok' => true,
        'db_connected' => true,
        'recipe' => $picked['recipe'],
        'match_tier' => $picked['match_tier'],
        'pool_size' => $picked['pool_size'],
        'excluded_by_allergy_count' => $picked['excluded_by_allergy_count'],
        'filters' => $filtersPayload,
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'db_connected' => true,
        'error' => 'ไม่สามารถสุ่มเมนูได้',
    ], 500);
}
