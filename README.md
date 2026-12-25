# Recipe-Thai-Finder-by-ingredient

> **เวอร์ชัน Lite — เวอร์ชันหลักสำหรับใช้งานจริง (Official Production Version)**  
> เว็บแอปพลิเคชันค้นหาเมนูอาหารไทยจากวัตถุดิบที่มีอยู่ในตู้เย็น ออกแบบให้ใช้งานง่ายบนมือถือแบบ Mobile-First มาพร้อม **73 สูตรอาหารไทยและเมนูเด็กหอประจำบ้าน** (Batch 1: 45 เมนูจากตำราอาหารไทยสำนักพิมพ์แสงแดด 5 เล่ม + Batch 2: 14 เมนูจาก AMARIN CUISINE *Quick & Easy อร่อยง่ายๆไม่ง้อครัว* + Batch 3: 14 เมนูคลาสสิกไทยพื้นฐานประจำบ้าน) พร้อม **72/73 ภาพถ่ายอาหารจริงเฉพาะเมนู** และ **คลังอีโมจิวัตถุดิบไทยสไตล์ 3D จำนวน 48 ชิ้น**

---

## ฟีเจอร์หลัก (Key Features)

1. **ค้นเมนูจากวัตถุดิบในตู้เย็นด้วยอีโมจิ 3D ทั้ง 48 ชิ้น**
   - เลือกวัตถุดิบที่มีในตู้เย็นได้ทันทีผ่านไอคอน 3D พื้นหลังโปร่งใสครบทั้ง 48 ชิ้น แบ่งเป็น 4 หมวดชัดเจน (`เนื้อสัตว์` 12 ชิ้น, `ผักและสมุนไพร` 19 ชิ้น, `ไข่ / เต้าหู้ / ข้าวและเส้น` 5 ชิ้น, `เครื่องปรุง` 12 ชิ้น)
   - แสดงแถบสรุปวัตถุดิบที่เลือกแบบเรียลไทม์ พร้อมปุ่มล้างทั้งหมดและค้นหาเมนูด้วยคำค้นหา
2. **คลัง 73 สูตรอาหารไทยและเมนูประจำบ้านคัดสรรพิเศษ (Easy & Medium)**
   - คัดกรองและตรวจสอบความซ้ำซ้อนจากตำราอาหารไทยสำนักพิมพ์แสงแดด 5 เล่ม (**Batch 1:** 45 เมนูจาก 208 เมนูต้นฉบับ) ผสานกับหนังสือ *Quick & Easy อร่อยง่ายๆไม่ง้อครัว* ของสำนักพิมพ์ **AMARIN CUISINE** (**Batch 2:** 14 เมนูจาก 18 เมนูต้นฉบับ) และชุดเมนูพื้นฐานยอดนิยมประจำบ้าน (**Batch 3:** 14 เมนูคลาสสิกไทย อาทิ ผัดกะเพราหมูสับ/ไก่, ข้าวผัดไข่/หมู, ต้มยำกุ้ง, ผัดซีอิ๊ว, ราดหน้า, คะน้าหมูกรอบ, ลาบหมู, แกงจืดเต้าหู้หมูสับ, ไข่ดาว, ไข่เจียวเปล่า, หมูทอดกระเทียม, ส้มตำไทย) รวมเป็น **73 เมนูทำกินเองได้จริงที่บ้าน** (ระดับง่าย 62 เมนู, ระดับปานกลาง 11 เมนู)
   - ดูรายละเอียดเกณฑ์การคัดเลือก การตรวจสอบความซ้ำซ้อน และบรรณานุกรมครบทั้ง Batch 1, Batch 2 และ Batch 3 ได้ใน [`database/CURATION_REPORT.md`](database/CURATION_REPORT.md)
3. **แนะนำเมนูแม้ขาดวัตถุดิบ 1–2 อย่าง (Exact Match & Near-Match) + โหมด Strict Pantry**
   - แยกผลลัพธ์ชัดเจนระหว่าง **เมนูทำได้ทันที (ครบ 100%)** และ **เมนูที่ขาดเพียง 1–2 อย่าง**
   - แสดงป้ายแจ้งวัตถุดิบที่ขาดพร้อม **คำแนะนำของใช้แทนภาษาไทย (`substitute_note`)** และยกเว้นเครื่องปรุงติดครัวพื้นฐาน (`is_pantry_staple = 1` ได้แก่ `น้ำปลา`, `น้ำมันหอย / ซีอิ๊ว`, `น้ำมันพืช`, `น้ำตาลปี๊บ / น้ำตาล`, `น้ำมะขามเปียก`) เป็นค่าเริ่มต้น
   - รองรับโหมด **ไม่มีเครื่องปรุงเลย (`strict_pantry=1`)** ใน `api/recipes.php`, `api/random.php` และโหมด Static เพื่อให้เครื่องปรุงติดครัวพื้นฐานถูกนับเป็นวัตถุดิบที่ต้องเลือกด้วย
4. **สุ่มเมนูอัจฉริยะอิงวัตถุดิบในตู้เย็น ("คิดไม่ออก? สุ่มเมนูเลย!")**
   - กดสุ่มเมนูไทยได้ใน 1 คลิกจากหน้าแรก โดย `api/random.php` (และโหมด Static) จะจัดลำดับสุ่มจาก **เมนูที่ตรงตู้เย็น 100% (`exact`) → เมนูใกล้เคียงขาด 1–2 อย่าง (`near`) → เมนูปลอดภัยทั้งหมด (`all`)** พร้อมรองรับ `exclude_id` เพื่อไม่สุ่มซ้ำเมนูเดิมเมื่อกด *สุ่มใหม่* และคัดกรองอาหารที่แพ้ออกให้อัตโนมัติ
5. **ฟิลเตอร์การทำอาหารครบครัน, การกรองอาหารที่แพ้ & การเรียงลำดับผลลัพธ์**
   - กรองตาม **อุปกรณ์ครัวแบบเลือกได้หลายรายการ** (`appliance=pan,pot,airfryer` จาก `กระทะ`, `หม้อต้ม`, `หม้อทอดไร้น้ำมัน`, `ไมโครเวฟ`, `ครก` โดยไม่เลือก = แสดงทุกอุปกรณ์)
   - กรองตาม **ระดับความเผ็ด** (`ไม่เผ็ด`, `เผ็ดน้อย`, `เผ็ดกลาง`, `เผ็ดมาก`) และ **เวลาทำอาหาร** (`≤ 15 นาที`, `≤ 30 นาที`, `ไม่จำกัด`)
   - **กรองอาหารที่แพ้ / ไม่ทานจริงทั้งฝั่ง PHP API และโหมด Static** ผ่านพารามิเตอร์ `allergies` (เช่น `ไม่ทานเนื้อวัว`, `แพ้กุ้ง / อาหารทะเล`, `แพ้ถั่วลิสง`, `ไม่ทานนม / เนย`, `ไม่ทานหมู`) โดยตัดสูตรที่มีวัตถุดิบกลุ่มเสี่ยงออกอัตโนมัติ
   - เรียงผลลัพธ์ได้ตามความตรงวัตถุดิบ (`match`), เวลาทำอาหาร (`time`), หรือแคลอรี (`calories`)
6. **หน้ารายละเอียดสูตรอาหารใช้งานจริง**
   - แสดงภาพเมนู, คำอธิบายพร้อมอ้างอิงหนังสือต้นฉบับ, เวลาเตรียม, แคลอรี, ระดับความเผ็ด, อุปกรณ์ครัว และตัวปรับจำนวนที่เสิร์ฟ (`-` / `+`) ที่คำนวณปริมาณวัตถุดิบอัตโนมัติ
   - เช็กลิสต์วัตถุดิบแยกสถานะ **มีแล้ว / ขาด** พร้อมเคล็ดลับของใช้แทน และขั้นตอนการทำแบบลำดับเลข
7. **หน้าโปรไฟล์ผู้ใช้และระบบสมาชิกแบบ Guest-Friendly (`api/auth.php` + `api/profile.php`)**
   - ใช้งานได้ทันทีโดยไม่บังคับล็อกอิน (Guest Mode) และเลือก **สมัครสมาชิก / เข้าสู่ระบบ** ด้วย PHP Session (`api/auth.php`: `me`, `register`, `login`, `logout`) เพื่อแยกข้อมูลโปรไฟล์ สูตรที่บันทึก และประวัติการทำอาหารตามบัญชีผู้ใช้บน MySQL
   - **บันทึกไว้**: รวมสูตรอาหารไทยที่กดบุ๊กมาร์กไว้
   - **ประวัติที่เคยทำ**: บันทึกย้อนหลังเมื่อกด *"บันทึกว่าทำเมนูนี้แล้ว ✓"*
   - **ตั้งค่า**: ปรับชื่อผู้ใช้, ระดับความเผ็ดเริ่มต้น, อาหารที่แพ้/ไม่ทาน และอุปกรณ์ครัวประจำบ้าน (บันทึกลง MySQL เมื่อเชื่อมฐานข้อมูล หรือบันทึกถาวรใน `localStorage` อัตโนมัติในโหมด Static)
8. **รองรับทั้งเซิร์ฟเวอร์ PHP + MySQL และโหมด Static เต็มรูปแบบ (GitHub Pages)**
   - เมื่อรันบนเซิร์ฟเวอร์ PHP + MySQL (`db_connected: true`) จะดึงและบันทึกข้อมูลผ่าน REST API (`api/*.php`) กับ MySQL เป็นแหล่งข้อมูลหลัก
   - เมื่อเปิดผ่าน **GitHub Pages** หรือพรีวิวแบบไม่มี MySQL แอปจะสลับเข้าสู่ **Static Fallback Mode** อัตโนมัติ โดยโหลดข้อมูลจาก `assets/data/recipes.json` (73 สูตร + 48 วัตถุดิบ) และ `assets/icons-3d/manifest.json` ใช้งานค้นหา จับคู่วัตถุดิบ สุ่มเมนู ดูวิธีทำ บันทึกสูตร และบันทึกประวัติการทำได้ครบทุกฟังก์ชันโดยไม่เกิด Error

---

## เทคโนโลยีที่ใช้ (Tech Stack)

| ส่วนประกอบ | เทคโนโลยี | รายละเอียด |
| :--- | :--- | :--- |
| **Frontend** | `HTML5` + `CSS3` + `Vanilla JavaScript` | Mobile-First ไม่ต้องใช้ Node/Build tool รองรับ PWA ผ่าน `manifest.webmanifest` และ Dual-Mode (PHP+MySQL / Static JSON) |
| **Backend API** | `PHP 8` | REST JSON API ด้วย PDO Prepared Statements ป้องกัน SQL Injection + PHP Native Session Auth |
| **Database** | `MySQL` (`utf8mb4_unicode_ci`) | โครงสร้าง 7 ตารางรองรับภาษาไทยเต็มรูปแบบ พร้อมชุดข้อมูลพร้อมใช้งาน `database/seed.sql` |

---

## โครงสร้างโฟลเดอร์ของโปรเจกต์

```text
Recipe-Thai-Finder-by-ingredient/
├── index.html                      # หน้าหลักของเว็บแอป (ครบทั้ง 5 หน้าจอ Mobile Lite)
├── manifest.webmanifest            # ค่าตั้งค่า PWA สำหรับเพิ่มลงหน้าจอมือถือ
├── sw.js                           # Service Worker สำหรับแคชไฟล์หลัก PWA และรองรับใช้งานออฟไลน์
├── .htaccess                       # กฎความปลอดภัย Apache (บล็อก database/, config*, db.php, recipe_matcher.php)
├── .gitignore                      # กันไม่ให้ commit api/config.local.php และไฟล์ชั่วคราว
├── README.md                       # เอกสารคู่มือโปรเจกต์
├── api/
│   ├── config.php                  # ค่าตั้งต้นการเชื่อมต่อ MySQL (โหลด api/config.local.php ก่อนอัตโนมัติ)
│   ├── db.php                      # ตัวเชื่อมต่อ PDO + ฟังก์ชันส่ง JSON Response
│   ├── auth.php                    # API ระบบสมาชิกแบบ Guest-Friendly (PHP Session: me, register, login, logout)
│   ├── recipe_matcher.php          # Helper กลางสำหรับดึงวัตถุดิบแบบ Batch (≤ 2 query), Multi-appliance, Strict Pantry, กรองแพ้อาหาร และสุ่มเมนู
│   ├── ingredients.php             # API ดึงวัตถุดิบและรายการอีโมจิ 3D พร้อมใช้ทั้ง 48 ชิ้น
│   ├── recipes.php                 # API ค้นหา จับคู่วัตถุดิบ (Exact/Near-Match, appliance=pan,pot, strict_pantry=1, กรองอาหารแพ้)
│   ├── random.php                  # API สุ่มเมนูอัจฉริยะอิงวัตถุดิบในตู้เย็น + multi-appliance + strict_pantry + exclude_id
│   └── profile.php                 # API อ่าน/อัปเดตโปรไฟล์ สูตรที่บันทึก และประวัติที่เคยทำ (รองรับทั้ง Guest และสมาชิก)
├── assets/
│   ├── css/
│   │   └── app.css                 # สไตล์ชีตหลัก Mobile-First (Figma Mobile Lite)
│   ├── data/
│   │   └── recipes.json            # ชุดข้อมูล Static JSON (4 หมวด, 48 วัตถุดิบ, 73 สูตรอาหารไทย)
│   ├── images/
│   │   └── recipes/                # ภาพถ่ายอาหารจริงเฉพาะเมนู (72/73 สูตร)
│   ├── js/
│   │   └── app.js                  # ลอจิกแอปพลิเคชัน (Dual-Mode: PHP+MySQL และ Static JSON + localStorage)
│   └── icons-3d/
│       ├── manifest.json           # ดัชนีพาธไอคอน 3D ทั้ง 48 ชิ้น
│       └── *.png                   # ไฟล์รูปอีโมจิวัตถุดิบ 3D ทั้ง 48 ไฟล์ (128×128 px)
├── database/
│   ├── schema.sql                  # [Import ลำดับที่ 1] โครงสร้างฐานข้อมูล MySQL (7 ตาราง)
│   ├── seed.sql                    # [Import ลำดับที่ 2] ข้อมูลจริง 4 หมวด, 48 วัตถุดิบ, 73 สูตร และ 624 รายการจับคู่
│   ├── CURATION_REPORT.md          # รายงานการคัดสรร 73 สูตร (Batch 1: 45 + Batch 2: 14 + Batch 3: 14) และตารางวัตถุดิบทั้ง 48 ชิ้น
│   └── seed_template.sql           # เทมเพลต SQL ตัวอย่างสำหรับการเพิ่มสูตรเพิ่มเติมในอนาคต
└── figma/                          # ไฟล์สเปกและภาพอาหารประกอบสูตร (figma/assets/images/)
```

---

## วิธีติดตั้งบนเซิร์ฟเวอร์ PHP + MySQL (เซิร์ฟเวอร์ของอาจารย์ / XAMPP / Laragon)

### ขั้นตอนที่ 1: นำไฟล์ขึ้นเซิร์ฟเวอร์
- **XAMPP**: คัดลอกโฟลเดอร์โปรเจกต์ไปวางที่ `C:\xampp\htdocs\Recipe-Thai-Finder-by-ingredient` (หรือ `/Applications/XAMPP/htdocs/` บน macOS) แล้วเปิดบริการ **Apache** และ **MySQL**
- **Laragon**: คัดลอกไปวางที่ `C:\laragon\www\Recipe-Thai-Finder-by-ingredient` แล้วกด **Start All**
- **เซิร์ฟเวอร์ PHP + MySQL ของอาจารย์ / Hosting**: อัปโหลดไฟล์ทั้งหมดขึ้นโฟลเดอร์ `public_html/` หรือโฟลเดอร์ที่กำหนดผ่าน FTP/SFTP/Git
- **ลดขนาดไฟล์อัปโหลด (Shared Hosting / มหาวิทยาลัย)**: เมื่อสร้างไฟล์ `.zip` สำหรับอัปโหลดขึ้นโฮสต์ร่วม PHP/MySQL ของมหาวิทยาลัย สามารถข้ามโฟลเดอร์ `figma/` และ `figma-lite/` ออกได้เพื่อลดขนาดแพ็กเกจให้เล็กลงมาก (ยกเว้นหากต้องการเก็บไฟล์ภาพสำรอง `./figma/assets/images/kaijiao.jpg` สำหรับสูตรที่ยังไม่มีภาพเฉพาะ หรือปล่อยให้หน้าเว็บแสดงภาพสำรองอัตโนมัติ)

### ขั้นตอนที่ 2: Import ฐานข้อมูลผ่าน phpMyAdmin (ตามลำดับ 2 ไฟล์)
> **ปลอดภัยสำหรับโฮสต์มหาวิทยาลัย / cPanel (Shared Hosting):** ไฟล์ `database/schema.sql` และ `database/seed.sql` ได้คอมเมนต์คำสั่ง `CREATE DATABASE` และ `USE` ไว้เป็นค่าเริ่มต้น เพื่อไม่ให้เกิด Error `#1044 Access denied` บน phpMyAdmin แบบแชร์โฮสต์

1. เปิด **phpMyAdmin** (เช่น `http://localhost/phpmyadmin` หรือ phpMyAdmin ของมหาวิทยาลัย/cPanel)
2. **เลือกฐานข้อมูลเป้าหมายก่อน Import**:
   - **กรณีโฮสต์ร่วมมหาวิทยาลัย / cPanel**: คลิกเลือกชื่อฐานข้อมูลที่ได้รับมอบหมายทางแถบซ้ายได้เลย
   - **กรณีเครื่องส่วนตัว (XAMPP / Laragon)**: สร้างฐานข้อมูลใหม่ชื่อ **`thai_recipe_ingredient_db`** (เลือก Collation เป็น `utf8mb4_unicode_ci`) แล้วคลิกเลือกฐานข้อมูลนั้น (หรือเอาคอมเมนต์ `-- ` หน้า `CREATE DATABASE` / `USE` ที่ด้านบนของ `schema.sql` และ `seed.sql` ออกก็ได้)
3. **Import ไฟล์ที่ 1 — `database/schema.sql`**:
   - ไปที่แท็บ **Import (นำเข้า)** → เลือกไฟล์ `database/schema.sql` → กด **Go / Import**
   - ระบบจะสร้างตารางทั้ง 7 ตาราง ได้แก่ `categories`, `ingredients`, `recipes`, `recipe_ingredients`, `user_profiles`, `saved_recipes`, และ `cooking_history`
4. **Import ไฟล์ที่ 2 — `database/seed.sql`**:
   - ตรวจสอบว่าเลือกฐานข้อมูลเป้าหมายอยู่ (เช่น `thai_recipe_ingredient_db` หรือฐานข้อมูลของมหาวิทยาลัย)
   - ไปที่แท็บ **Import (นำเข้า)** → เลือกไฟล์ `database/seed.sql` → กด **Go / Import**
   - ระบบจะเติมข้อมูลจริงครบชุดทันที: **4 หมวดหมู่**, **48 วัตถุดิบ**, **73 สูตรอาหารไทย** และ **624 รายการจับคู่วัตถุดิบพร้อมคำแนะนำของใช้แทน** (รองรับการรันซ้ำอย่างปลอดภัยด้วย `ON DUPLICATE KEY UPDATE`)

### ขั้นตอนที่ 3: ตั้งค่าฐานข้อมูลด้วย `api/config.local.php` (แนะนำ)
`api/config.php` จะโหลดไฟล์ **`api/config.local.php`** โดยอัตโนมัติหากมีอยู่ (ไฟล์นี้ถูกใส่ไว้ใน `.gitignore` เพื่อไม่ให้รหัสผ่านหลุดขึ้น Git และไม่ต้องแก้ `api/config.php`) สร้างไฟล์ `api/config.local.php` บนเซิร์ฟเวอร์ดังนี้:

```php
<?php
define('DB_HOST', '127.0.0.1');
define('DB_PORT', '3306');
define('DB_NAME', 'thai_recipe_ingredient_db');
define('DB_USER', 'your_db_user');
define('DB_PASS', 'your_db_password');
```

(หรือหากไม่สร้าง `api/config.local.php` ระบบจะอ่านค่าจาก Environment Variables `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS` หรือใช้ค่าตั้งต้นของ XAMPP/Laragon `thai_recipe_ingredient_db` / `root` / รหัสผ่านว่างโดยอัตโนมัติ)

> **ความปลอดภัยบน Apache:** ไฟล์ `.htaccess` ในโปรเจกต์ได้บล็อกการเข้าถึงโฟลเดอร์ `database/` รวมถึงไฟล์ภายใน `api/config.php`, `api/config.local.php`, `api/db.php` และ `api/recipe_matcher.php` จากภายนอกโดยตรงไว้เรียบร้อยแล้ว

### ขั้นตอนที่ 4: เปิดใช้งาน
- เปิดเบราว์เซอร์ไปที่ `http://localhost/Recipe-Thai-Finder-by-ingredient/` (หรือ URL เซิร์ฟเวอร์ของอาจารย์)
- หรือหากต้องการทดสอบด่วนด้วย PHP Built-in Server:
  ```bash
  php -S 127.0.0.1:8080 -t .
  ```
  แล้วเปิด `http://127.0.0.1:8080/` (หากเครื่องยังไม่มี MySQL แอปจะสลับไปใช้ข้อมูลจาก `assets/data/recipes.json` ให้อัตโนมัติ)

---

## วิธีเปิด GitHub Pages (ใช้งานจริงครบทั้ง 73 สูตร + 48 อีโมจิ 3D บนมือถือได้ทันที)

โปรเจกต์นี้ออกแบบให้รองรับ **Live Static Fallback Mode** บน GitHub Pages โดยอัตโนมัติ (ใช้งานได้ครบทุกหน้าจอแม้ไม่มีเซิร์ฟเวอร์ PHP/MySQL):

1. เข้าไปที่หน้า Repository บน GitHub ของคุณ (`aniwatChaywattana/Recipe-Thai-Finder-by-ingredient`)
2. ไปที่เมนู **Settings** → แถบซ้ายเลือก **Pages**
3. ในหัวข้อ **Build and deployment**:
   - **Source**: เลือก `Deploy from a branch`
   - **Branch**: เลือก `master` (หรือสาขาหลักที่ใช้งาน) และเลือกโฟลเดอร์ `/ (root)`
4. กด **Save** และรอประมาณ 1–2 นาที
5. เปิดใช้งานบนมือถือได้ทันทีที่:
   ```text
   https://aniwatChaywattana.github.io/Recipe-Thai-Finder-by-ingredient/
   ```

**สิ่งที่ใช้งานได้จริงทันทีบน GitHub Pages (Static Fallback Mode):**
- โหลดข้อมูล **73 สูตรอาหารไทย** และ **48 วัตถุดิบ 3D** จาก `assets/data/recipes.json` อัตโนมัติ
- จิ้มเลือก/ยกเลิกอีโมจิวัตถุดิบ 3D ทั้ง 48 ชิ้น เพื่อจับคู่สูตรแบบ **Exact Match (100%)** และ **Near-Match (ขาด 1–2 อย่างพร้อมคำแนะนำของใช้แทน)**
- ค้นหาด้วยคำค้นหา (ทั้งชื่อเมนู คำอธิบาย และชื่อวัตถุดิบ), กรองตามอุปกรณ์ครัว (`กระทะ`, `หม้อต้ม`, `หม้อทอดไร้น้ำมัน`, `ไมโครเวฟ`, `ครก`), ระดับความเผ็ด, เวลาทำอาหาร และเรียงลำดับผลลัพธ์
- กดปุ่ม **สุ่มเมนูเลย!** เพื่อสุ่มเมนูจากคลัง 73 สูตร พร้อมกดดูรายละเอียดสูตร ปรับจำนวนที่เสิร์ฟ (`-` / `+`)
- กด **บุ๊กมาร์กสูตรโปรด**, **บันทึกว่าทำเมนูนี้แล้ว ✓**, และ **บันทึกการตั้งค่าโปรไฟล์** โดยเก็บข้อมูลถาวรไว้ใน `localStorage` ของเบราว์เซอร์ (`rtf_mobile_lite_profile_v1`, `rtf_mobile_lite_saved_v1`, `rtf_mobile_lite_history_v1`)

---

## คลังอีโมจิ 3D ทั้ง 48 ชิ้น (`assets/icons-3d/`)

ไฟล์ภาพขนาด `128×128 px` (PNG พื้นหลังโปร่งใส) มีดัชนีอยู่ที่ `assets/icons-3d/manifest.json` และเชื่อมตรงกับ `database/seed.sql`, `assets/data/recipes.json`, และ `api/ingredients.php` ดังนี้:

### 1. หมวดเนื้อสัตว์ (`meat` — 12 ชิ้น)
| ID | `slug` | ชื่อภาษาไทย | เส้นทางไฟล์ (`icon_path`) | เครื่องปรุงติดครัว (`is_pantry_staple`) |
| :---: | :--- | :--- | :--- | :---: |
| 1 | `minced_pork` | หมูสับ / เนื้อหมู | `assets/icons-3d/minced_pork.png` | `0` |
| 2 | `pork_belly` | หมูสามชั้น / หมูกรอบ | `assets/icons-3d/pork_belly.png` | `0` |
| 3 | `chicken` | เนื้อไก่ | `assets/icons-3d/chicken.png` | `0` |
| 4 | `beef` | เนื้อวัว | `assets/icons-3d/beef.png` | `0` |
| 5 | `shrimp` | กุ้งสด | `assets/icons-3d/shrimp.png` | `0` |
| 6 | `fish` | เนื้อปลา / ปลาทู | `assets/icons-3d/fish.png` | `0` |
| 7 | `squid` | ปลาหมึก | `assets/icons-3d/squid.png` | `0` |
| 8 | `canned_fish` | ปลากระป๋อง | `assets/icons-3d/canned_fish.png` | `0` |
| 9 | `pork_sausage` | หมูยอ / กุนเชียง / ไส้กรอก | `assets/icons-3d/pork_sausage.png` | `0` |
| 43 | `bacon` | เบคอน | `assets/icons-3d/bacon.png` | `0` |
| 44 | `naem` | แหนม | `assets/icons-3d/naem.png` | `0` |
| 45 | `crab_stick` | ปูอัด | `assets/icons-3d/crab_stick.png` | `0` |

### 2. หมวดผักและสมุนไพร (`veg` — 19 ชิ้น)
| ID | `slug` | ชื่อภาษาไทย | เส้นทางไฟล์ (`icon_path`) | เครื่องปรุงติดครัว (`is_pantry_staple`) |
| :---: | :--- | :--- | :--- | :---: |
| 10 | `basil` | ใบกะเพรา / โหระพา | `assets/icons-3d/basil.png` | `0` |
| 11 | `garlic` | กระเทียม | `assets/icons-3d/garlic.png` | `0` |
| 12 | `chili` | พริกขี้หนู / พริกชี้ฟ้า | `assets/icons-3d/chili.png` | `0` |
| 13 | `kale` | คะน้า | `assets/icons-3d/kale.png` | `0` |
| 14 | `lime` | มะนาว | `assets/icons-3d/lime.png` | `0` |
| 15 | `shallot` | หอมแดง | `assets/icons-3d/shallot.png` | `0` |
| 16 | `tomato` | มะเขือเทศ | `assets/icons-3d/tomato.png` | `0` |
| 17 | `mushroom` | เห็ดฟาง | `assets/icons-3d/mushroom.png` | `0` |
| 18 | `onion` | หอมหัวใหญ่ | `assets/icons-3d/onion.png` | `0` |
| 19 | `spring_onion` | ต้นหอม / ผักชี | `assets/icons-3d/spring_onion.png` | `0` |
| 20 | `long_bean` | ถั่วฝักยาว | `assets/icons-3d/long_bean.png` | `0` |
| 21 | `carrot` | แครอท | `assets/icons-3d/carrot.png` | `0` |
| 22 | `cabbage` | กะหล่ำปลี / ผักกาดดอง | `assets/icons-3d/cabbage.png` | `0` |
| 23 | `cucumber` | แตงกวา | `assets/icons-3d/cucumber.png` | `0` |
| 24 | `ginger` | ขิงอ่อน | `assets/icons-3d/ginger.png` | `0` |
| 25 | `baby_corn` | ข้าวโพดอ่อน | `assets/icons-3d/baby_corn.png` | `0` |
| 26 | `papaya` | มะละกอดิบ | `assets/icons-3d/papaya.png` | `0` |
| 27 | `kaffir_lime` | ใบมะกรูด | `assets/icons-3d/kaffir_lime.png` | `0` |
| 46 | `ivy_gourd` | ใบตำลึง | `assets/icons-3d/ivy_gourd.png` | `0` |

### 3. หมวดไข่ / เต้าหู้ / ข้าวและเส้น (`egg_tofu` — 5 ชิ้น)
| ID | `slug` | ชื่อภาษาไทย | เส้นทางไฟล์ (`icon_path`) | เครื่องปรุงติดครัว (`is_pantry_staple`) |
| :---: | :--- | :--- | :--- | :---: |
| 28 | `egg` | ไข่ไก่ / ไข่เป็ด / ไข่เค็ม | `assets/icons-3d/egg.png` | `0` |
| 29 | `tofu` | เต้าหู้ | `assets/icons-3d/tofu.png` | `0` |
| 30 | `noodles` | เส้นใหญ่ / วุ้นเส้น / เส้นเล็ก | `assets/icons-3d/noodles.png` | `0` |
| 31 | `cooked_rice` | ข้าวสวย | `assets/icons-3d/cooked_rice.png` | `0` |
| 32 | `instant_noodles` | บะหมี่กึ่งสำเร็จรูป / มาม่า | `assets/icons-3d/instant_noodles.png` | `0` |

### 4. หมวดเครื่องปรุง (`pantry` — 12 ชิ้น)
| ID | `slug` | ชื่อภาษาไทย | เส้นทางไฟล์ (`icon_path`) | เครื่องปรุงติดครัว (`is_pantry_staple`) |
| :---: | :--- | :--- | :--- | :---: |
| 33 | `fish_sauce` | น้ำปลา | `assets/icons-3d/fish_sauce.png` | `1` |
| 34 | `curry_paste` | พริกแกง | `assets/icons-3d/curry_paste.png` | `0` |
| 35 | `coconut_milk` | กะทิ | `assets/icons-3d/coconut_milk.png` | `0` |
| 36 | `oyster_sauce` | น้ำมันหอย / ซีอิ๊ว | `assets/icons-3d/oyster_sauce.png` | `1` |
| 37 | `oil` | น้ำมันพืช | `assets/icons-3d/oil.png` | `1` |
| 38 | `palm_sugar` | น้ำตาลปี๊บ / น้ำตาล | `assets/icons-3d/palm_sugar.png` | `1` |
| 39 | `lemongrass` | ข่า / ตะไคร้ | `assets/icons-3d/lemongrass.png` | `0` |
| 40 | `chili_paste` | น้ำพริกเผา / กะปิ | `assets/icons-3d/chili_paste.png` | `0` |
| 41 | `tamarind` | น้ำมะขามเปียก | `assets/icons-3d/tamarind.png` | `1` |
| 42 | `peanut` | ถั่วลิสงคั่ว / ข้าวคั่ว | `assets/icons-3d/peanut.png` | `0` |
| 47 | `butter` | เนยสด | `assets/icons-3d/butter.png` | `0` |
| 48 | `milk` | นมสด | `assets/icons-3d/milk.png` | `0` |
