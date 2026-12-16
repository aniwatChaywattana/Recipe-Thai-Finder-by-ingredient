# Recipe-Thai-Finder-by-ingredient (Lite Version) — Figma Design Specification

> **ชื่อแอป:** **Recipe-Thai-Finder-by-ingredient** (*Lite / Fridge-Only Version — คิดเมนูไทยจากของในตู้เย็น*)  
> **Repository:** `Recipe-Thai-Finder-by-ingredient`  
> **แพลตฟอร์มเป้าหมาย:** Mobile (iPhone 16 · `393 × 852`) & iPad Adaptive (iPad Pro 11" Landscape · `1194 × 834`)  
> **Design Tokens:** [`figma-lite/design-tokens.json`](./design-tokens.json) · **Interactive Preview:** [`figma-lite/prototype-preview.html`](./prototype-preview.html) · **Photo Assets:** [`figma/assets/images/manifest.json`](../figma/assets/images/manifest.json)

---

## 1. ภาพรวมรุ่น Lite (Fridge-Only)

**Recipe-Thai-Finder-by-ingredient (Lite Version)** คือเวอร์ชันที่ออกแบบมาให้โฟกัสที่ **"การเปิดตู้เย็น → ค้นหาเมนูไทยจากของที่มี (รวมถึงเมนูที่ขาดอีก 1–2 อย่าง) → ดูสูตรพร้อมวิธีทำทีละขั้นตอน"** โดยตัดความซับซ้อนด้านการจัดการการเงิน ตารางล่วงหน้า และโหมดจับเวลาข้างเตาออกทั้งหมด เหมาะสำหรับผู้ใช้ที่ต้องการความรวดเร็ว เปิดแอปแล้วรู้ทันทีว่าวัตถุดิบที่มีอยู่ทำเมนูอะไรได้บ้าง หรือขาดอีกเพียง 1–2 อย่างก็ทำได้

### ฟีเจอร์ที่คงไว้ในรุ่น Lite (Kept Features)
1. **ค้นเมนูจากวัตถุดิบในตู้เย็น (Fridge Finder + สแกนตู้เย็น):** ค้นหาและคัดกรองเมนูไทยจากวัตถุดิบที่มีอยู่จริง พร้อมภาพอาหารไทยจริง
2. **ปุ่ม "คิดไม่ออก? สุ่มเมนูเลย!" (Randomizer):** ตัวช่วยแก้ปัญหา Decision Fatigue สุ่มเมนูที่ทำได้จากของในตู้เย็นทันที
3. **ตู้เย็นของฉัน & ตัวเลือกวัตถุดิบ/เครื่องปรุงติดครัวไทย + ฟิลเตอร์:** แบ่งหมวดหมู่ (เนื้อสัตว์, ผักสมุนไพร, ไข่/เต้าหู้, เครื่องปรุงติดครัวไทย) และฟิลเตอร์ **อุปกรณ์ครัว** (กระทะ, หม้อทอดไร้น้ำมัน, ไมโครเวฟ), **ระดับความเผ็ด**, และ **เวลาทำ**
4. **ผลลัพธ์สูตรอาหารไทย & แนะนำเมนูที่ขาดอีก 1–2 อย่าง:** แสดง `% ตรงวัตถุดิบ` (ไม่หักคะแนนเครื่องปรุงติดครัวไทยพื้นฐาน), แยกส่วน **"แนะนำเมนูที่ขาดอีก 1–2 อย่าง"** เมื่อวัตถุดิบยังไม่ครบ พร้อมระบุสิ่งที่ขาดชัดเจน (เช่น `ขาด 1 อย่าง: โหระพา`), **วัตถุดิบใช้แทนได้ (Substitution Tips)** (เช่น ใช้โหระพาแทนกะเพรา / ใช้ไก่สับแทนหมูสับ), เวลาทำ, แคลอรี (kcal), และระดับความเผ็ด (ไม่มีการแสดงราคา ฿)
5. **รายละเอียดสูตรอาหาร (Recipe Detail):** ภาพอาหารขนาดใหญ่, ปรับจำนวนเสิร์ฟอัตโนมัติ, เช็กลิสต์วัตถุดิบ (มีแล้ว / ขาด) พร้อมคำแนะนำ **วัตถุดิบใช้แทนได้ (Substitution Tips)**, ขั้นตอนวิธีทำอาหารแบบมาตรฐานเรียงตามลำดับ, และปุ่มบันทึกสูตร / บันทึกว่าทำเมนูนี้แล้ว
6. **โปรไฟล์, สูตรที่บันทึกไว้, ประวัติสูตรอาหารที่เคยทำ และตั้งค่า (Profile, Saved Recipes, Cooking History & Embedded Settings):** รวมศูนย์จัดการส่วนตัวไว้ในแท็บ **`โปรไฟล์`** โดยฝัง **ตั้งค่า (⚙️ Settings)** ไว้ภายในหน้าโปรไฟล์ (ไอคอนเฟือง / แท็บย่อย) แทนการเพิ่มแท็บที่ 4 เพื่อให้ Navigation หลักคงความเรียบง่าย 3 แท็บ

### ฟีเจอร์ที่ตัดออกในรุ่น Lite (Removed Features)
- **การแสดงราคาและงบประมาณ (฿):** ตัดราคาต่อจานและงบประมาณรายสัปดาห์ออกทั้งหมด
- **วางแผนมื้อล่วงหน้า 7 วัน (Weekly Meal Planner):** ตัดหน้าแผนมื้อและปุ่ม `+ แผนมื้อ` ออกทั้งหมด
- **รายการจ่ายตลาดอัจฉริยะ (Smart Grocery List):** ตัดหน้าจ่ายตลาดออกทั้งหมด เหลือเฉพาะแท็กบอกว่า "ขาดกี่อย่าง" และคำแนะนำวัตถุดิบใช้แทนได้ในหน้ารายละเอียดสูตร
- **แจ้งเตือนวัตถุดิบใกล้หมดอายุ (Ingredient Expiry Alerts):** ตัดระบบติดตามวันหมดอายุและแถบแจ้งเตือนของใกล้หมดอายุออกทั้งหมด โฟกัสเฉพาะการจัดการวัตถุดิบที่มีอยู่จริงในตู้เย็น
- **Kitchen Counter Cook Mode และนาฬิกาจับเวลาทำอาหาร (Live Countdown Timer):** ตัดโหมดทำอาหารข้างเตาตัวอักษรใหญ่พิเศษ, แถบย่อ Sidebar สำหรับ Cook Mode และนาฬิกาจับเวลานับถอยหลังออกทั้งหมด คงไว้เฉพาะหน้ารายละเอียดสูตร (Recipe Detail) แบบมาตรฐาน

### สรุประบบหลักที่ใช้งานจริงใน `figma-lite/` (Active Systems Summary)
- **Design System & Tokens:** [`figma-lite/design-tokens.json`](./design-tokens.json) — โทเคนสี (`Warm Jasmine Cream`, `Thai Basil Green`, `Curry Amber`, `Chili Red`), ฟอนต์ (`IBM Plex Sans Thai`, `Plus Jakarta Sans`), Spacing, Radius, Shadow และ Responsive Breakpoints
- **Mobile Artboards (5 หน้า · `393 × 852`):** `01-home-fridge-finder.svg`, `02-ingredient-picker.svg`, `03-recipe-results.svg`, `04-recipe-detail.svg`, `05-profile-saved-history.svg`
- **iPad Adaptive Artboards (3 หน้า · `1194 × 834`):** `01-ipad-fridge-finder-split.svg`, `02-ipad-recipe-detail.svg`, `03-ipad-profile-saved-history.svg`
- **Interactive Prototype:** [`figma-lite/prototype-preview.html`](./prototype-preview.html) — พรีวิวแบบโต้ตอบได้สำหรับสลับโหมด Mobile/iPad, ทดลองเลือกวัตถุดิบ, สุ่มเมนู, ดูเมนูที่ขาดอีก 1–2 อย่างพร้อมวัตถุดิบใช้แทนได้, เปิดดูหน้ารายละเอียดสูตรอาหาร, และใช้งานหน้าโปรไฟล์ (สูตรที่บันทึก + ประวัติที่เคยทำ + ตั้งค่า)

---

## 2. เปรียบเทียบ Full Version vs Lite Version

| มิติการใช้งาน | Full Version (`figma/`) | Lite Version (`figma-lite/`) |
| :--- | :--- | :--- |
| **โครงสร้าง Navigation (Mobile)** | 4 แท็บ (`ค้นเมนู`, `วางแผน`, `จ่ายตลาด`, `บันทึกไว้`) | **3 แท็บ (`ค้นเมนู`, `ตู้เย็นฉัน`, `โปรไฟล์`)** — โดยตั้งค่า (⚙️) อยู่ภายในหน้าโปรไฟล์ |
| **โครงสร้าง Navigation (iPad)** | Sidebar 4 เมนู + Budget Pill | **Sidebar 3 เมนู (`ค้นเมนูจากของที่มี`, `ตู้เย็นของฉัน`, `โปรไฟล์ & สูตรของฉัน`) + ปุ่มสุ่มเมนู** |
| **จำนวนหน้าจอ (Artboards)** | 6 Mobile + 4 iPad (รวม 10 หน้า) | **5 Mobile + 3 iPad (รวม 8 หน้า)** |
| **การแสดงราคาและงบประมาณ (฿)** | แสดงราคาต่อจาน, งบรายสัปดาห์ (`฿890 / ฿1,200`) | **ตัดออกทั้งหมด** — แสดงเฉพาะ `% ตรงวัตถุดิบ`, เวลา, แคลอรี, และความเผ็ด |
| **วางแผนมื้อล่วงหน้า 7 วัน** | มีหน้า Weekly Meal Planner + ปุ่ม `+ แผนมื้อ` | **ตัดออกทั้งหมด** — โฟกัสทำกินมื้อปัจจุบันทันที |
| **รายการจ่ายตลาดอัจฉริยะ** | มีหน้า Smart Grocery List แยกหมวดตลาดสด | **ตัดออกทั้งหมด** — แสดงเพียงแท็กบอกว่า "ขาดกี่อย่าง" ในหน้ารายละเอียดสูตร |
| **แจ้งเตือนวัตถุดิบใกล้หมดอายุ** | มีระบบติดตามวันหมดอายุและแจ้งเตือน | **ตัดออกทั้งหมด** — จัดการเฉพาะรายการวัตถุดิบที่มีอยู่ในตู้เย็น |
| **ตู้เย็นของฉัน (จัดการวัตถุดิบ)** | อยู่ในแท็บย่อยและหน้าจ่ายตลาด | **ยกขึ้นมาเป็นแท็บหลัก `ตู้เย็นฉัน`** ทั้งบน Mobile และ iPad เพื่ออัปเดตของที่มีได้สะดวก |
| **โปรไฟล์, ประวัติที่เคยทำ & ตั้งค่า** | เน้นเฉพาะรายการที่บันทึกไว้ | **รวมในแท็บ `โปรไฟล์`** (สถิติ, สูตรที่บันทึกไว้, ประวัติสูตรอาหารที่เคยทำ, และตั้งค่า ⚙️ ฝังในหน้าเดียว) |

---

## 3. Design System & Tokens Reference

ใช้ Design Tokens ชุดเดียวกันด้านสีและตัวอักษรจาก [`figma-lite/design-tokens.json`](./design-tokens.json) เพื่อรักษาอัตลักษณ์ความอบอุ่น น่ารับประทาน และอ่านภาษาไทยได้คมชัด

### 3.1 Color Palette

| Token | Hex | ตัวอย่างการใช้งาน |
| :--- | :--- | :--- |
| `color.neutral.canvas` | `#FAF8F4` | พื้นหลังหลัก (Warm Jasmine Cream) ลดแสงจ้าตอนใช้งานในครัว |
| `color.neutral.surface` | `#FFFFFF` | การ์ดสูตรอาหาร, แถบนำทาง, Modal, Sidebar |
| `color.neutral.surfaceSubtle` | `#F2EFE9` | ช่องค้นหา, Chip ที่ยังไม่เลือก, พื้นหลังส่วนย่อย |
| `color.brand.primary` | `#2E7D52` | **Thai Basil Green** — ปุ่มหลัก, แท็บที่เลือก, สถานะ "มีวัตถุดิบครบ" |
| `color.brand.primaryHover` | `#1F5C3B` | สถานะกด/Hover ของปุ่มหลัก |
| `color.brand.primaryTint` | `#E7F4EC` | พื้นหลัง Chip ที่เลือก, Badge `% ตรงวัตถุดิบ`, แถบ Active ใน iPad Sidebar |
| `color.brand.accent` | `#E87A24` | **Curry / Saffron Amber** — ปุ่ม/แบนเนอร์ "สุ่มเมนูเลย!", สถานะวัตถุดิบขาด |
| `color.brand.accentTint` | `#FFF1E6` | พื้นหลัง Badge "ขาด 1 อย่าง", การ์ดไฮไลต์สุ่มเมนู |
| `color.brand.chili` | `#D64545` | **Chili Red** — ระดับความเผ็ดมาก / แซ่บจัดจ้าน, สถานะเตือนหรือลบรายการ |
| `color.neutral.textPrimary` | `#1E2421` | หัวข้อหลัก, ชื่อเมนู, เนื้อหาหลัก |
| `color.neutral.textSecondary` | `#5C6660` | ข้อความรอง, แคลอรี่ (kcal), เวลาทำ, ระดับความเผ็ด, แท็บที่ไม่เลือก |
| `color.neutral.border` | `#E5E0D8` | เส้นขอบการ์ด (`1px`), เส้นคั่นรายการ |

### 3.2 Typography & Layout Grids
- **Thai Primary Font:** `IBM Plex Sans Thai` (400 Regular, 500 Medium, 600 SemiBold, 700 Bold)
- **Numbers & EN Font:** `Plus Jakarta Sans` (สำหรับตัวเลข `% ตรงวัตถุดิบ`, `kcal`, เวลาทำ)
- **Thai Line-Height Rule:** `1.55` สำหรับเนื้อหาทั่วไป และ `1.65` สำหรับขั้นตอนทำอาหาร
- **Spacing Scale (4px base):** `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48`, `64` px
- **Border Radius:** `sm: 8px` · `md: 12px` · `lg: 16px` · `xl: 24px` · `pill: 999px`
- **Mobile Frame (iPhone 16):** `393 × 852 px` · 4 Columns · Margin `16px` · Gutter `12px` · Bottom Tab Bar `84px`
- **iPad Frame (iPad Pro 11" Landscape):** `1194 × 834 px` · 12 Columns · Margin `24px` · Gutter `16px` · Left Sidebar `220px`

---

## 4. Information Architecture & User Flows (3-Tab Lite IA)

> **UX Decision — Embedded Settings inside Profile:**  
> **ตั้งค่า (Settings)** ถูกออกแบบให้ **อยู่ภายในหน้าโปรไฟล์ (Profile Screen)** ผ่านปุ่มไอคอนเฟือง ⚙️ และแท็บย่อย (`บันทึกไว้` | `ประวัติที่เคยทำ` | `ตั้งค่า`) แทนการเพิ่มเป็นแท็บที่ 4 เพื่อรักษาโครงสร้าง **Mobile Bottom Nav ให้สะอาดตาที่ 3 แท็บ** (`ค้นเมนู` | `ตู้เย็นฉัน` | `โปรไฟล์`) และ **iPad Sidebar ที่ 3 เมนู** (`ค้นเมนูจากของที่มี` | `ตู้เย็นของฉัน` | `โปรไฟล์ & สูตรของฉัน`)

### 4.1 Information Architecture (Site Map)

```mermaid
flowchart TD
    App["Recipe-Thai-Finder-by-ingredient (Lite)"] --> T1["Tab 1: ค้นเมนู (Fridge Finder)"]
    App --> T2["Tab 2: ตู้เย็นฉัน (My Fridge & Filters)"]
    App --> T3["Tab 3: โปรไฟล์ (Profile, Saved & History)"]

    T1 --> S1["01 Home Fridge Finder\n(ค้นหา + สแกนตู้เย็น + สุ่มเมนู + แนะนำวันนี้)"]
    T1 --> S3["03 Recipe Results\n(ทำได้ทันที + แนะนำเมนูที่ขาดอีก 1–2 อย่าง + วัตถุดิบใช้แทนได้)"]
    T2 --> S2["02 Ingredient Picker\n(หมวดวัตถุดิบ + อุปกรณ์ครัว + ความเผ็ด + เวลา)"]
    S2 -->|"ดู 12 สูตรที่ทำได้"| S3
    S1 -.->|"ปุ่มคิดไม่ออก? สุ่มเมนูเลย!"| S4["04 Recipe Detail\n(ปรับเสิร์ฟ + เช็กลิสต์ + วัตถุดิบใช้แทนได้ + วิธีทำ)"]
    S3 --> S4
    T3 --> S5["05 Profile, Saved & History\n(โปรไฟล์ + ⚙️ ตั้งค่า + สูตรที่บันทึก + ประวัติที่เคยทำ)"]
    S5 --> S4
```

### 4.2 Core User Flow ("เปิดตู้เย็น → คัดเมนูที่ทำได้ & เมนูที่ขาดอีก 1–2 อย่าง → ดูรายละเอียดสูตร")

```mermaid
flowchart LR
    A["เปิดแอป\n(หน้าแรก ค้นเมนู)"] --> B{"คิดเมนูออกไหม?"}
    B -->|"ไม่เลย คิดไม่ออก!"| C["กด 'สุ่มเมนูเลย!'\n(อิงของในตู้เย็น)"]
    B -->|"เลือกวัตถุดิบที่มี"| D["ไปที่ 'ตู้เย็นฉัน'\nติ๊กวัตถุดิบ + เลือกอุปกรณ์/ความเผ็ด"]
    D --> E["ดูรายการสูตรไทย\n(ทำได้ทันที + แนะนำเมนูที่ขาดอีก 1–2 อย่าง)"]
    C --> F["เปิดหน้ารายละเอียดสูตร\n(กะเพราหมูสับไข่ดาว)"]
    E --> F
    F --> G["ดูเช็กลิสต์ + วัตถุดิบใช้แทนได้\nและวิธีทำทีละขั้นตอน"]
    F --> H["กดบันทึกสูตร หรือ 'บันทึกว่าทำเมนูนี้แล้ว'\nลงแท็บ 'โปรไฟล์'"]
```

---

## 5. Figma Component Library & Auto-Layout Spec

| Component Name | Auto-Layout | Padding / Gap | Variants / Properties |
| :--- | :--- | :--- | :--- |
| `Nav/BottomTabBar` | Horizontal, Space Around | `12px 16px 24px`, gap `8px` | `activeTab`: `search` (`ค้นเมนู`), `fridge` (`ตู้เย็นฉัน`), `profile` (`โปรไฟล์` — ใช้ไอคอน `nav-profile` รูปหัว+ไหล่ผู้ใช้) · Height `84px`, Mobile 3-Tab |
| `Nav/iPadSidebar` | Vertical, Hug/Fill | `24px 16px`, gap `8px` | `state`: `expanded (220px)` · `activeTab`: `search` (`ค้นเมนูจากของที่มี`), `fridge` (`ตู้เย็นของฉัน`), `profile` (`โปรไฟล์ & สูตรของฉัน` — ไอคอน `nav-profile` รูปหัว+ไหล่ผู้ใช้) |
| `Chip/Ingredient` (3D Glossy Emoji Tile) | Horizontal/Grid, Center | `48 × 48 px` (Mobile Fridge), `44 × 44 px` (Quick Chips / iPad), radius `14px` | **Icon-only tactile tile** (3D Glossy Ingredient PNG `128 × 128` จาก `figma-lite/assets/icons-3d/<id>.png` แสดงผลที่ `30–34px`, `object-fit: contain`, subtle drop-shadow, ไม่มีข้อความในปุ่ม + `title` tooltip) · `state`: `default (#F2EFE9 / #E5E0D8)`, `selected (#E7F4EC + #2E7D52 border)` |
| `Badge/MatchStatus` | Horizontal, Center | `4px 10px`, gap `4px`, radius `999px` | `type`: `full (#E7F4EC / #2E7D52)`, `missing (#FFF1E6 / #E87A24)` |
| `Button/Primary` | Horizontal, Center | `14px 20px`, gap `8px`, radius `12px` | `variant`: `primary (#2E7D52)`, `accent (#E87A24)`, `secondary (#F2EFE9)` · `size`: `md (44px)` |
| `Card/Recipe` | Vertical (Grid) / Horizontal (List) | `12px`, gap `10px`, radius `16px` | `isSaved`: boolean · `matchPercent`: text · `missingItems`: text · `substitutionTip`: text · `time`: text · `kcal`: text · `spice`: enum (ไม่มีราคา ฿ และไม่มี `+ แผนมื้อ`) |

### 5.1 3D Glossy Ingredient Emojis (22 PNG Icons) & `nav-profile` Icon

เพื่อให้การเลือกวัตถุดิบใน **ค้นเมนู (Quick Chips & iPad Split Pantry)**, **ตู้เย็นฉัน (My Fridge Picker)** และ **หน้ารายละเอียดสูตร (Recipe Detail)** ดูมีมิติ น่าสัมผัส และสม่ำเสมอข้ามแพลตฟอร์ม จึงใช้ชุด **3D Glossy Ingredient Emojis (`128 × 128 px`, PNG)** จำนวน 22 ไอคอนจาก [`figma-lite/assets/icons-3d/manifest.json`](./assets/icons-3d/manifest.json) (`figma-lite/assets/icons-3d/*.png`):
- **รูปแบบปุ่ม (Icon-only Tactile Tile):** กล่องสี่เหลี่ยมมุมมน (`48 × 48 px` ใน `ตู้เย็นฉัน` และ `44 × 44 px` ในแถบ Quick Chips / iPad Split Pantry, `border-radius: 13–14px`) วาง `<img src="./assets/icons-3d/<id>.png" class="ing-3d-icon">` ขนาด `34 × 34 px` (หรือ `30 × 30 px` ในแบบ compact) ด้วย `object-fit: contain` และเงาอ่อน (`drop-shadow`) กึ่งกลางปุ่ม **ไม่มีข้อความกำกับในปุ่ม** พร้อม `title` และ `aria-label` สำหรับ Hover Tooltip เพื่อยืนยันชื่อวัตถุดิบ
- **หน้ารายละเอียดสูตร (Recipe Detail):** แถวเช็กลิสต์วัตถุดิบแสดง 3D Glossy PNG ขนาด `20 × 20 px` นำหน้าชื่อวัตถุดิบและปริมาณชัดเจน พร้อม Badge สถานะ `มีแล้ว` / `ขาด`
- **Navigation Profile Icon (`nav-profile`):** แท็บ `โปรไฟล์` (Mobile Bottom Nav) และ `โปรไฟล์ & สูตรของฉัน` (iPad Sidebar) ยังคงใช้ไอคอน Inline SVG **User Profile** (วงกลมศีรษะ + เส้นโค้งช่วงไหล่, `id="nav-profile"`) สี `#2E7D52` (พร้อม fill อ่อน) เมื่อ Active และ `#5C6660` เมื่อ Inactive

| หมวดหมู่ (`icons-3d/manifest.json`) | ไฟล์ไอคอน 3D PNG (`figma-lite/assets/icons-3d/*.png`) |
| :--- | :--- |
| **เนื้อสัตว์ & อาหารทะเล** | `minced_pork.png` (หมูสับ) · `chicken.png` (ไก่) · `shrimp.png` (กุ้ง) · `fish.png` (ปลา) · `squid.png` (หมึก) |
| **โปรตีน & เส้น** | `egg.png` (ไข่ไก่) · `tofu.png` (เต้าหู้ไข่) · `noodles.png` (เส้น/วุ้นเส้น) |
| **ผัก & สมุนไพรไทย** | `basil.png` (ใบกะเพรา) · `garlic.png` (กระเทียม) · `chili.png` (พริกขี้หนู) · `kale.png` (คะน้า) · `lime.png` (มะนาว) · `shallot.png` (หอมแดง) · `tomato.png` (มะเขือเทศ) · `lemongrass.png` (ข่า/ตะไคร้) |
| **เครื่องปรุง & กะทิ** | `fish_sauce.png` (น้ำปลา) · `curry_paste.png` (พริกแกง) · `coconut_milk.png` (กะทิ) · `oyster_sauce.png` (ซอสหอย/ซีอิ๊ว) · `oil.png` (น้ำมันพืช) · `palm_sugar.png` (น้ำตาลปี๊บ) |

---

## 6. Screen-by-Screen Figma Specifications

### 6.1 Mobile Artboards (iPhone 16 · `393 × 852 px`)

ไฟล์ทั้งหมดอยู่ที่ `figma-lite/screens/mobile/` จัดกลุ่มด้วย Semantic `<g id="...">` และใช้ 3-Tab Bottom Navigation (`ค้นเมนู`, `ตู้เย็นฉัน`, `โปรไฟล์`):

#### 1) `01-home-fridge-finder.svg` — หน้าแรก "วันนี้กินอะไรดี?" (`ค้นเมนู` Active)
- **วัตถุประสงค์:** จุดเริ่มต้นหลักสำหรับคนที่เปิดตู้เย็นแล้วคิดเมนูไม่ออก สามารถค้นหา สแกนตู้เย็น หรือกดสุ่มเมนูได้ทันทีใน 1 แตะ
- **องค์ประกอบหลัก:**
  - `StatusBar` (`54px`) + `Header` แสดงแบรนด์ **`Recipe-Thai-Finder-by-ingredient`** และปุ่ม `สแกนตู้เย็น`
  - `SearchBar` — ช่องค้นหา `"ค้นหาวัตถุดิบ หรือชื่อเมนูไทย..."`
  - `SurpriseBanner` — แบนเนอร์เด่นสี `#E87A24` พร้อมข้อความ **"คิดไม่ออก? สุ่มเมนูเลย!"**
  - `HeroRecipeCard` — การ์ดภาพอาหารจริง "เมนูแนะนำวันนี้" (กะเพราหมูสับไข่ดาว) พร้อม Badge `% ตรงวัตถุดิบ`, เวลา, แคลอรี, และระดับความเผ็ด (ไม่มีราคา)
  - `QuickCarousel` — Carousel เมนูทำได้ทันที (`tomyum`, `kaijiao`, `greencurry`)
  - `BottomNav` (`84px`) — 3 แท็บ (`ค้นเมนู` Active `#2E7D52`, `ตู้เย็นฉัน`, `โปรไฟล์`)

#### 2) `02-ingredient-picker.svg` — หน้า "ตู้เย็นฉัน" (`ตู้เย็นฉัน` Active)
- **วัตถุประสงค์:** จัดการวัตถุดิบในตู้เย็นและเลือกฟิลเตอร์การทำอาหารให้ตรงกับอุปกรณ์ครัวที่มีจริง
- **องค์ประกอบหลัก:**
  - `StatusBar` + `Header` (*"ตู้เย็นฉัน"* + ตัวนับวัตถุดิบที่เลือก)
  - `CategorySections` — ติ๊กวัตถุดิบแยกหมวด: **เนื้อสัตว์**, **ผักสมุนไพร**, **ไข่/เต้าหู้**, **เครื่องปรุงติดครัวไทย** (น้ำปลา, ซีอิ๊วขาว, ซอสหอยนางรม ฯลฯ)
  - `FilterSection` — ฟิลเตอร์ **อุปกรณ์ครัว** (กระทะ, หม้อทอดไร้น้ำมัน, ไมโครเวฟ), **ระดับความเผ็ด**, และ **เวลาทำ**
  - `PreviewStrip` — แถบพรีวิวภาพอาหารจริงที่ทำได้จากของที่เลือก
  - `StickyCTA` — ปุ่ม **"ดู 12 สูตรที่ทำได้"** (`#2E7D52`) เหนือ `BottomNav` (`ตู้เย็นฉัน` Active)

#### 3) `03-recipe-results.svg` — หน้ารายการสูตรอาหารไทยที่จับคู่ได้ (`ค้นเมนู` Active)
- **วัตถุประสงค์:** แสดงผลลัพธ์สูตรอาหารไทยเรียงตามความพร้อมของวัตถุดิบ (โดยไม่หักคะแนนเครื่องปรุงติดครัวไทยพื้นฐาน) และแนะนำเมนูที่ขาดอีก 1–2 อย่างพร้อมวัตถุดิบใช้แทนได้
- **องค์ประกอบหลัก:**
  - `StatusBar` + `Header` (Back button + `"พบ 12 สูตรที่ทำได้"`)
  - `ActiveFilterPills` — แท็กวัตถุดิบและฟิลเตอร์ที่กำลังใช้งาน
  - `SortBar` — Segmented control: `ตรงวัตถุดิบสุด` (Active) · `ทำเร็วสุด` · `แคลอรีน้อยสุด`
  - `RecipeList` — แบ่งเป็น 2 ส่วนชัดเจน:
    1. **เมนูที่ทำได้ทันที (ครบวัตถุดิบ):** การ์ดภาพอาหารจริง (`kaprao`, `tomyum`) พร้อมป้าย `"ครบ 5/5 อย่าง"` (สีเขียว `#2E7D52`)
    2. **แนะนำเมนูที่ขาดอีก 1–2 อย่าง (Near-Match Tier):** การ์ดเมนูใกล้เคียง (`padseeew` หรือเมนูที่ขาด 1–2 อย่าง) พร้อมป้ายระบุของที่ขาดชัดเจน (เช่น `"ขาด 1 อย่าง: โหระพา"`) และแถบ **วัตถุดิบใช้แทนได้ (Substitution Tips)** (เช่น `ใช้โหระพาแทนกะเพรา` / `ใช้ไก่สับแทนหมูสับ`) โดยไม่หักคะแนนเครื่องปรุงติดครัวไทยพื้นฐาน
    - ทุกการ์ดแสดงเวลาทำ, kcal, ระดับความเผ็ด, และปุ่มหัวใจบันทึกสูตร (ไม่มีราคา ฿, ไม่มีปุ่ม `+ แผนมื้อ`)
  - `BottomNav` (`84px`) — แท็บ `ค้นเมนู` Active

#### 4) `04-recipe-detail.svg` — หน้ารายละเอียดสูตรอาหาร (Recipe Detail: กะเพราหมูสับไข่ดาว)
- **วัตถุประสงค์:** แสดงรายละเอียดสูตรอาหารแบบมาตรฐาน ปรับจำนวนเสิร์ฟ เช็กของที่มี/ขาด ดูวัตถุดิบใช้แทนได้ และอ่านวิธีทำทีละขั้นตอน (ไม่มีนาฬิกาจับเวลา และไม่มีโหมดทำอาหารข้างเตาพิเศษ)
- **องค์ประกอบหลัก:**
  - `HeroVisual` — ภาพ Hero เต็มขอบ (`kaprao.jpg`) พร้อมปุ่ม Back และปุ่ม Bookmark ลอยมุมบน
  - `BottomSheet` — แผ่นข้อมูลโค้งมน แสดงชื่อเมนูและแถบข้อมูล (`15 นาที` · `480 kcal` · `เผ็ดกลาง` · `2 ที่`)
  - `ServingStepper` — ตัวปรับจำนวนเสิร์ฟ (`-` `2 ที่` `+`) ปรับปริมาณวัตถุดิบอัตโนมัติ
  - `IngredientsChecklist` — เช็กลิสต์วัตถุดิบแยกสถานะ **มีแล้วในตู้เย็น** (เขียว) / **ขาด** (ส้ม) พร้อมกล่อง **วัตถุดิบใช้แทนได้ (Substitution Tips)** (เช่น ใช้โหระพาแทนกะเพรา / ใช้ไก่สับแทนหมูสับ)
  - `InstructionsList` — ขั้นตอนวิธีทำอาหารแบบมาตรฐานเรียงตามลำดับ (1, 2, 3...) อ่านง่าย และใน Interactive Prototype มีปุ่ม **"บันทึกว่าทำเมนูนี้แล้ว ✓"** สำหรับบันทึกลงประวัติในหน้าโปรไฟล์ (ไม่มีนาฬิกาจับเวลา และไม่มีปุ่มเริ่มโหมดทำอาหารข้างเตา)

#### 5) `05-profile-saved-history.svg` — หน้า "โปรไฟล์" (`โปรไฟล์` Active)
- **วัตถุประสงค์:** ศูนย์รวมข้อมูลส่วนตัว สูตรอาหารที่บันทึกไว้ ประวัติสูตรอาหารที่เคยทำ และการตั้งค่าความชอบ/อุปกรณ์ครัวในหน้าเดียว โดยไม่ต้องเพิ่มแท็บที่ 4 ใน Bottom Navigation
- **องค์ประกอบหลัก:**
  - `StatusBar` + `ProfileHeader` — Avatar, ชื่อ (`คุณอนิวัฒน์ · เชฟประจำบ้าน`), แถบสถิติ (`บันทึก 12 สูตร` · `เคยทำแล้ว 8 เมนู`), และปุ่ม **⚙️ ตั้งค่า (Settings)** มุมขวาบน
  - `ProfileSubTabs` — แท็บย่อยภายในหน้าโปรไฟล์: `บันทึกไว้` | `ประวัติที่เคยทำ` | `ตั้งค่า`
  - `SavedRecipesSection` — การ์ดสูตรที่บันทึกไว้ภาพอาหารจริง (`padthai`, `somtum`) พร้อมเวลาทำ, แคลอรี, และปุ่มดูสูตร
  - `CookingHistorySection` — **ประวัติสูตรอาหารที่เคยทำ** (`kaprao` `"ทำเมื่อ 2 วันที่แล้ว · ทำอีกครั้ง"`, `tomyum` `"ทำเมื่อ 5 วันที่แล้ว · ทำอีกครั้ง"`)
  - `EmbeddedSettingsStrip` — สรุปการตั้งค่าที่ฝังอยู่ในโปรไฟล์ (`ตั้งค่า: เผ็ดกลาง · ไม่ทานเนื้อวัว · กระทะ/หม้อทอด`) กดเพื่อปรับแต่งระดับความเผ็ด ข้อจำกัดอาหาร และอุปกรณ์ครัวเริ่มต้น
  - `BottomNav` (`84px`) — แท็บ `โปรไฟล์` Active (`#2E7D52`)

---

### 6.2 iPad Adaptive Artboards (iPad Pro 11" Landscape · `1194 × 834 px`)

ไฟล์ทั้งหมดอยู่ที่ `figma-lite/screens/ipad/` ออกแบบตามหลัก **iPadOS Adaptive Split-View** โดยใช้ 3-Item Left Sidebar (`ค้นเมนูจากของที่มี`, `ตู้เย็นของฉัน`, `โปรไฟล์ & สูตรของฉัน`) + ปุ่มสุ่มเมนู:

#### 1) `01-ipad-fridge-finder-split.svg` — Split-View Fridge Finder (`ค้นเมนูจากของที่มี` Active)
- **Layout Breakdown (`1194px` total):**
  - `SidebarNav` (`220px`) — แบรนด์ **`Recipe-Thai-Finder-by-ingredient`**, 3 เมนูหลัก (`ค้นเมนูจากของที่มี`, `ตู้เย็นของฉัน`, `โปรไฟล์ & สูตรของฉัน`), และปุ่มเด่น **"คิดไม่ออก? สุ่มเมนูเลย!"** (ไม่มี Budget Pill)
  - `LeftPane` (`340px`) — แผงเลือกวัตถุดิบในตู้เย็นแยกหมวด + ฟิลเตอร์อุปกรณ์ครัวและความเผ็ด (อัปเดตผลลัพธ์ทางขวาแบบ Live โดยไม่หักคะแนนเครื่องปรุงติดครัวไทยพื้นฐาน)
  - `MainCanvas` (`634px`) — ตารางผลลัพธ์สูตรอาหารไทย 2 คอลัมน์ (6 การ์ดภาพจริง: `kaprao`, `kaijiao`, `tomyum`, `greencurry`, `padseeew`, `padthai`) แบ่งส่วนเมนูที่ทำได้ทันทีและ **"แนะนำเมนูที่ขาดอีก 1–2 อย่าง"** พร้อมป้ายระบุของที่ขาด (`ขาด 1 อย่าง: โหระพา`), **วัตถุดิบใช้แทนได้ (Substitution Tips)**, `% ตรงวัตถุดิบ`, เวลา, แคลอรี, ความเผ็ด, และปุ่มบันทึก (ไม่มีราคา ฿)

#### 2) `02-ipad-recipe-detail.svg` — หน้ารายละเอียดสูตรอาหาร (iPad Recipe Detail)
- **วัตถุประสงค์:** แสดงรายละเอียดสูตรอาหารแบบมาตรฐานครบถ้วนบนหน้าจอ iPad ทั้งภาพอาหาร, ตัวปรับจำนวนเสิร์ฟ, เช็กลิสต์วัตถุดิบ + วัตถุดิบใช้แทนได้, และขั้นตอนวิธีทำอาหารแบบปกติ (ไม่มี Live Countdown Timer และไม่มีโหมดทำอาหารข้างเตาพิเศษ)
- **Layout Breakdown (`1194px` total):**
  - `SidebarNav` (`220px`) — Sidebar มาตรฐาน (`ค้นเมนูจากของที่มี` Active)
  - `LeftPane` (`380px`) — ภาพ Hero อาหาร (`kaprao.jpg`), ข้อมูลสรุป (`15 นาที` · `480 kcal` · `เผ็ดกลาง`), `ServingStepper`, เช็กลิสต์วัตถุดิบ (มีแล้ว / ขาด), และกล่อง **วัตถุดิบใช้แทนได้ (Substitution Tips)** (เช่น ใช้โหระพาแทนกะเพรา / ใช้ไก่สับแทนหมูสับ)
  - `MainCanvas` (`594px`) — ขั้นตอนวิธีทำอาหารแบบมาตรฐานเรียงตามลำดับ (Step-by-Step Instructions) อ่านชัดเจนเป็นระเบียบ (ไม่มีนาฬิกาจับเวลา และไม่มีปุ่ม Cook Mode พิเศษ)

#### 3) `03-ipad-profile-saved-history.svg` — โปรไฟล์ + ตั้งค่า & Two-Column "สูตรที่บันทึกไว้ + ประวัติสูตรอาหารที่เคยทำ" (`โปรไฟล์ & สูตรของฉัน` Active)
- **Layout Breakdown (`1194px` total):**
  - `SidebarNav` (`220px`) — เมนู `โปรไฟล์ & สูตรของฉัน` Active
  - `ProfileHeaderAndSettings` (ส่วนบนของพื้นที่หลัก) — Avatar, `คุณอนิวัฒน์ · เชฟประจำบ้าน`, สถิติ (`บันทึก 12 สูตร` · `เคยทำแล้ว 8 เมนู`), และแถบ **⚙️ ตั้งค่าแอป & ความชอบ** (ไม่ทานเนื้อวัว, เผ็ดกลาง, กระทะ/หม้อทอดไร้น้ำมัน, ปุ่มแก้ไขตั้งค่า)
  - **2-Column Main Area ด้านล่าง:**
    - `LeftPane` — **สูตรที่บันทึกไว้** (การ์ดภาพอาหารจริง: `padthai`, `somtum`, `massaman`) พร้อมป้ายบอกความพร้อมของวัตถุดิบและปุ่มดูสูตร
    - `RightPane` — **ประวัติสูตรอาหารที่เคยทำ** (การ์ดภาพอาหารจริง: `kaprao`, `tomyum`, `kaijiao` พร้อมเวลาที่ทำล่าสุด เช่น `"ทำเมื่อ 2 วันที่แล้ว"`, `"ทำเมื่อ 5 วันที่แล้ว"` และปุ่ม `"ดูสูตร / ทำอีกครั้ง"`)

---

## 7. วิธีนำเข้า Figma อย่างละเอียด (Figma Import Guide)

### วิธีที่ 1: นำเข้า SVG Artboards (Drag & Drop)
1. เปิดโปรเจกต์ใหม่ใน **Figma** แล้วสร้าง 2 Pages:
   - `📱 Mobile Lite (iPhone 16)`
   - `💻 iPad Lite (iPad Pro 11" Landscape)`
2. ลากไฟล์ SVG ทั้ง 5 ไฟล์จาก `figma-lite/screens/mobile/` วางลงในหน้า Mobile (`01-home-fridge-finder.svg` ถึง `05-profile-saved-history.svg`, ขนาด `393 × 852`)
3. ลากไฟล์ SVG ทั้ง 3 ไฟล์จาก `figma-lite/screens/ipad/` วางลงในหน้า iPad (`01-ipad-fridge-finder-split.svg` ถึง `03-ipad-profile-saved-history.svg`, ขนาด `1194 × 834`)
4. เลือกแต่ละ Artboard แล้วกด `Cmd/Ctrl + Opt/Alt + G` (Frame Selection) และตั้งชื่อ Frame ตามชื่อไฟล์
5. เชื่อม Prototype Links ในแท็บ **Prototype** ตาม Flow ในหัวข้อที่ 4

### วิธีที่ 2: นำเข้า Design Tokens (`figma-lite/design-tokens.json`) ด้วย Tokens Studio
1. ใน Figma เปิดปลั๊กอิน **`Tokens Studio for Figma`**
2. เลือก **Tools → Load from file/folder or preset** แล้วเลือก [`figma-lite/design-tokens.json`](./design-tokens.json)
3. กด **Styles & Variables → Export styles & variables to Figma** เพื่อสร้าง Figma Variables และ Text Styles

### วิธีที่ 3: นำเข้า Interactive HTML Prototype ด้วย `html.to.design`
1. เปิดไฟล์ [`figma-lite/prototype-preview.html`](./prototype-preview.html) ในเบราว์เซอร์ (หรือรัน `npx serve figma-lite`)
2. ใน Figma เปิดปลั๊กอิน **`html.to.design`** และเลือก Viewport `393px` (Mobile) หรือ `1194px` (iPad) เพื่อนำเข้า DOM เป็น Editable Figma Layers

### Checklist การตั้งค่าฟอนต์ใน Figma
- ติดตั้งฟอนต์ **IBM Plex Sans Thai** และ **Plus Jakarta Sans** (รองรับใน Figma โดยอัตโนมัติผ่าน Google Fonts)
- หากเปิด SVG แล้วฟอนต์แสดงเป็น fallback ให้กด `Cmd/Ctrl + A` → เปลี่ยนฟอนต์ในแถบขวา **Selection Fonts** เป็น `IBM Plex Sans Thai`

---

## 8. Real Thai Food Photography Assets

ไฟล์ภาพถ่ายอาหารไทยของจริงทั้งหมด 12 เมนู (กว้าง `600px`, JPEG) ถูกจัดเก็บไว้ที่ `figma/assets/images/` พร้อมดัชนีอ้างอิงใน [`figma/assets/images/manifest.json`](../figma/assets/images/manifest.json) โดยหน้าจอ SVG ใน `figma-lite/` ฝังภาพเหล่านี้เป็น Base64 Data URI เพื่อเปิดใน Figma แบบ Offline ได้ทันที และ `prototype-preview.html` อ้างอิงผ่าน `../figma/assets/images/<id>.jpg`
