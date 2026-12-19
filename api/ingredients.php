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

// 48 ready 3D icons ordered in the exact 4 Figma Mobile Lite categories (meat 12 / veg 19 / egg_tofu 5 / pantry 12)
$figmaIconCatalog = [
    // meat (12)
    ['slug' => 'minced_pork', 'thai_name' => 'หมูสับ / เนื้อหมู', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'pork_belly', 'thai_name' => 'หมูสามชั้น / หมูกรอบ', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'chicken', 'thai_name' => 'เนื้อไก่', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'beef', 'thai_name' => 'เนื้อวัว', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'shrimp', 'thai_name' => 'กุ้งสด', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'fish', 'thai_name' => 'เนื้อปลา / ปลาทู', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'squid', 'thai_name' => 'ปลาหมึก', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'canned_fish', 'thai_name' => 'ปลากระป๋อง', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'pork_sausage', 'thai_name' => 'หมูยอ / กุนเชียง / ไส้กรอก', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'bacon', 'thai_name' => 'เบคอน', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'naem', 'thai_name' => 'แหนม', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    ['slug' => 'crab_stick', 'thai_name' => 'ปูอัด', 'category_slug' => 'meat', 'is_pantry_staple' => 0],
    // veg (19)
    ['slug' => 'basil', 'thai_name' => 'ใบกะเพรา / โหระพา', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'garlic', 'thai_name' => 'กระเทียม', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'chili', 'thai_name' => 'พริกขี้หนู / พริกชี้ฟ้า', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'kale', 'thai_name' => 'คะน้า', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'lime', 'thai_name' => 'มะนาว', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'shallot', 'thai_name' => 'หอมแดง', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'tomato', 'thai_name' => 'มะเขือเทศ', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'mushroom', 'thai_name' => 'เห็ดฟาง', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'onion', 'thai_name' => 'หอมหัวใหญ่', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'spring_onion', 'thai_name' => 'ต้นหอม / ผักชี', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'long_bean', 'thai_name' => 'ถั่วฝักยาว', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'carrot', 'thai_name' => 'แครอท', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'cabbage', 'thai_name' => 'กะหล่ำปลี / ผักกาดดอง', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'cucumber', 'thai_name' => 'แตงกวา', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'ginger', 'thai_name' => 'ขิงอ่อน', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'baby_corn', 'thai_name' => 'ข้าวโพดอ่อน', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'papaya', 'thai_name' => 'มะละกอดิบ', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'kaffir_lime', 'thai_name' => 'ใบมะกรูด', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    ['slug' => 'ivy_gourd', 'thai_name' => 'ใบตำลึง', 'category_slug' => 'veg', 'is_pantry_staple' => 0],
    // egg_tofu (5)
    ['slug' => 'egg', 'thai_name' => 'ไข่ไก่ / ไข่เป็ด / ไข่เค็ม', 'category_slug' => 'egg_tofu', 'is_pantry_staple' => 0],
    ['slug' => 'tofu', 'thai_name' => 'เต้าหู้', 'category_slug' => 'egg_tofu', 'is_pantry_staple' => 0],
    ['slug' => 'noodles', 'thai_name' => 'เส้นใหญ่ / วุ้นเส้น / เส้นเล็ก', 'category_slug' => 'egg_tofu', 'is_pantry_staple' => 0],
    ['slug' => 'cooked_rice', 'thai_name' => 'ข้าวสวย', 'category_slug' => 'egg_tofu', 'is_pantry_staple' => 0],
    ['slug' => 'instant_noodles', 'thai_name' => 'บะหมี่กึ่งสำเร็จรูป / มาม่า', 'category_slug' => 'egg_tofu', 'is_pantry_staple' => 0],
    // pantry (12)
    ['slug' => 'fish_sauce', 'thai_name' => 'น้ำปลา', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'curry_paste', 'thai_name' => 'พริกแกง', 'category_slug' => 'pantry', 'is_pantry_staple' => 0],
    ['slug' => 'coconut_milk', 'thai_name' => 'กะทิ', 'category_slug' => 'pantry', 'is_pantry_staple' => 0],
    ['slug' => 'oyster_sauce', 'thai_name' => 'น้ำมันหอย / ซีอิ๊ว', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'oil', 'thai_name' => 'น้ำมันพืช', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'palm_sugar', 'thai_name' => 'น้ำตาลปี๊บ / น้ำตาล', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'lemongrass', 'thai_name' => 'ข่า / ตะไคร้', 'category_slug' => 'pantry', 'is_pantry_staple' => 0],
    ['slug' => 'chili_paste', 'thai_name' => 'น้ำพริกเผา / กะปิ', 'category_slug' => 'pantry', 'is_pantry_staple' => 0],
    ['slug' => 'tamarind', 'thai_name' => 'น้ำมะขามเปียก', 'category_slug' => 'pantry', 'is_pantry_staple' => 1],
    ['slug' => 'peanut', 'thai_name' => 'ถั่วลิสงคั่ว / ข้าวคั่ว', 'category_slug' => 'pantry', 'is_pantry_staple' => 0],
    ['slug' => 'butter', 'thai_name' => 'เนยสด', 'category_slug' => 'pantry', 'is_pantry_staple' => 0],
    ['slug' => 'milk', 'thai_name' => 'นมสด', 'category_slug' => 'pantry', 'is_pantry_staple' => 0],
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
        "SELECT id, slug, name_th, category_slug, icon_path, is_pantry_staple
         FROM ingredients
         ORDER BY FIELD(category_slug, 'meat', 'veg', 'egg_tofu', 'pantry'), id ASC"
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
