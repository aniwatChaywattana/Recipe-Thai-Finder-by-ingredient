<?php
/**
 * การตั้งค่าฐานข้อมูล MySQL สำหรับ Recipe-Thai-Finder-by-ingredient
 * แนะนำ: สร้างไฟล์ api/config.local.php (อยู่ใน .gitignore) เพื่อกำหนดค่า DB_HOST / DB_USER / DB_PASS
 * สำหรับเซิร์ฟเวอร์ของอาจารย์, XAMPP หรือ Laragon โดยไม่ต้องแก้ไฟล์นี้ใน Git (หรือใช้ Environment Variables)
 */

$localConfig = __DIR__ . '/config.local.php';
if (is_file($localConfig)) {
    require_once $localConfig;
}

if (!defined('DB_HOST')) {
    define('DB_HOST', getenv('DB_HOST') ?: '127.0.0.1');
}
if (!defined('DB_PORT')) {
    define('DB_PORT', getenv('DB_PORT') ?: '3306');
}
if (!defined('DB_NAME')) {
    define('DB_NAME', getenv('DB_NAME') ?: 'thai_recipe_ingredient_db');
}
if (!defined('DB_USER')) {
    define('DB_USER', getenv('DB_USER') ?: 'root');
}
if (!defined('DB_PASS')) {
    define('DB_PASS', getenv('DB_PASS') !== false ? getenv('DB_PASS') : '');
}
if (!defined('DB_CHARSET')) {
    define('DB_CHARSET', 'utf8mb4');
}
