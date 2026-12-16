<?php
require_once __DIR__ . '/db.php';

$iconsManifestPath = dirname(__DIR__) . '/assets/icons-3d/manifest.json';
$iconManifest = [];
if (is_file($iconsManifestPath)) {
    $decoded = json_decode((string) file_get_contents($iconsManifestPath), true);
    if (is_array($decoded)) {
        $iconManifest = $decoded['icons'] ?? $decoded;
    }
}

$pdo = get_db();
if (!$pdo) {
    json_response([
        'ok' => true,
        'db_connected' => false,
        'ingredients' => [],
        'icons_ready' => $iconManifest,
        'message' => 'ยังไม่เชื่อมต่อ MySQL (กำลังแสดงโหมดรอข้อมูล)',
    ]);
}

try {
    $stmt = $pdo->query(
        'SELECT id, slug, name_th, category_slug, icon_path, is_pantry_staple
         FROM ingredients
         ORDER BY category_slug ASC, id ASC'
    );
    $rows = $stmt->fetchAll();

    json_response([
        'ok' => true,
        'db_connected' => true,
        'ingredients' => $rows,
        'icons_ready' => $iconManifest,
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'db_connected' => true,
        'ingredients' => [],
        'icons_ready' => $iconManifest,
        'error' => 'ไม่สามารถอ่านตาราง ingredients ได้',
    ], 500);
}
