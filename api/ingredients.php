<?php
require_once __DIR__ . '/db.php';

$iconsManifestPath = dirname(__DIR__) . '/assets/icons-3d/manifest.json';
$manifestMap = [];
if (is_file($iconsManifestPath)) {
    $decoded = json_decode((string) file_get_contents($iconsManifestPath), true);
    if (is_array($decoded)) {
        $manifestMap = is_array($decoded['icons'] ?? null) ? $decoded['icons'] : $decoded;
    }
}

// 22 ready 3D icons ordered in the exact 4 Figma Mobile Lite categories
$figmaIconCatalog = [
    // meat (5)
    ['slug' => 'minced_pork', 'thai_name' => 'หมูสับ', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'chicken', 'thai_name' => 'ไก่', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'shrimp', 'thai_name' => 'กุ้ง', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'fish', 'thai_name' => 'ปลา', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'squid', 'thai_name' => 'หมึก', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    // veg (7)
    ['slug' => 'basil', 'thai_name' => 'ใบกะเพรา', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'garlic', 'thai_name' => 'กระเทียม', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'chili', 'thai_name' => 'พริกขี้หนู', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'kale', 'thai_name' => 'คะน้า', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'lime', 'thai_name' => 'มะนาว', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'shallot', 'thai_name' => 'หอมแดง', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'tomato', 'thai_name' => 'มะเขือเทศ', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    // egg_tofu (3)
    ['slug' => 'egg', 'thai_name' => 'ไข่ไก่', 'category_slug' => 'egg_tofu', 'is_pantry_staple' => 0],
    ['slug' => 'tofu', 'thai_name' => 'เต้าหู้ไข่', 'category_slug' => 'egg_tofu', 'is_pantry_staple' => 0],
    ['slug' => 'noodles', 'thai_name' => 'เส้น/วุ้นเส้น', 'category_slug' => 'egg_tofu', 'is_pantry_staple' => 0],
    // pantry (7)
    ['slug' => 'fish_sauce', 'thai_name' => 'น้ำปลา', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'curry_paste', 'thai_name' => 'พริกแกง', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'coconut_milk', 'thai_name' => 'กะทิ', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'oyster_sauce', 'thai_name' => 'ซอสหอย', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'oil', 'thai_name' => 'น้ำมันพืช', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'palm_sugar', 'thai_name' => 'น้ำตาลปี๊บ', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'lemongrass', 'thai_name' => 'ข่า/ตะไคร้', 'category_slug' => 'pantry', 'is_pantry_staple' => 0],
];

$iconsReady = [];
foreach ($figmaIconCatalog as $item) {
    $slug = $item['slug'];
    $rawPath = isset($manifestMap[$slug]) && is_string($manifestMap[$slug])
        ? $manifestMap[$slug]
        : 'assets/icons-3d/' . $slug . '.png';
    $iconPath = ltrim($rawPath, './');

    $iconsReady[] = [
        'slug' => $slug,
        'thai_name' => $item['thai_name'],
        'category_slug' => $item['category_slug'],
        'icon_path' => $iconPath,
        'is_pantry_staple' => (int) $item['is_pantry_staple'],
    ];
}

$pdo = get_db();
if (!$pdo) {
    json_response([
        'ok' => true,
        'db_connected' => false,
        'ingredients' => [],
        'icons_ready' => $iconsReady,
        'message' => 'ยังไม่เชื่อมต่อ MySQL (กำลังแสดงโหมดรอข้อมูล)',
    ]);
}

try {
    $stmt = $pdo->query(
        'SELECT id, slug, name_th, category_slug, icon_path, is_pantry_staple
         FROM ingredients
         ORDER BY category_slug ASC, id ASC'
    );
    $rows = array_map(static function (array $row): array {
        $row['id'] = (int) $row['id'];
        $row['is_pantry_staple'] = (int) $row['is_pantry_staple'];
        return $row;
    }, $stmt->fetchAll());

    json_response([
        'ok' => true,
        'db_connected' => true,
        'ingredients' => $rows,
        'icons_ready' => $iconsReady,
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'db_connected' => true,
        'ingredients' => [],
        'icons_ready' => $iconsReady,
        'error' => 'ไม่สามารถอ่านตาราง ingredients ได้',
    ], 500);
}
