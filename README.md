# Recipe-Thai-Finder-by-ingredient

> **เวอร์ชัน Lite — เวอร์ชันหลักสำหรับใช้งานจริง (Official Production Version)**  
> เว็บแอปพลิเคชันค้นหาเมนูอาหารไทยจากวัตถุดิบที่มีอยู่ในตู้เย็น ออกแบบให้ใช้งานง่ายบนมือถือแบบ Mobile-First พร้อมคลังอีโมจิวัตถุดิบไทยสไตล์ 3D จำนวน 22 ชิ้น

---

## ฟีเจอร์หลัก (Key Features)

1. **ค้นเมนูจากวัตถุดิบในตู้เย็นด้วยอีโมจิ 3D**
   - เลือกวัตถุดิบที่มีในตู้เย็นได้ทันทีผ่านไอคอน 3D ทั้ง 22 ชิ้น แบ่งเป็น 4 หมวดชัดเจน (`เนื้อสัตว์`, `ผักและสมุนไพร`, `ไข่ / เต้าหู้`, `เครื่องปรุงติดครัวไทย`)
   - แสดงแถบสรุปวัตถุดิบที่เลือกแบบเรียลไทม์ พร้อมปุ่มล้างทั้งหมดและค้นหาเมนูด้วยคำค้นหา
2. **แนะนำเมนูแม้ขาดวัตถุดิบ 1–2 อย่าง (Exact Match & Near-Match)**
   - แยกผลลัพธ์ชัดเจนระหว่าง **เมนูทำได้ทันที (ครบ 100%)** และ **เมนูที่ขาดเพียง 1–2 อย่าง**
   - แสดงป้ายแจ้งวัตถุดิบที่ขาดพร้อม **คำแนะนำของใช้แทน (`substitute_note`)** และยกเว้นเครื่องปรุงติดครัวพื้นฐาน (`is_pantry_staple`) เพื่อไม่ให้หักคะแนนจับคู่
3. **สุ่มเมนูเมื่อคิดไม่ออก ("คิดไม่ออก? สุ่มเมนูเลย!")**
   - กดสุ่มเมนูไทยได้ใน 1 คลิกจากหน้าแรก เชื่อมต่อตรงกับ `api/random.php`
4. **ฟิลเตอร์การทำอาหารครบครัน & การเรียงลำดับผลลัพธ์**
   - กรองตาม **อุปกรณ์ครัว** (`กระทะ`, `หม้อทอดไร้น้ำมัน`, `ไมโครเวฟ`)
   - กรองตาม **ระดับความเผ็ด** (`ไม่เผ็ด`, `เผ็ดน้อย`, `เผ็ดกลาง`, `เผ็ดมาก`)
   - กรองตาม **เวลาทำอาหาร** (`≤ 15 นาที`, `≤ 30 นาที`, `ทั้งหมด`)
   - เรียงผลลัพธ์ได้ตามความตรงวัตถุดิบ (`match`), เวลาทำอาหาร (`time`), หรือแคลอรี (`calories`)
5. **หน้ารายละเอียดสูตรอาหารใช้งานจริง**
   - แสดงภาพเมนู, เวลาเตรียม, แคลอรี, ระดับความเผ็ด, ตัวปรับจำนวนที่เสิร์ฟ (`-` / `+`)
   - เช็กลิสต์วัตถุดิบแยกสถานะ **มีแล้ว / ขาด** พร้อมเคล็ดลับของใช้แทน และขั้นตอนการทำแบบลำดับเลข
6. **หน้าโปรไฟล์ผู้ใช้ (3 แท็บครบจบในหน้าเดียว)**
   - **บันทึกไว้**: รวมสูตรอาหารไทยที่กดบุ๊กมาร์กไว้
   - **ประวัติที่เคยทำ**: บันทึกย้อนหลังเมื่อกด *"บันทึกว่าทำเมนูนี้แล้ว ✓"*
   - **ตั้งค่า**: ปรับชื่อผู้ใช้, ระดับความเผ็ดเริ่มต้น, อาหารที่แพ้/ไม่ทาน และอุปกรณ์ครัวประจำบ้าน (บันทึกลง MySQL หรือสำรองลง `localStorage` อัตโนมัติ)
7. **รองรับทั้งเซิร์ฟเวอร์ PHP + MySQL และ Static Hosting (GitHub Pages)**
   - เมื่อรันบนเซิร์ฟเวอร์ PHP + MySQL จะดึง/บันทึกข้อมูลจากฐานข้อมูลจริง
   - เมื่อเปิดผ่าน GitHub Pages แอปจะสลับเข้าสู่โหมด Static อัตโนมัติ โหลดอีโมจิ 3D จาก `assets/icons-3d/manifest.json` ให้กดทดลอง UI ได้ลื่นไหลไม่มี Error

---

## เทคโนโลยีที่ใช้ (Tech Stack)

| ส่วนประกอบ | เทคโนโลยี | รายละเอียด |
| :--- | :--- | :--- |
| **Frontend** | `HTML5` + `CSS3` + `Vanilla JavaScript` | ไม่ต้องติดตั้ง Node/Build tool รองรับ PWA ผ่าน `manifest.webmanifest` |
| **Backend API** | `PHP 8` | REST JSON API ด้วย PDO Prepared Statements ป้องกัน SQL Injection |
| **Database** | `MySQL` (`utf8mb4_unicode_ci`) | โครงสร้าง 7 ตารางรองรับภาษาไทยเต็มรูปแบบ พร้อมเก็บขั้นตอนเป็น `JSON` |

---

## โครงสร้างโฟลเดอร์ของโปรเจกต์

```text
Recipe-Thai-Finder-by-ingredient/
├── index.html                  # หน้าหลักของเว็บแอป (ครบทั้ง 5 หน้าจอ Mobile Lite)
├── manifest.webmanifest        # ค่าตั้งค่า PWA สำหรับเพิ่มลงหน้าจอมือถือ
├── .htaccess                   # กฎความปลอดภัย Apache (บล็อกการเข้าถึง database/ และ config)
├── README.md                   # เอกสารคู่มือโปรเจกต์
├── api/
│   ├── config.php              # ตั้งค่าการเชื่อมต่อ MySQL (Host, Port, DB, User, Pass)
│   ├── db.php                  # ตัวเชื่อมต่อ PDO + ฟังก์ชันส่ง JSON Response
│   ├── ingredients.php         # API ดึงวัตถุดิบและรายการอีโมจิ 3D พร้อมใช้ทั้ง 22 ชิ้น
│   ├── recipes.php             # API ค้นหา จับคู่วัตถุดิบ (Exact/Near-Match) และดึงรายละเอียดสูตร
│   ├── random.php              # API สุ่มเมนูอาหารไทย 1 รายการ
│   └── profile.php             # API อ่าน/อัปเดตโปรไฟล์ สูตรที่บันทึก และประวัติที่เคยทำ
├── assets/
│   ├── css/
│   │   └── app.css             # สไตล์ชีตหลัก Mobile-First
│   ├── js/
│   │   └── app.js              # ลอจิกแอปพลิเคชัน (รองรับทั้งโหมด PHP+MySQL และ Static)
│   └── icons-3d/
│       ├── manifest.json       # ดัชนีพาธไอคอน 3D ทั้ง 22 ชิ้น
│       └── *.png               # ไฟล์รูปอีโมจิวัตถุดิบ 3D ทั้ง 22 ไฟล์
├── database/
│   ├── schema.sql              # โครงสร้างฐานข้อมูล MySQL (7 ตารางเปล่า พร้อมใช้งาน)
│   └── seed_template.sql       # เทมเพลต SQL สำหรับเพิ่มข้อมูลวัตถุดิบและสูตรจริงภายหลัง
└── figma/                      # ไฟล์สเปกและต้นแบบงานออกแบบ UI (อ้างอิง)
```

---

## วิธีติดตั้งบนเซิร์ฟเวอร์ PHP + MySQL (เซิร์ฟเวอร์ของอาจารย์ / XAMPP / Laragon)

### ขั้นตอนที่ 1: นำไฟล์ขึ้นเซิร์ฟเวอร์
- **XAMPP**: คัดลอกโฟลเดอร์โปรเจกต์ไปวางที่ `C:\xampp\htdocs\Recipe-Thai-Finder-by-ingredient` (หรือ `/Applications/XAMPP/htdocs/` บน macOS) แล้วเปิดบริการ **Apache** และ **MySQL**
- **Laragon**: คัดลอกไปวางที่ `C:\laragon\www\Recipe-Thai-Finder-by-ingredient` แล้วกด **Start All**
- **เซิร์ฟเวอร์ PHP + MySQL ของอาจารย์ / Hosting**: อัปโหลดไฟล์ทั้งหมดขึ้นโฟลเดอร์ `public_html/` หรือโฟลเดอร์ที่กำหนดผ่าน FTP/SFTP/Git

### ขั้นตอนที่ 2: Import โครงสร้างฐานข้อมูล `database/schema.sql` ผ่าน phpMyAdmin
1. เปิด **phpMyAdmin** (เช่น `http://localhost/phpmyadmin`)
2. ไปที่แท็บ **Import (นำเข้า)**
3. เลือกไฟล์ `database/schema.sql` แล้วกด **Go / Import**
4. ระบบจะสร้างฐานข้อมูลชื่อ `recipe_thai_finder` พร้อมตารางเปล่าทั้ง 7 ตาราง ได้แก่ `categories`, `ingredients`, `recipes`, `recipe_ingredients`, `user_profiles`, `saved_recipes`, และ `cooking_history`
   > **หมายเหตุ:** ตาราง `ingredients` และ `recipes` จะยัง **ว่างเปล่า** เพื่อให้คุณนำเข้าข้อมูลจริงของทีมเองในภายหลัง (สามารถดูโครงสร้างคำสั่งตัวอย่างได้จากไฟล์ `database/seed_template.sql`)

### ขั้นตอนที่ 3: ตั้งค่าไฟล์ `api/config.php`
เปิดไฟล์ `api/config.php` แล้วปรับค่าให้ตรงกับฐานข้อมูล MySQL บนเซิร์ฟเวอร์ของคุณ (หรือกำหนดผ่าน Environment Variables):

```php
define('DB_HOST', getenv('DB_HOST') ?: '127.0.0.1');
define('DB_PORT', getenv('DB_PORT') ?: '3306');
define('DB_NAME', getenv('DB_NAME') ?: 'recipe_thai_finder');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') !== false ? getenv('DB_PASS') : '');
define('DB_CHARSET', 'utf8mb4');
```

> **ความปลอดภัยบน Apache:** ไฟล์ `.htaccess` ในโปรเจกต์ได้ตั้งค่าบล็อกการเข้าถึงโฟลเดอร์ `database/` รวมถึงไฟล์ `api/config.php` และ `api/db.php` จากภายนอกโดยตรงไว้เรียบร้อยแล้ว

### ขั้นตอนที่ 4: เปิดใช้งาน
- เปิดเบราว์เซอร์ไปที่ `http://localhost/Recipe-Thai-Finder-by-ingredient/` (หรือ URL เซิร์ฟเวอร์ของอาจารย์)
- หรือหากต้องการทดสอบด่วนด้วย PHP Built-in Server:
  ```bash
  php -S 127.0.0.1:8080 -t .
  ```
  แล้วเปิด `http://127.0.0.1:8080/`

### ขั้นตอนที่ 5: เพิ่มข้อมูลวัตถุดิบและสูตรอาหารจริง (เมื่อพร้อม)
1. เปิดไฟล์ `database/seed_template.sql` (คำสั่ง `INSERT` ทั้งหมดถูกคอมเมนต์ไว้เพื่อความปลอดภัย)
2. คัดลอกโครงสร้างคำสั่งสำหรับ `categories`, `ingredients`, `recipes`, และ `recipe_ingredients` ไปสร้างไฟล์ข้อมูลจริงของโปรเจกต์
3. นำเข้าผ่าน phpMyAdmin — หน้าเว็บจะแสดงเมนูอาหารจริง ผลลัพธ์ Exact/Near-Match และปุ่มสุ่มเมนูทันทีโดยไม่ต้องแก้โค้ด

---

## วิธีเปิด GitHub Pages (ให้เพื่อนลองจิ้มเล่น UI + อีโมจิ 3D บนมือถือได้ทันที)

โปรเจกต์นี้ออกแบบให้รองรับ **Static Mode** บน GitHub Pages โดยอัตโนมัติ (ไม่มี Error แม้ไม่มีเซิร์ฟเวอร์ PHP/MySQL):

1. เข้าไปที่หน้า Repository บน GitHub ของคุณ (`aniwatChaywattana/Recipe-Thai-Finder-by-ingredient`)
2. ไปที่เมนู **Settings** → แถบซ้ายเลือก **Pages**
3. ในหัวข้อ **Build and deployment**:
   - **Source**: เลือก `Deploy from a branch`
   - **Branch**: เลือก `main` (หรือสาขาหลักที่ใช้งาน) และเลือกโฟลเดอร์ `/ (root)`
4. กด **Save** และรอประมาณ 1–2 นาที
5. ส่งลิงก์ให้เพื่อนเปิดลองใช้งานบนมือถือได้ทันทีที่:
   ```text
   https://aniwatChaywattana.github.io/Recipe-Thai-Finder-by-ingredient/
   ```

**สิ่งที่เพื่อนลองเล่นได้ทันทีบน GitHub Pages:**
- จิ้มเลือก/ยกเลิกอีโมจิวัตถุดิบ 3D ทั้ง 22 ชิ้น ทั้งจากหน้าแรกและหน้า **ตู้เย็นฉัน**
- ทดลองแถบ Selected Tray, ฟิลเตอร์อุปกรณ์ครัว / ระดับความเผ็ด / เวลาทำอาหาร
- ทดลองเปลี่ยนหน้าจอทั้ง 5 หน้า, ป๊อปอัปสุ่มเมนู/สแกนตู้เย็น, และการตั้งค่าโปรไฟล์ (บันทึกใน `localStorage` ของมือถือ)

---

## คลังอีโมจิ 3D ทั้ง 22 ชิ้น (`assets/icons-3d/`)

ไฟล์ภาพขนาด `128×128 px` (PNG พื้นหลังโปร่งใส) มีดัชนีอยู่ที่ `assets/icons-3d/manifest.json` และพร้อมเชื่อมกับคอลัมน์ `ingredients.icon_path` ใน MySQL ดังนี้:

### 1. หมวดเนื้อสัตว์ (`meat` — 5 ชิ้น)
| ลำดับ | `slug` | ชื่อภาษาไทย | เส้นทางไฟล์ (`icon_path`) | เครื่องปรุงติดครัว (`is_pantry_staple`) |
| :---: | :--- | :--- | :--- | :---: |
| 1 | `minced_pork` | หมูสับ | `assets/icons-3d/minced_pork.png` | `0` |
| 2 | `chicken` | ไก่ | `assets/icons-3d/chicken.png` | `0` |
| 3 | `shrimp` | กุ้ง | `assets/icons-3d/shrimp.png` | `0` |
| 4 | `fish` | ปลา | `assets/icons-3d/fish.png` | `0` |
| 5 | `squid` | หมึก | `assets/icons-3d/squid.png` | `0` |

### 2. หมวดผักและสมุนไพร (`veg` — 7 ชิ้น)
| ลำดับ | `slug` | ชื่อภาษาไทย | เส้นทางไฟล์ (`icon_path`) | เครื่องปรุงติดครัว (`is_pantry_staple`) |
| :---: | :--- | :--- | :--- | :---: |
| 6 | `basil` | ใบกะเพรา | `assets/icons-3d/basil.png` | `0` |
| 7 | `garlic` | กระเทียม | `assets/icons-3d/garlic.png` | `0` |
| 8 | `chili` | พริกขี้หนู | `assets/icons-3d/chili.png` | `0` |
| 9 | `kale` | คะน้า | `assets/icons-3d/kale.png` | `0` |
| 10 | `lime` | มะนาว | `assets/icons-3d/lime.png` | `0` |
| 11 | `shallot` | หอมแดง | `assets/icons-3d/shallot.png` | `0` |
| 12 | `tomato` | มะเขือเทศ | `assets/icons-3d/tomato.png` | `0` |

### 3. หมวดไข่ / เต้าหู้ (`egg_tofu` — 3 ชิ้น)
| ลำดับ | `slug` | ชื่อภาษาไทย | เส้นทางไฟล์ (`icon_path`) | เครื่องปรุงติดครัว (`is_pantry_staple`) |
| :---: | :--- | :--- | :--- | :---: |
| 13 | `egg` | ไข่ไก่ | `assets/icons-3d/egg.png` | `0` |
| 14 | `tofu` | เต้าหู้ไข่ | `assets/icons-3d/tofu.png` | `0` |
| 15 | `noodles` | เส้น/วุ้นเส้น | `assets/icons-3d/noodles.png` | `0` |

### 4. หมวดเครื่องปรุงติดครัวไทย (`pantry` — 7 ชิ้น)
| ลำดับ | `slug` | ชื่อภาษาไทย | เส้นทางไฟล์ (`icon_path`) | เครื่องปรุงติดครัว (`is_pantry_staple`) |
| :---: | :--- | :--- | :--- | :---: |
| 16 | `fish_sauce` | น้ำปลา | `assets/icons-3d/fish_sauce.png` | `1` |
| 17 | `curry_paste` | พริกแกง | `assets/icons-3d/curry_paste.png` | `1` |
| 18 | `coconut_milk` | กะทิ | `assets/icons-3d/coconut_milk.png` | `1` |
| 19 | `oyster_sauce` | ซอสหอย | `assets/icons-3d/oyster_sauce.png` | `1` |
| 20 | `oil` | น้ำมันพืช | `assets/icons-3d/oil.png` | `1` |
| 21 | `palm_sugar` | น้ำตาลปี๊บ | `assets/icons-3d/palm_sugar.png` | `1` |
| 22 | `lemongrass` | ข่า/ตะไคร้ | `assets/icons-3d/lemongrass.png` | `0` |
