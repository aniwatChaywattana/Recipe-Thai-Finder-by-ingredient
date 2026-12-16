<?php
/**
 * การตั้งค่าฐานข้อมูล MySQL สำหรับ Recipe-Thai-Finder-by-ingredient
 * แก้ไขค่าด้านล่างให้ตรงกับเซิร์ฟเวอร์ PHP + MySQL ของอาจารย์ (หรือใช้ Environment Variables)
 */

define('DB_HOST', getenv('DB_HOST') ?: '127.0.0.1');
define('DB_PORT', getenv('DB_PORT') ?: '3306');
define('DB_NAME', getenv('DB_NAME') ?: 'recipe_thai_finder');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') !== false ? getenv('DB_PASS') : '');
define('DB_CHARSET', 'utf8mb4');
