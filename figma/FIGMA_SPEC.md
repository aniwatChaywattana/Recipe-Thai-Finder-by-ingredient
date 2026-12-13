# Recipe-Thai-Finder-by-ingredient — Figma Design Specification

> **ชื่อแอป:** **Recipe-Thai-Finder-by-ingredient** (*คิดเมนูไทยจากของในตู้เย็น*)  
> **Repository:** `Recipe-Thai-Finder-by-ingredient`  
> **แพลตฟอร์มเป้าหมาย:** Mobile (iPhone 16 · `393 × 852`) & iPad Adaptive (iPad Pro 11" Landscape · `1194 × 834`)  
> **Design Tokens:** [`figma/design-tokens.json`](./design-tokens.json) · **Interactive Preview:** [`figma/prototype-preview.html`](./prototype-preview.html) · **Photo Assets:** [`figma/assets/images/manifest.json`](./assets/images/manifest.json)

---

## 1. ภาพรวมโปรเจกต์และแนวคิด (Product Vision)

**Recipe-Thai-Finder-by-ingredient** คือแอปพลิเคชันค้นหาสูตรอาหารไทยจากวัตถุดิบที่มีอยู่จริงในตู้เย็นและวางแผนมื้ออาหารรายสัปดาห์ ออกแบบมาเพื่อแก้ปัญหาคลาสสิกของคนไทยอย่าง *"เปิดตู้เย็นแล้วไม่รู้จะทำอะไรกินดี"* โดยนำแนวคิดเรื่อง **Smart Meal Planning, Budget Control และ Zero Food Waste** จากแอป **NeatEat** มาปรับให้เข้ากับบริบทครัวไทย วัตถุดิบไทย เครื่องปรุงติดครัว และไลฟ์สไตล์คนไทยอย่างแท้จริง

### กลุ่มผู้ใช้เป้าหมาย (Target Personas)
1. **คนทำงาน/เด็กหอ/ชาวคอนโด:** มีเวลาทำอาหารจำกัด (15–20 นาที) มีอุปกรณ์ครัวไม่ครบ (เช่น มีแค่กระทะไฟฟ้า หม้อทอดไร้น้ำมัน หรือไมโครเวฟ) อยากคุมงบค่าอาหารรายสัปดาห์
2. **พ่อบ้านแม่บ้าน/ครอบครัวไทย:** ซื้อของสดจากตลาดหรือซูเปอร์ฯ ไว้เยอะ อยากจับคู่วัตถุดิบร่วมกันข้ามมื้อเพื่อไม่ให้ผักสมุนไพร (ใบกะเพรา โหระพา พริก) เน่าเสียก่อนใช้หมด
3. **สายคิดไม่ออก (Decision Fatigue):** เบื่อคำถาม "วันนี้กินอะไรดี" ต้องการตัวช่วยตัดสินใจทันทีในปุ่มเดียว

---

## 2. เปรียบเทียบ NeatEat vs Recipe-Thai-Finder-by-ingredient

ตารางด้านล่างสรุปจุดที่นำแนวคิดเด่นของ **NeatEat** มาประยุกต์ และจุดที่ปรับปรุงเฉพาะสำหรับอาหารไทย:

| มิติการใช้งาน | แนวคิดจาก **NeatEat** (ต้นแบบที่นำมาใช้) | การปรับให้เข้ากับ **Recipe-Thai-Finder-by-ingredient** (บริบทครัวไทย) |
| :--- | :--- | :--- |
| **การค้นหาจากของที่มี** | สแกน/เลือกวัตถุดิบในตู้เย็นเพื่อคัดสูตรที่ทำได้ทันที | เพิ่ม **Quick Thai Fridge Chips** (หมูสับ, ไข่ไก่, กะเพรา, กุ้ง, พริก, กระเทียม) พร้อมแยกหมวด **เครื่องปรุงติดครัวไทย** (น้ำปลา, ซีอิ๊วขาว, ซอสหอยนางรม, น้ำตาลปี๊บ) ที่ระบบติ๊กให้อัตโนมัติ |
| **การแก้ปัญหาคิดไม่ออก** | แนะนำเมนูตามเป้าหมายโภชนาการ | เพิ่มปุ่มเด่น **"คิดไม่ออก? สุ่มเมนูเลย!"** สี Curry Amber (`#E87A24`) ที่สุ่มเฉพาะเมนูที่ตรงกับของในตู้เย็นและระดับความเผ็ดที่เลือก |
| **การวางแผนมื้อรายสัปดาห์** | **Weekly Meal Planner** วางแผน 7 วัน คุมงบ และลดอาหารเหลือทิ้ง | แสดง **Shared-Ingredient Badge** (*"ใช้วัตถุดิบร่วมกัน ลดของเหลือ"*) เช่น ซื้อใบกะเพรา+หมูสับครั้งเดียวทำได้ทั้งกะเพราหมูสับและไข่เจียวหมูสับ พร้อมปุ่ม **"สลับเมนู"** ที่คำนวณงบเป็น **บาท (฿)** ทันที |
| **รายการจ่ายตลาด** | **Smart Grocery List** รวมวัตถุดิบซ้ำจากทุกมื้อให้อัตโนมัติ | หักลบของที่มีในตู้เย็นออกให้อัตโนมัติ แยกหมวดตามทางเดินซื้อของคนไทย (**ตลาดสด/เนื้อสัตว์**, **ผักสมุนไพร**, **ของแห้ง/เครื่องปรุง**) พร้อมประมาณการราคาเป็น **บาท (฿)** |
| **ฟิลเตอร์และข้อจำกัด** | ฟิลเตอร์อาหารที่แพ้, เวลาทำ, และอุปกรณ์ครัว | เพิ่มฟิลเตอร์ **ระดับความเผ็ด 4 ระดับ** (ไม่เผ็ด / เผ็ดน้อย / เผ็ดกลาง / แซ่บจัดจ้าน 🌶️) และ **อุปกรณ์ครัวหอพัก/คอนโด** (กระทะ, หม้อทอดไร้น้ำมัน, ไมโครเวฟ, หม้อต้ม) |
| **ประสบการณ์ทำอาหารบน iPad** | ดูสูตรและเช็กลิสต์วัตถุดิบ | ออกแบบ **Kitchen Counter Cook Mode** โดยเฉพาะสำหรับวาง iPad ข้างเตา: ยุบ Sidebar เหลือ `76px`, ตัวอักษรขั้นตอนใหญ่พิเศษ `24px`, ปุ่มทัชขนาด `56px` และตัวจับเวลานับถอยหลังในตัว |

---

## 3. Design System & Tokens Reference

ทุกไฟล์ (Mobile SVG, iPad SVG และ Interactive Prototype) ใช้ Design Tokens ชุดเดียวกันจาก [`figma/design-tokens.json`](./design-tokens.json) เพื่อให้ภาพรวมอบอุ่น น่ารับประทาน และอ่านภาษาไทยได้สบายตา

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
| `color.brand.chili` | `#D64545` | **Chili Red** — ระดับความเผ็ดมาก, แจ้งเตือนวัตถุดิบใกล้หมดอายุ |
| `color.neutral.textPrimary` | `#1E2421` | หัวข้อหลัก, ชื่อเมนู, เนื้อหาหลัก (Contrast > 12:1 บน `#FAF8F4`) |
| `color.neutral.textSecondary` | `#5C6660` | ข้อความรอง, แคลอรี่, เวลาทำ, ราคาบาท, แท็บที่ไม่เลือก |
| `color.neutral.border` | `#E5E0D8` | เส้นขอบการ์ด (`1px`), เส้นคั่นรายการ |

### 3.2 Typography
- **Thai Primary Font:** `IBM Plex Sans Thai` (400 Regular, 500 Medium, 600 SemiBold, 700 Bold)
- **Numbers & EN Font:** `Plus Jakarta Sans` (สำหรับตัวเลขราคา `฿45`, เปอร์เซ็นต์ `100%`, นาฬิกาจับเวลา `03:00`)
- **Thai Line-Height Rule:** ใช้ `line-height: 1.55` สำหรับเนื้อหาทั่วไป และ `1.65` สำหรับขั้นตอนทำอาหาร เพื่อป้องกันสระบน-ล่างและวรรณยุกต์ภาษาไทยซ้อนทับกัน

### 3.3 Spacing, Radii & Layout Grids
- **Spacing Scale (4px base):** `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48`, `64` px
- **Border Radius:** `sm: 8px` · `md: 12px` · `lg: 16px` · `xl: 24px` · `pill: 999px`
- **Mobile Frame (iPhone 16):** `393 × 852 px` · 4 Columns · Margin `16px` · Gutter `12px` · Bottom Tab Bar `84px`
- **iPad Frame (iPad Pro 11" Landscape):** `1194 × 834 px` · 12 Columns · Margin `24px` · Gutter `16px` · Left Sidebar `220px` (ยุบเหลือ `76px` ใน Cook Mode)

---

## 4. Information Architecture & User Flows

### 4.1 Information Architecture (Site Map)

```mermaid
flowchart TD
    App["Recipe-Thai-Finder-by-ingredient"] --> T1["Tab 1: ค้นเมนู (Fridge Finder)"]
    App --> T2["Tab 2: วางแผน (Weekly Planner)"]
    App --> T3["Tab 3: จ่ายตลาด (Smart Grocery)"]
    App --> T4["Tab 4: บันทึกไว้ (Saved Recipes)"]

    T1 --> S1["01 Home Fridge Finder\n(Quick Chips + สุ่มเมนู + สแกนตู้เย็น)"]
    T1 --> S2["02 Ingredient Picker\n(หมวดวัตถุดิบ + อุปกรณ์ + ความเผ็ด)"]
    S1 --> S3["03 Recipe Results\n(เรียงตาม % ตรงวัตถุดิบ / เร็ว / ประหยัด)"]
    S2 --> S3
    S1 -.->|"ปุ่มคิดไม่ออก? สุ่มเมนูเลย!"| S4["04 Recipe Detail & Cook Mode\n(ปรับจำนวนที่ + เช็กลิสต์ + จับเวลา)"]
    S3 --> S4

    T2 --> S5["05 Weekly Meal Planner\n(งบรายสัปดาห์ + 7 วัน + สลับเมนู)"]
    S5 -->|"สร้างรายการซื้อของอัตโนมัติ"| S6["06 Smart Grocery List\n(หักของในตู้เย็น + แยกหมวดตลาดสด)"]
    S4 -->|"เพิ่มเข้าแผนมื้อ"| S5
    T3 --> S6
    T4 --> S4
```

### 4.2 Core User Flow ("เปิดตู้เย็น → ทำกินได้จริง → คุมงบทั้งสัปดาห์")

```mermaid
flowchart LR
    A["เปิดแอป\n(หน้าแรก ค้นเมนู)"] --> B{"คิดเมนูออกไหม?"}
    B -->|"ไม่เลย คิดไม่ออก!"| C["กด 'สุ่มเมนูเลย!'\n(อิงของในตู้เย็น)"]
    B -->|"อยากเลือกจากของที่มี"| D["ติ๊กวัตถุดิบในตู้เย็น\n+ เลือกอุปกรณ์/ความเผ็ด"]
    D --> E["ดูรายการสูตรไทย\nเรียงตาม % ตรงวัตถุดิบ"]
    C --> F["เปิดหน้ารายละเอียดสูตร\n(กะเพราหมูสับไข่ดาว)"]
    E --> F
    F --> G["กด 'เริ่มโหมดทำอาหาร'\n(Step-by-Step + Timer)"]
    F --> H["กด '+ แผนมื้อ'\nลงตาราง 7 วัน"]
    H --> I["Smart Grocery List\nรวมของซ้ำ + หักของที่มี\nสรุปยอดเป็นบาท (฿)"]
```

---

## 5. Figma Component Library & Auto-Layout Spec

เมื่อแปลง Artboards เป็น Design System ใน Figma ให้สร้าง Main Components พร้อม Auto-Layout และ Variants ดังนี้:

| Component Name | Auto-Layout | Padding / Gap | Variants / Properties |
| :--- | :--- | :--- | :--- |
| `Nav/BottomTabBar` | Horizontal, Space Between | `12px 16px 24px`, gap `8px` | `activeTab`: `search`, `plan`, `grocery`, `saved` (Height `84px`, Mobile only) |
| `Nav/iPadSidebar` | Vertical, Hug/Fill | `24px 16px`, gap `8px` | `state`: `expanded (220px)`, `collapsed (76px)` · `activeTab` |
| `Chip/Ingredient` | Horizontal, Center | `8px 14px`, gap `6px`, radius `999px` | `state`: `default (#F2EFE9)`, `selected (#E7F4EC + #2E7D52 border)`, `expiring (#FDECEC)` |
| `Badge/MatchStatus` | Horizontal, Center | `4px 10px`, gap `4px`, radius `999px` | `type`: `full (#E7F4EC / #2E7D52)`, `missing (#FFF1E6 / #E87A24)` |
| `Button/Primary` | Horizontal, Center | `14px 20px`, gap `8px`, radius `12px` | `variant`: `primary (#2E7D52)`, `accent (#E87A24)`, `secondary (#F2EFE9)` · `size`: `md (44px)`, `cook (56px)` |
| `Card/Recipe` | Vertical (Grid) / Horizontal (List) | `12px`, gap `10px`, radius `16px` | `showAddPlan`: boolean · `isSaved`: boolean · `matchPercent`: text |
| `Card/MealSlot` | Horizontal, Space Between | `12px 14px`, gap `10px`, radius `12px` | `mealType`: `เช้า`, `กลางวัน`, `เย็น` · `sharedIngredient`: boolean |
| `Row/GroceryItem` | Horizontal, Center | `12px 16px`, gap `12px` | `checked`: boolean · `category`: `fresh`, `herbs`, `pantry` |

---

## 6. Screen-by-Screen Figma Specifications

### 6.1 Mobile Artboards (iPhone 16 · `393 × 852 px`)

ไฟล์ทั้งหมดอยู่ที่ `figma/screens/mobile/` โดยจัดกลุ่ม Layer ด้วย Semantic `<g id="...">` เพื่อความสะดวกในการแก้ไขใน Figma

#### 1) `01-home-fridge-finder.svg` — หน้าแรก "วันนี้กินอะไรดี?"
- **วัตถุประสงค์:** จุดเริ่มต้นหลักสำหรับคนที่เปิดตู้เย็นแล้วคิดเมนูไม่ออก สามารถเลือกวัตถุดิบด่วนหรือกดสุ่มเมนูได้ทันทีใน 1 แตะ
- **โครงสร้าง Auto-Layout (Vertical, padding `16px`, gap `16px`):**
  - `StatusBar` (`54px`) — iOS Status Bar (9:41)
  - `Header` — ข้อความทักทาย *"วันนี้กินอะไรดี?"* + ปุ่มสแกนตู้เย็น (`สแกนตู้เย็น`)
  - `SearchBar` — ช่องค้นหา `"ค้นหาวัตถุดิบ หรือชื่อเมนูไทย..."` (radius `12px`, `#FFFFFF` + border `#E5E0D8`)
  - `SurpriseBanner` — แบนเนอร์เด่นสี `#E87A24` พร้อมข้อความ **"คิดไม่ออก? สุ่มเมนูเลย!"** (Shadow `accentGlow`)
  - `IngredientChips` — แถว Quick Fridge Chips (หมูสับ, ไข่ไก่, กะเพรา, กระเทียม, กุ้ง, พริก) + ปุ่ม `"เลือกเพิ่ม →"`
  - `RecipeCards` — หัวข้อ *"เมนูที่ทำได้ทันที"* พร้อมการ์ดเมนูไทย (กะเพราหมูสับไข่ดาว, ไข่เจียวหมูสับ, ต้มยำกุ้งน้ำข้น) แสดง Badge `% ตรงวัตถุดิบ`, เวลาทำ, และราคาต่อจาน
  - `BottomNav` (`84px`) — แท็บ `ค้นเมนู` (Active `#2E7D52`)
- **Prototype Interactions:**
  - Tap `เลือกเพิ่ม` → Navigate to `02-ingredient-picker`
  - Tap `สุ่มเมนูเลย!` → Open/Navigate to `04-recipe-detail-cook`
  - Tap `RecipeCard` → Navigate to `04-recipe-detail-cook`

#### 2) `02-ingredient-picker.svg` — หน้าเลือกวัตถุดิบในตู้เย็น & ฟิลเตอร์
- **วัตถุประสงค์:** ให้ผู้ใช้ติ๊กของที่มีในตู้เย็นครบทุกหมวด รวมถึงกรองตามอุปกรณ์ครัวที่มีจริงและระดับความเผ็ด
- **โครงสร้าง Auto-Layout:**
  - `StatusBar` + `TopAppBar` (ปุ่มย้อนกลับ + ชื่อหน้า *"ของในตู้เย็นฉัน"* + ตัวนับ `"เลือกแล้ว 6 อย่าง"`)
  - `CategorySections` — แบ่งกลุ่มชัดเจน: **เนื้อสัตว์**, **ผักสมุนไพร**, **ไข่/เต้าหู้**, **เครื่องปรุงติดครัวไทย** (ติ๊กน้ำปลา/ซีอิ๊ว/น้ำมันพืชให้อัตโนมัติ)
  - `FilterSection` — ฟิลเตอร์ **อุปกรณ์ครัว** (กระทะ, หม้อทอดไร้น้ำมัน, ไมโครเวฟ) + **ระดับความเผ็ด** (ไม่เผ็ด → แซ่บมาก) + **เวลาทำ** (< 15 นาที / < 30 นาที)
  - `StickyCTA` — แถบด้านล่างติดขอบพร้อมปุ่มเต็มความกว้าง **"ดู 12 สูตรที่ทำได้"** (`#2E7D52`)
- **Prototype Interactions:**
  - Tap `ดู 12 สูตรที่ทำได้` → Navigate to `03-recipe-results`

#### 3) `03-recipe-results.svg` — หน้ารายการสูตรอาหารไทยที่จับคู่ได้
- **วัตถุประสงค์:** แสดงผลลัพธ์สูตรอาหารไทยที่เรียงลำดับตามความพร้อมของวัตถุดิบ ช่วยตัดสินใจได้เร็วทั้งเรื่องเวลา แคลอรี่ และงบประมาณ
- **โครงสร้าง Auto-Layout:**
  - `StatusBar` + `Header` (Back button + `"พบ 12 สูตรที่ทำได้"`)
  - `ActiveFilterPills` — แถบ Horizontal Scroll แสดงวัตถุดิบ/ฟิลเตอร์ที่เลือกอยู่
  - `SortBar` — Segmented control: `ตรงวัตถุดิบสุด` (Active) · `ทำเร็วสุด` · `ประหยัดสุด`
  - `RecipeList` — การ์ดสูตรอาหารไทยแสดง Match Badge (`"ครบ 5/5 อย่าง"` สีเขียว หรือ `"ขาด 1 อย่าง: โหระพา"` สีส้ม), เวลาทำ (`15 นาที`), พลังงาน (`480 kcal`), ราคาประมาณ (`฿45/จาน`), และปุ่ม `"+ แผนมื้อ"`
  - `BottomNav` (`84px`) — แท็บ `ค้นเมนู` Active

#### 4) `04-recipe-detail-cook.svg` — หน้ารายละเอียดสูตร (กะเพราหมูสับไข่ดาว)
- **วัตถุประสงค์:** แสดงรายละเอียดสูตรอาหารครบถ้วน ปรับจำนวนเสิร์ฟได้ เช็กของที่มี/ขาดได้ชัดเจนก่อนลงมือทำ
- **โครงสร้าง Auto-Layout:**
  - `HeroVisual` — ภาพประกอบเมนูไทยพร้อมปุ่ม Back และปุ่ม Bookmark (`บันทึกไว้`) ลอยมุมบน
  - `RecipeHeader` — ชื่อเมนู (*กะเพราหมูสับไข่ดาว*) + Pills: เวลา `15 นาที`, `520 kcal`, `฿45/จาน`, ความเผ็ด `เผ็ดกลาง 🌶️🌶️`
  - `ServingStepper` — แถบปรับจำนวนเสิร์ฟ (`-` `2 ที่` `+`) ที่ปรับปริมาณวัตถุดิบอัตโนมัติ
  - `IngredientsChecklist` — รายการวัตถุดิบแยกสถานะชัดเจน: ติ๊กเขียว = **มีแล้วในตู้เย็น**, แท็กส้ม = **ขาด (เพิ่มลงจ่ายตลาดได้)**
  - `StepsPreview` — ตัวอย่างขั้นตอนทำอาหารแบบกระชับ
  - `StickyCTA` — ปุ่มหลัก **"เริ่มโหมดทำอาหาร"** (`#2E7D52`) + ปุ่มรอง `"+ แผนมื้อ"`

#### 5) `05-weekly-meal-planner.svg` — หน้าวางแผนมื้ออาหารรายสัปดาห์ (สไตล์ NeatEat)
- **วัตถุประสงค์:** วางแผนมื้ออาหารล่วงหน้า 7 วันเพื่อคุมงบและใช้วัตถุดิบร่วมกันอย่างคุ้มค่า
- **โครงสร้าง Auto-Layout:**
  - `StatusBar` + `Header` (*"วางแผนมื้ออาหาร"* + ปุ่ม `"จัดแผนอัตโนมัติ"`)
  - `BudgetCard` — Progress bar แสดงงบประมาณ (`฿890 / ฿1,200 ต่อสัปดาห์`) + สถิติลดของเหลือ
  - `DayStrip` — แถบเลือกวัน 7 วัน (`จ.` – `อา.`) พร้อมจุดสถานะมื้อ
  - `MealSlots` — การ์ด 3 มื้อ (**เช้า / กลางวัน / เย็น**) แต่ละการ์ดแสดง Badge *"ใช้วัตถุดิบร่วมกัน ลดของเหลือ"* และปุ่ม **"สลับเมนู"**
  - `BottomNav` (`84px`) — แท็บ `วางแผน` Active

#### 6) `06-smart-grocery-list.svg` — หน้ารายการจ่ายตลาดอัจฉริยะ
- **วัตถุประสงค์:** รวมวัตถุดิบที่ต้องซื้อเพิ่มจากแผนมื้อรายสัปดาห์ โดยหักของที่มีในตู้เย็นออกและรวมรายการซ้ำให้อัตโนมัติ
- **โครงสร้าง Auto-Layout:**
  - `StatusBar` + `Header` (*"รายการจ่ายตลาด"* + ปุ่มเพิ่มรายการเอง)
  - `SummaryBanner` — แบนเนอร์สรุป: `"11 รายการ · ประมาณ ฿385 · รวมของซ้ำให้อัตโนมัติ"`
  - `GroupedChecklist` — แบ่งหมวดหมู่ตามการเดินซื้อของจริง:
    1. **ตลาดสด / เนื้อสัตว์** (หมูสับ 400g · ฿75, กุ้งสด 250g · ฿95)
    2. **ผักสมุนไพร** (ใบกะเพรา 2 กำ · ฿20, พริกขี้หนู · ฿15, มะนาว 3 ลูก · ฿15)
    3. **ของแห้ง / เครื่องปรุง** (ไข่ไก่ 10 ฟอง · ฿55, เส้นใหญ่ · ฿25)
  - `BottomNav` (`84px`) — แท็บ `จ่ายตลาด` Active

---

### 6.2 iPad Adaptive Artboards (iPad Pro 11" Landscape · `1194 × 834 px`)

ไฟล์ทั้งหมดอยู่ที่ `figma/screens/ipad/` ออกแบบตามหลัก **iPadOS Adaptive Split-View** เพื่อใช้พื้นที่แนวนอนให้เกิดประโยชน์สูงสุดโดยไม่ต้องสลับหน้าบ่อย

#### 1) `01-ipad-fridge-finder-split.svg` — Split-View Fridge Finder
- **Layout Breakdown (`1194px` total):**
  - `SidebarNav` (`220px`) — โลโก้แอป, 4 เมนูหลัก (`ค้นเมนูจากของที่มี`, `วางแผนมื้ออาหาร`, `รายการจ่ายตลาด`, `สูตรที่บันทึกไว้`), ปุ่มด่วน **"สุ่มเมนูคิดไม่ออก"**, และ Budget Pill (`฿920 / ฿1,200`)
  - `LeftPane` (`340px`) — แผงเลือกวัตถุดิบในตู้เย็นแบบแบ่งหมวด + ฟิลเตอร์อุปกรณ์ครัวและความเผ็ด (ปรับแล้วผลลัพธ์ด้านขวาอัปเดตทันทีแบบ Live)
  - `MainCanvas` (`634px`) — ตารางผลลัพธ์สูตรอาหารไทยแบบ 2 คอลัมน์ พร้อมแถบ Sort, ปุ่ม `"สุ่มเมนู"`, Badge `% ตรงวัตถุดิบ`, เวลา, ราคา และ `"+ แผนมื้อ"`

#### 2) `02-ipad-recipe-cook-mode.svg` — Kitchen Counter Cook Mode
- **วัตถุประสงค์:** โหมดพิเศษสำหรับวาง iPad บนเคาน์เตอร์ครัวขณะทำอาหาร อ่านง่ายจากระยะไกลและกดได้แม้มีมือเปียก
- **Layout Breakdown (`1194px` total):**
  - `SidebarCollapsed` (`76px`) — ยุบ Sidebar เหลือเฉพาะไอคอนเพื่อขยายพื้นที่การอ่านขั้นตอน
  - `LeftPane` (`380px`) — เช็กลิสต์วัตถุดิบพร้อม Checkbox ขนาดใหญ่ (`56px` touch row), Serving Stepper, และ **Live Cooking Timer** (`03:00` พร้อมปุ่มเริ่ม/หยุด/รีเซ็ต)
  - `MainCanvas` (`738px`) — พื้นที่แสดงขั้นตอนทำอาหารขนาดใหญ่ (`24px` Thai font, `line-height: 1.65`), ไฮไลต์ขั้นตอนปัจจุบัน, ทิปส์คุมไฟ/ระดับความเผ็ด, และปุ่ม `ก่อนหน้า` / `ขั้นตอนถัดไป` ขนาดใหญ่พิเศษด้านล่าง

#### 3) `03-ipad-weekly-planner-grid.svg` — Full 7-Day Weekly Meal Planner Grid
- **Layout Breakdown (`1194px` total):**
  - `SidebarNav` (`220px`) — แท็บ `วางแผนมื้ออาหาร` Active
  - `MainCanvas` (`974px`):
    - `TopSummaryBar` — แถบสรุปงบประมาณ (`฿920 / ฿1,200`) · `ใช้วัตถุดิบร่วมกัน 84%` · `ลดของเหลือ` + ปุ่ม `"จัดแผนอัตโนมัติ"`
    - `WeeklyGrid` — ตารางเต็ม 7 คอลัมน์ (`จ.` – `อา.`) × 3 แถว (`เช้า` / `กลางวัน` / `เย็น`) มองเห็นภาพรวมทั้งสัปดาห์ในหน้าเดียว พร้อมไฮไลต์วัตถุดิบร่วมและปุ่ม `"สลับ"` ในแต่ละช่อง

#### 4) `04-ipad-grocery-pantry.svg` — Two-Column Smart Grocery List & Fridge Pantry
- **Layout Breakdown (`1194px` total):**
  - `SidebarNav` (`220px`) — แท็บ `รายการจ่ายตลาด` Active
  - `LeftPane` (~`440px`) — **"ของในตู้เย็นที่มีอยู่"** แสดงคลังวัตถุดิบปัจจุบันพร้อมแถบแจ้งเตือนใกล้หมดอายุสี Chili Red `#D64545` (เช่น *ใบกะเพรา — เหลือ 2 วัน*, *เต้าหู้ไข่ — เหลือ 3 วัน*) และปุ่ม `"หาเมนูที่ใช้ของใกล้หมด"`
  - `RightPane` (~`534px`) — **"รายการที่ต้องซื้อเพิ่ม"** รวมของซ้ำอัตโนมัติ แยกหมวดตลาดสด/ผักสมุนไพร/ซูเปอร์ฯ พร้อม Checkbox และสรุปยอดรวมเป็นบาท (฿)

---

## 7. วิธีนำเข้า Figma อย่างละเอียด (Figma Import Guide)

คุณสามารถนำไฟล์ทั้งหมดในโฟลเดอร์ `figma/` เข้าสู่ Figma ได้ 3 วิธีควบคู่กัน เพื่อได้ทั้ง Artboards, Variables/Tokens และ Editable UI Layers:

### วิธีที่ 1: นำเข้า SVG Artboards (Drag & Drop) — *แนะนำเป็นขั้นตอนแรก*
1. เปิดโปรเจกต์ใหม่ใน **Figma** แล้วสร้าง 2 Pages:
   - `📱 Mobile (iPhone 16)`
   - `💻 iPad Pro 11" Landscape`
2. ลากไฟล์ SVG ทั้ง 6 ไฟล์จาก `figma/screens/mobile/` วางลงในหน้า Mobile และลากทั้ง 4 ไฟล์จาก `figma/screens/ipad/` วางลงในหน้า iPad:
   - Mobile: `01-home-fridge-finder.svg` ถึง `06-smart-grocery-list.svg` (`393 × 852`)
   - iPad: `01-ipad-fridge-finder-split.svg` ถึง `04-ipad-grocery-pantry.svg` (`1194 × 834`)
3. เลือกแต่ละ Artboard แล้วกด `Cmd/Ctrl + Opt/Alt + G` (Frame Selection) และตั้งชื่อ Frame ตามชื่อไฟล์
4. **โครงสร้าง Layer พร้อมใช้งาน:** ทุก SVG ถูกจัดกลุ่มด้วย `<g id="...">` (เช่น `StatusBar`, `Header`, `SidebarNav`, `RecipeCards`, `BottomNav`) ทำให้สามารถคลิกแก้ไขข้อความ สี หรือแปลงเฉพาะกลุ่มเป็น **Auto-Layout (`Shift + A`)** และ **Component (`Cmd/Ctrl + Opt/Alt + K`)** ได้ทันที
5. เชื่อม Prototype Links ในแท็บ **Prototype** ของ Figma ตาม Flow ในหัวข้อที่ 4

### วิธีที่ 2: นำเข้า Design Tokens (`figma/design-tokens.json`) ด้วย Tokens Studio
1. ใน Figma ไปที่ **Plugins → ค้นหาและเปิด `Tokens Studio for Figma`**
2. คลิกเมนู **Tools → Load from file/folder or preset** (หรือเลือก Import JSON)
3. เลือกไฟล์ [`figma/design-tokens.json`](./design-tokens.json)
4. ตรวจสอบชุด Token `global` (Colors, Typography, Spacing, BorderRadius, Shadows, Breakpoints)
5. กด **Styles & Variables → Export styles & variables to Figma** เพื่อให้สีทั้งหมด (`#FAF8F4`, `#2E7D52`, `#E87A24`, `#D64545` ฯลฯ) และค่า Spacing/Radius ถูกสร้างเป็น **Figma Variables** และ **Text Styles** ใช้งานได้ทั่วทั้งไฟล์

### วิธีที่ 3: นำเข้า Interactive HTML Prototype ด้วย `html.to.design`
1. เปิดไฟล์ [`figma/prototype-preview.html`](./prototype-preview.html) ในเบราว์เซอร์ (หรือรัน Local server เช่น `npx serve figma`)
2. ใน Figma เปิดปลั๊กอิน **`html.to.design`**
3. เลือกโหมด Import จากไฟล์ HTML (หรือใช้ Chrome Extension ของ `html.to.design` จับหน้าจอที่กำลังเปิด `prototype-preview.html`)
4. เลือก Viewport `393px` สำหรับ Mobile หรือ `1194px` สำหรับ iPad เพื่อดึง DOM เป็น Editable Figma Layers พร้อม Auto-Layout อัตโนมัติ

### Checklist การตั้งค่าฟอนต์ใน Figma
- ติดตั้งฟอนต์ **IBM Plex Sans Thai** และ **Plus Jakarta Sans** (มีให้ใช้งานฟรีบน Google Fonts และรองรับใน Figma โดยอัตโนมัติ)
- หากเปิด SVG แล้วฟอนต์แสดงเป็น fallback ให้กด `Cmd/Ctrl + A` ในหน้า Page → ใช้แถบขวา **Selection Fonts** เปลี่ยนฟอนต์เป็น `IBM Plex Sans Thai` เพื่อให้สระและวรรณยุกต์ภาษาไทยแสดงผลคมชัดสมบูรณ์

---

## 8. Real Thai Food Photography Assets (`figma/assets/images/`)

ทุกเมนูอาหารไทยใน **Recipe-Thai-Finder-by-ingredient** (ทั้ง SVG Artboards และ Interactive Prototype) ใช้ภาพถ่ายอาหารไทยของจริงจาก **Wikimedia Commons** (Creative Commons) โดยดาวน์โหลดและปรับขนาดให้เหมาะกับการฝังใน SVG และเว็บ (กว้าง `600px`, JPEG `quality=82`) เก็บไว้ที่ `figma/assets/images/` พร้อมดัชนีอ้างอิงใน [`figma/assets/images/manifest.json`](./assets/images/manifest.json)

| ID | ชื่อเมนูไทย | English Name | Local File (`600px` JPEG) | Verified Source |
| :--- | :--- | :--- | :--- | :--- |
| `kaprao` | กะเพราหมูสับไข่ดาว | Pad Kra Pao Moo Sap Kai Dao | [`kaprao.jpg`](./assets/images/kaprao.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kraphao_mu_khai_dao.jpg) |
| `tomyum` | ต้มยำกุ้งน้ำข้น | Tom Yum Goong | [`tomyum.jpg`](./assets/images/tomyum.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tom_yam_kung_maphrao_on_nam_khon.jpg) |
| `kaijiao` | ไข่เจียวหมูสับ | Thai Omelette Kai Jeow | [`kaijiao.jpg`](./assets/images/kaijiao.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Khao_khai_chiao_songkhrueng.jpg) |
| `greencurry` | แกงเขียวหวานไก่ | Thai Green Curry Gaeng Keow Wan | [`greencurry.jpg`](./assets/images/greencurry.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Thai_green_chicken_curry_and_roti.jpg) |
| `padseeew` | ผัดซีอิ๊วหมู | Pad See Ew | [`padseeew.jpg`](./assets/images/padseeew.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pad_See_Ew.jpg) |
| `friedrice` | ข้าวผัดไข่ | Thai Fried Rice Khao Pad | [`friedrice.jpg`](./assets/images/friedrice.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Khao_phat_mu.jpg) |
| `tomjued` | ต้มจืดเต้าหู้หมูสับ | Thai Clear Soup Tom Jued | [`tomjued.jpg`](./assets/images/tomjued.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tom_chuet_taohu.jpg) |
| `padthai` | ผัดไทยกุ้งสด | Pad Thai Goong | [`padthai.jpg`](./assets/images/padthai.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Phat_Thai_kung_Chang_Khien_street_stall.jpg) |
| `somtum` | ส้มตำไทย | Som Tum Thai Papaya Salad | [`somtum.jpg`](./assets/images/somtum.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Som_tam_thai.JPG) |
| `massaman` | มัสมั่นไก่ | Massaman Curry | [`massaman.jpg`](./assets/images/massaman.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kaeng_matsaman_kai.JPG) |
| `yumwoonsen` | ยำวุ้นเส้นหมูสับ | Yum Woon Sen | [`yumwoonsen.jpg`](./assets/images/yumwoonsen.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Yam_wunsen.jpg) |
| `larb` | ลาบหมู | Larb Moo | [`larb.jpg`](./assets/images/larb.jpg) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lap_mu.JPG) |

> **หมายเหตุการใช้งานใน Figma & HTML:**
> - **SVG Artboards:** สามารถฝังภาพเป็น Base64 Data URI จาก `figma/assets/images/<id>.jpg` เพื่อให้เปิดใน Figma แบบ Offline ได้ทันทีโดยไม่แตกเป็น Broken Image
> - **HTML Prototype:** อ้างอิงไฟล์ภาพ `./assets/images/<id>.jpg` (พร้อม fallback เป็น Direct HTTPS URL จาก `manifest.json` หากจำเป็น)

