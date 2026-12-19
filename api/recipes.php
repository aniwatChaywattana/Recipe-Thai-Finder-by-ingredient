<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/recipe_matcher.php';

$pdo = get_db();
$params = parse_recipe_search_params($_GET);

if (!$pdo) {
    json_response([
        'ok' => true,
        'db_connected' => false,
        'exact_matches' => [],
        'near_matches' => [],
        'recipe' => null,
        'excluded_by_allergy_count' => 0,
        'filters' => [
            'appliance' => $params['appliance'],
            'appliances' => $params['appliances'],
            'strict_pantry' => $params['strict_pantry'],
            'max_time' => $params['max_time'] ?? 'all',
            'sort' => $params['sort'],
            'allergies' => $params['allergies'],
        ],
        'message' => 'ยังไม่เชื่อมต่อ MySQL (กำลังแสดงโหมดรอข้อมูล)',
    ]);
}

// 1. ดึงรายละเอียดสูตรเดี่ยว (2 queries: สูตร 1 + วัตถุดิบของสูตร 1)
if (isset($_GET['id']) && is_numeric($_GET['id'])) {
    $recipeId = (int) $_GET['id'];
    try {
        $stmt = $pdo->prepare('SELECT * FROM recipes WHERE id = ? LIMIT 1');
        $stmt->execute([$recipeId]);
        $recipe = $stmt->fetch();

        if (!$recipe) {
            json_response([
                'ok' => false,
                'db_connected' => true,
                'recipe' => null,
                'error' => 'ไม่พบสูตรอาหาร',
            ], 404);
        }

        $recipe = normalize_recipe_row($recipe);
        $recipe['ingredients'] = fetch_recipe_ingredients($pdo, $recipeId);

        json_response([
            'ok' => true,
            'db_connected' => true,
            'recipe' => $recipe,
        ]);
    } catch (Throwable $e) {
        json_response([
            'ok' => false,
            'db_connected' => true,
            'error' => 'ไม่สามารถอ่านข้อมูลสูตรอาหารได้',
        ], 500);
    }
}

// 2. ค้นหาและจับคู่วัตถุดิบ (Batched <= 2 SQL queries, รองรับกรองอาหารที่แพ้, Exact 100% + Near-Match ขาด 1-2 อย่าง)
try {
    $result = search_recipes($pdo, $params);

    json_response([
        'ok' => true,
        'db_connected' => true,
        'exact_matches' => $result['exact_matches'],
        'near_matches' => $result['near_matches'],
        'excluded_by_allergy_count' => $result['excluded_by_allergy_count'],
        'filters' => [
            'appliance' => $params['appliance'],
            'appliances' => $params['appliances'],
            'strict_pantry' => $params['strict_pantry'],
            'max_time' => $params['max_time'] ?? 'all',
            'sort' => $params['sort'],
            'allergies' => $params['allergies'],
        ],
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'db_connected' => true,
        'error' => 'ไม่สามารถค้นหาสูตรอาหารได้',
    ], 500);
}
