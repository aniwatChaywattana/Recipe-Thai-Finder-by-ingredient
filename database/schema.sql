-- Recipe-Thai-Finder-by-ingredient
-- MySQL Schema (utf8mb4) - โครงสร้าง 7 ตารางสำหรับฐานข้อมูลสูตรอาหารไทยและวัตถุดิบ
--
-- [คำแนะนำการนำเข้าผ่าน phpMyAdmin — ปลอดภัยสำหรับโฮสต์มหาวิทยาลัย / cPanel]
-- 1. โฮสต์ร่วมของมหาวิทยาลัย / cPanel (Shared Hosting):
--    - ให้คลิกเลือกฐานข้อมูลที่ได้รับมอบหมายใน phpMyAdmin ก่อน แล้วค่อย Import `schema.sql` -> `seed.sql`
--    - คอมเมนต์คำสั่ง CREATE DATABASE / USE ไว้เป็นค่าเริ่มต้น เพื่อป้องกัน Error `#1044 Access denied`
-- 2. เครื่องส่วนตัว (XAMPP / Laragon / MySQL Local):
--    - สร้างฐานข้อมูลชื่อ `thai_recipe_ingredient_db` (Collation: `utf8mb4_unicode_ci`) แล้วเลือกฐานข้อมูลก่อน Import
--    - หรือเอาเครื่องหมาย `-- ` หน้า 2 คำสั่งด้านล่างออกก่อนนำเข้าก็ได้
--
-- CREATE DATABASE IF NOT EXISTS `thai_recipe_ingredient_db`
--   CHARACTER SET utf8mb4
--   COLLATE utf8mb4_unicode_ci;
-- USE `thai_recipe_ingredient_db`;

-- 1. หมวดหมู่วัตถุดิบ
CREATE TABLE IF NOT EXISTS `categories` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(50) NOT NULL,
  `name_th` VARCHAR(100) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_categories_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. วัตถุดิบ (ยังไม่มีข้อมูล — รอนำเข้าภายหลัง)
CREATE TABLE IF NOT EXISTS `ingredients` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(60) NOT NULL,
  `name_th` VARCHAR(120) NOT NULL,
  `category_slug` VARCHAR(50) NOT NULL,
  `icon_path` VARCHAR(255) DEFAULT NULL COMMENT 'เช่น assets/icons-3d/minced_pork.png',
  `is_pantry_staple` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '1 = เครื่องปรุงติดครัว (ไม่หักคะแนนขาด)',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_ingredients_slug` (`slug`),
  KEY `idx_ingredients_category` (`category_slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. สูตรอาหารไทย (ยังไม่มีข้อมูล — รอนำเข้าภายหลัง)
CREATE TABLE IF NOT EXISTS `recipes` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(80) NOT NULL,
  `title_th` VARCHAR(160) NOT NULL,
  `title_en` VARCHAR(160) DEFAULT NULL,
  `description_th` TEXT DEFAULT NULL,
  `image_url` VARCHAR(500) DEFAULT NULL,
  `prep_minutes` SMALLINT UNSIGNED NOT NULL DEFAULT 15,
  `calories` SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  `spice_level` ENUM('none', 'mild', 'medium', 'hot') NOT NULL DEFAULT 'medium',
  `appliance` ENUM('pan', 'airfryer', 'microwave', 'pot', 'mortar') NOT NULL DEFAULT 'pan',
  `servings` TINYINT UNSIGNED NOT NULL DEFAULT 2,
  `steps_json` JSON NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_recipes_slug` (`slug`),
  KEY `idx_recipes_filters` (`spice_level`, `appliance`, `prep_minutes`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. ความสัมพันธ์สูตรอาหาร <-> วัตถุดิบ + คำแนะนำของใช้แทน
CREATE TABLE IF NOT EXISTS `recipe_ingredients` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `recipe_id` INT UNSIGNED NOT NULL,
  `ingredient_id` INT UNSIGNED NOT NULL,
  `amount_text` VARCHAR(80) NOT NULL DEFAULT '',
  `is_optional` TINYINT(1) NOT NULL DEFAULT 0,
  `substitute_note` VARCHAR(180) DEFAULT NULL COMMENT 'เช่น ใช้ใบโหระพาแทนได้',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_recipe_ingredient` (`recipe_id`, `ingredient_id`),
  KEY `idx_ri_ingredient` (`ingredient_id`),
  CONSTRAINT `fk_ri_recipe` FOREIGN KEY (`recipe_id`) REFERENCES `recipes` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ri_ingredient` FOREIGN KEY (`ingredient_id`) REFERENCES `ingredients` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. โปรไฟล์และการตั้งค่าผู้ใช้
CREATE TABLE IF NOT EXISTS `user_profiles` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(190) DEFAULT NULL,
  `password_hash` VARCHAR(255) DEFAULT NULL,
  `display_name` VARCHAR(120) NOT NULL DEFAULT 'คุณอนิวัฒน์ · เชฟประจำบ้าน',
  `default_spice` ENUM('all', 'none', 'mild', 'medium', 'hot') NOT NULL DEFAULT 'medium',
  `allergies_json` JSON DEFAULT NULL,
  `appliances_json` JSON DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_profiles_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. สูตรอาหารที่บันทึกไว้
CREATE TABLE IF NOT EXISTS `saved_recipes` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL DEFAULT 1,
  `recipe_id` INT UNSIGNED NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_saved_user_recipe` (`user_id`, `recipe_id`),
  CONSTRAINT `fk_saved_user` FOREIGN KEY (`user_id`) REFERENCES `user_profiles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_saved_recipe` FOREIGN KEY (`recipe_id`) REFERENCES `recipes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. ประวัติสูตรอาหารที่เคยทำ
CREATE TABLE IF NOT EXISTS `cooking_history` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL DEFAULT 1,
  `recipe_id` INT UNSIGNED NOT NULL,
  `cooked_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `note` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_history_user_date` (`user_id`, `cooked_at`),
  CONSTRAINT `fk_history_user` FOREIGN KEY (`user_id`) REFERENCES `user_profiles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_history_recipe` FOREIGN KEY (`recipe_id`) REFERENCES `recipes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- โปรไฟล์เริ่มต้น (ไม่เพิ่มเมนูอาหารและวัตถุดิบ — ตาราง ingredients และ recipes ว่าง 100%)
INSERT IGNORE INTO `user_profiles` (`id`, `display_name`, `default_spice`, `allergies_json`, `appliances_json`)
VALUES (1, 'คุณอนิวัฒน์ · เชฟประจำบ้าน', 'medium', '["ไม่ทานเนื้อวัว"]', '["pan", "airfryer"]');
