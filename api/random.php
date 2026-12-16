<?php
require_once __DIR__ . '/db.php';

$pdo = get_db();
if (!$pdo) {
    json_response([
        'ok' => true,
        'db_connected' => false,
        'recipe' => null,
        'message' => 'ยังไม่เชื่อมต่อ MySQL หรือยังไม่มีเมนูอาหารในฐานข้อมูล',
    ]);
}

try {
    $stmt = $pdo->query('SELECT * FROM recipes ORDER BY RAND() LIMIT 1');
    $recipe = $stmt->fetch();

    if (!$recipe) {
        json_response([
            'ok' => true,
            'db_connected' => true,
            'recipe' => null,
            'message' => 'ยังไม่มีสูตรอาหารในฐานข้อมูลสำหรับสุ่ม',
        ]);
    }

    $recipe['id'] = (int) $recipe['id'];
    $recipe['prep_minutes'] = (int) ($recipe['prep_minutes'] ?? 0);
    $recipe['calories'] = (int) ($recipe['calories'] ?? 0);
    $recipe['servings'] = (int) ($recipe['servings'] ?? 2);
    $recipe['steps'] = json_decode((string) ($recipe['steps_json'] ?? '[]'), true) ?: [];
    unset($recipe['steps_json']);

    json_response([
        'ok' => true,
        'db_connected' => true,
        'recipe' => $recipe,
    ]);
} catch (Throwable $e) {
    json_response(['ok' => false, 'db_connected' => true, 'error' => 'ไม่สามารถสุ่มเมนูได้'], 500);
}
