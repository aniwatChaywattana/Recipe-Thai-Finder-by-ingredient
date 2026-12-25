(() => {
  'use strict';

  const STORAGE_KEYS = {
    PROFILE: 'rtf_mobile_lite_profile_v1',
    SAVED: 'rtf_mobile_lite_saved_v1',
    HISTORY: 'rtf_mobile_lite_history_v1',
  };

  const CATEGORY_ORDER = ['meat', 'veg', 'egg_tofu', 'pantry'];

  const CATEGORY_LABELS = {
    meat: 'เนื้อสัตว์',
    veg: 'ผักและสมุนไพร',
    egg_tofu: 'ไข่ / เต้าหู้ / ข้าวและเส้น',
    pantry: 'เครื่องปรุง',
  };

  const OFFLINE_AUTH_NOTICE =
    'โหมดทดลองเล่น (ไม่ได้เชื่อมต่อ MySQL) · บันทึกข้อมูลไว้ในเครื่องนี้ให้แล้ว ระบบบัญชีสมาชิกจะซิงก์อัตโนมัติเมื่อเปิดบนเซิร์ฟเวอร์ PHP + MySQL';

  const SPICE_LABELS = {
    none: 'ไม่เผ็ด',
    mild: 'เผ็ดน้อย',
    medium: 'เผ็ดกลาง',
    hot: 'เผ็ดมาก',
    all: 'ทุกระดับความเผ็ด',
  };

  const APPLIANCE_LABELS = {
    pan: 'กระทะ',
    pot: 'หม้อต้ม',
    airfryer: 'หม้อทอดไร้น้ำมัน',
    microwave: 'ไมโครเวฟ',
    mortar: 'ครก',
    all: 'ทุกอุปกรณ์',
  };

  const APPLIANCE_SHORT_LABELS = {
    pan: 'กระทะ',
    pot: 'หม้อต้ม',
    airfryer: 'หม้อทอด',
    microwave: 'ไมโครเวฟ',
    mortar: 'ครก',
  };

  const TIME_LABELS = {
    '15': '≤ 15 นาที',
    '30': '≤ 30 นาที',
    all: 'ไม่จำกัด',
  };

  const ALLERGY_EXCLUDED_SLUGS = {
    'ไม่ทานเนื้อวัว': ['beef'],
    beef: ['beef'],
    'แพ้กุ้ง / อาหารทะเล': ['shrimp', 'fish', 'squid', 'canned_fish', 'crab_stick'],
    'แพ้กุ้ง/อาหารทะเล': ['shrimp', 'fish', 'squid', 'canned_fish', 'crab_stick'],
    'แพ้อาหารทะเล': ['shrimp', 'fish', 'squid', 'canned_fish', 'crab_stick'],
    seafood: ['shrimp', 'fish', 'squid', 'canned_fish', 'crab_stick'],
    'แพ้ถั่วลิสง': ['peanut'],
    peanut: ['peanut'],
    'ไม่ทานนม / เนย': ['butter', 'milk'],
    'ไม่ทานนม/เนย': ['butter', 'milk'],
    dairy: ['butter', 'milk'],
    'ไม่ทานหมู': ['minced_pork', 'pork_belly', 'pork_sausage', 'bacon', 'naem'],
    pork: ['minced_pork', 'pork_belly', 'pork_sausage', 'bacon', 'naem'],
  };

  // Fallback catalog of all 48 Figma Mobile Lite 3D icons in exact category order (meat 12 / veg 19 / egg_tofu 5 / pantry 12)
  const FALLBACK_ICONS_READY = [
    // meat (12)
    { id: 1, slug: 'minced_pork', thai_name: 'หมูสับ / เนื้อหมู', category_slug: 'meat', icon_path: 'assets/icons-3d/minced_pork.png', is_pantry_staple: 0 },
    { id: 2, slug: 'pork_belly', thai_name: 'หมูสามชั้น / หมูกรอบ', category_slug: 'meat', icon_path: 'assets/icons-3d/pork_belly.png', is_pantry_staple: 0 },
    { id: 3, slug: 'chicken', thai_name: 'เนื้อไก่', category_slug: 'meat', icon_path: 'assets/icons-3d/chicken.png', is_pantry_staple: 0 },
    { id: 4, slug: 'beef', thai_name: 'เนื้อวัว', category_slug: 'meat', icon_path: 'assets/icons-3d/beef.png', is_pantry_staple: 0 },
    { id: 5, slug: 'shrimp', thai_name: 'กุ้งสด', category_slug: 'meat', icon_path: 'assets/icons-3d/shrimp.png', is_pantry_staple: 0 },
    { id: 6, slug: 'fish', thai_name: 'เนื้อปลา / ปลาทู', category_slug: 'meat', icon_path: 'assets/icons-3d/fish.png', is_pantry_staple: 0 },
    { id: 7, slug: 'squid', thai_name: 'ปลาหมึก', category_slug: 'meat', icon_path: 'assets/icons-3d/squid.png', is_pantry_staple: 0 },
    { id: 8, slug: 'canned_fish', thai_name: 'ปลากระป๋อง', category_slug: 'meat', icon_path: 'assets/icons-3d/canned_fish.png', is_pantry_staple: 0 },
    { id: 9, slug: 'pork_sausage', thai_name: 'หมูยอ / กุนเชียง / ไส้กรอก', category_slug: 'meat', icon_path: 'assets/icons-3d/pork_sausage.png', is_pantry_staple: 0 },
    { id: 43, slug: 'bacon', thai_name: 'เบคอน', category_slug: 'meat', icon_path: 'assets/icons-3d/bacon.png', is_pantry_staple: 0 },
    { id: 44, slug: 'naem', thai_name: 'แหนม', category_slug: 'meat', icon_path: 'assets/icons-3d/naem.png', is_pantry_staple: 0 },
    { id: 45, slug: 'crab_stick', thai_name: 'ปูอัด', category_slug: 'meat', icon_path: 'assets/icons-3d/crab_stick.png', is_pantry_staple: 0 },
    // veg (19)
    { id: 10, slug: 'basil', thai_name: 'ใบกะเพรา / โหระพา', category_slug: 'veg', icon_path: 'assets/icons-3d/basil.png', is_pantry_staple: 0 },
    { id: 11, slug: 'garlic', thai_name: 'กระเทียม', category_slug: 'veg', icon_path: 'assets/icons-3d/garlic.png', is_pantry_staple: 0 },
    { id: 12, slug: 'chili', thai_name: 'พริกขี้หนู / พริกชี้ฟ้า', category_slug: 'veg', icon_path: 'assets/icons-3d/chili.png', is_pantry_staple: 0 },
    { id: 13, slug: 'kale', thai_name: 'คะน้า', category_slug: 'veg', icon_path: 'assets/icons-3d/kale.png', is_pantry_staple: 0 },
    { id: 14, slug: 'lime', thai_name: 'มะนาว', category_slug: 'veg', icon_path: 'assets/icons-3d/lime.png', is_pantry_staple: 0 },
    { id: 15, slug: 'shallot', thai_name: 'หอมแดง', category_slug: 'veg', icon_path: 'assets/icons-3d/shallot.png', is_pantry_staple: 0 },
    { id: 16, slug: 'tomato', thai_name: 'มะเขือเทศ', category_slug: 'veg', icon_path: 'assets/icons-3d/tomato.png', is_pantry_staple: 0 },
    { id: 17, slug: 'mushroom', thai_name: 'เห็ดฟาง', category_slug: 'veg', icon_path: 'assets/icons-3d/mushroom.png', is_pantry_staple: 0 },
    { id: 18, slug: 'onion', thai_name: 'หอมหัวใหญ่', category_slug: 'veg', icon_path: 'assets/icons-3d/onion.png', is_pantry_staple: 0 },
    { id: 19, slug: 'spring_onion', thai_name: 'ต้นหอม / ผักชี', category_slug: 'veg', icon_path: 'assets/icons-3d/spring_onion.png', is_pantry_staple: 0 },
    { id: 20, slug: 'long_bean', thai_name: 'ถั่วฝักยาว', category_slug: 'veg', icon_path: 'assets/icons-3d/long_bean.png', is_pantry_staple: 0 },
    { id: 21, slug: 'carrot', thai_name: 'แครอท', category_slug: 'veg', icon_path: 'assets/icons-3d/carrot.png', is_pantry_staple: 0 },
    { id: 22, slug: 'cabbage', thai_name: 'กะหล่ำปลี / ผักกาดดอง', category_slug: 'veg', icon_path: 'assets/icons-3d/cabbage.png', is_pantry_staple: 0 },
    { id: 23, slug: 'cucumber', thai_name: 'แตงกวา', category_slug: 'veg', icon_path: 'assets/icons-3d/cucumber.png', is_pantry_staple: 0 },
    { id: 24, slug: 'ginger', thai_name: 'ขิงอ่อน', category_slug: 'veg', icon_path: 'assets/icons-3d/ginger.png', is_pantry_staple: 0 },
    { id: 25, slug: 'baby_corn', thai_name: 'ข้าวโพดอ่อน', category_slug: 'veg', icon_path: 'assets/icons-3d/baby_corn.png', is_pantry_staple: 0 },
    { id: 26, slug: 'papaya', thai_name: 'มะละกอดิบ', category_slug: 'veg', icon_path: 'assets/icons-3d/papaya.png', is_pantry_staple: 0 },
    { id: 27, slug: 'kaffir_lime', thai_name: 'ใบมะกรูด', category_slug: 'veg', icon_path: 'assets/icons-3d/kaffir_lime.png', is_pantry_staple: 0 },
    { id: 46, slug: 'ivy_gourd', thai_name: 'ใบตำลึง', category_slug: 'veg', icon_path: 'assets/icons-3d/ivy_gourd.png', is_pantry_staple: 0 },
    // egg_tofu (5)
    { id: 28, slug: 'egg', thai_name: 'ไข่ไก่ / ไข่เป็ด / ไข่เค็ม', category_slug: 'egg_tofu', icon_path: 'assets/icons-3d/egg.png', is_pantry_staple: 0 },
    { id: 29, slug: 'tofu', thai_name: 'เต้าหู้', category_slug: 'egg_tofu', icon_path: 'assets/icons-3d/tofu.png', is_pantry_staple: 0 },
    { id: 30, slug: 'noodles', thai_name: 'เส้นใหญ่ / วุ้นเส้น / เส้นเล็ก', category_slug: 'egg_tofu', icon_path: 'assets/icons-3d/noodles.png', is_pantry_staple: 0 },
    { id: 31, slug: 'cooked_rice', thai_name: 'ข้าวสวย', category_slug: 'egg_tofu', icon_path: 'assets/icons-3d/cooked_rice.png', is_pantry_staple: 0 },
    { id: 32, slug: 'instant_noodles', thai_name: 'บะหมี่กึ่งสำเร็จรูป / มาม่า', category_slug: 'egg_tofu', icon_path: 'assets/icons-3d/instant_noodles.png', is_pantry_staple: 0 },
    // pantry (12)
    { id: 33, slug: 'fish_sauce', thai_name: 'น้ำปลา', category_slug: 'pantry', icon_path: 'assets/icons-3d/fish_sauce.png', is_pantry_staple: 1 },
    { id: 34, slug: 'curry_paste', thai_name: 'พริกแกง', category_slug: 'pantry', icon_path: 'assets/icons-3d/curry_paste.png', is_pantry_staple: 0 },
    { id: 35, slug: 'coconut_milk', thai_name: 'กะทิ', category_slug: 'pantry', icon_path: 'assets/icons-3d/coconut_milk.png', is_pantry_staple: 0 },
    { id: 36, slug: 'oyster_sauce', thai_name: 'น้ำมันหอย / ซีอิ๊ว', category_slug: 'pantry', icon_path: 'assets/icons-3d/oyster_sauce.png', is_pantry_staple: 1 },
    { id: 37, slug: 'oil', thai_name: 'น้ำมันพืช', category_slug: 'pantry', icon_path: 'assets/icons-3d/oil.png', is_pantry_staple: 1 },
    { id: 38, slug: 'palm_sugar', thai_name: 'น้ำตาลปี๊บ / น้ำตาล', category_slug: 'pantry', icon_path: 'assets/icons-3d/palm_sugar.png', is_pantry_staple: 1 },
    { id: 39, slug: 'lemongrass', thai_name: 'ข่า / ตะไคร้', category_slug: 'pantry', icon_path: 'assets/icons-3d/lemongrass.png', is_pantry_staple: 0 },
    { id: 40, slug: 'chili_paste', thai_name: 'น้ำพริกเผา / กะปิ', category_slug: 'pantry', icon_path: 'assets/icons-3d/chili_paste.png', is_pantry_staple: 0 },
    { id: 41, slug: 'tamarind', thai_name: 'น้ำมะขามเปียก', category_slug: 'pantry', icon_path: 'assets/icons-3d/tamarind.png', is_pantry_staple: 1 },
    { id: 42, slug: 'peanut', thai_name: 'ถั่วลิสงคั่ว / ข้าวคั่ว', category_slug: 'pantry', icon_path: 'assets/icons-3d/peanut.png', is_pantry_staple: 0 },
    { id: 47, slug: 'butter', thai_name: 'เนยสด', category_slug: 'pantry', icon_path: 'assets/icons-3d/butter.png', is_pantry_staple: 0 },
    { id: 48, slug: 'milk', thai_name: 'นมสด', category_slug: 'pantry', icon_path: 'assets/icons-3d/milk.png', is_pantry_staple: 0 },
  ];

  const DEFAULT_PREVIEW_SLUGS = ['minced_pork', 'basil', 'egg', 'chili'];

  const DEFAULT_PROFILE = {
    id: 1,
    display_name: 'usertester',
    default_spice: 'medium',
    allergies: ['ไม่ทานเนื้อวัว'],
    appliances: ['pan', 'airfryer'],
  };

  const state = {
    activeView: 'home',
    previousView: 'home',
    profileSubTab: 'saved',
    dbConnected: false,
    staticMode: false,
    staticDataset: null,
    staticDatasetPromise: null,
    ingredientsSource: 'icons', // 'db' | 'static' | 'icons'
    catalog: [],
    catalogByKey: new Map(),
    selectedKeys: new Set(),
    appliances: new Set(),
    strictPantry: false,
    spice: 'all',
    maxTime: 'all',
    sort: 'match',
    query: '',
    exactMatches: [],
    nearMatches: [],
    currentDetail: null,
    currentServings: 2,
    detailCookedJustNow: false,
    lastRandomRecipeId: null,
    authenticated: false,
    authUser: null,
    authMode: 'login',
    authFeedback: '',
    profile: { ...DEFAULT_PROFILE },
    savedRecipes: [],
    cookingHistory: [],
    savedRecipeIds: new Set(),
    recipesRequestSeq: 0,
    searchDebounceTimer: null,
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------------------------------------------------------------------------
  // Utilities
  // ---------------------------------------------------------------------------

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeIconPath(rawPath, slug) {
    const cleanSlug = String(slug || 'minced_pork').trim();
    if (!rawPath || typeof rawPath !== 'string') {
      return `./assets/icons-3d/${cleanSlug}.png`;
    }
    const trimmed = rawPath.trim();
    if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('./') || trimmed.startsWith('/') || trimmed.startsWith('data:')) {
      return trimmed;
    }
    return `./${trimmed.replace(/^\.?\//, '')}`;
  }

  const FALLBACK_RECIPE_IMG = './assets/branding/logo-app-thaifinder-192.png?v=3';
  const RECIPE_IMG_ONERROR = `this.onerror=null;this.src='${FALLBACK_RECIPE_IMG}';this.classList.add('img-fallback');`;

  function normalizeRecipeImage(url) {
    if (!url || typeof url !== 'string' || !url.trim()) {
      return FALLBACK_RECIPE_IMG;
    }
    return url.trim();
  }

  function renderRecipeImageTag(url, alt, loading = 'lazy') {
    const src = normalizeRecipeImage(url);
    const classAttr = src === FALLBACK_RECIPE_IMG ? ' class="img-fallback"' : '';
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${classAttr} loading="${loading}" decoding="async" onerror="${RECIPE_IMG_ONERROR}" />`;
  }

  let toastTimer = null;

  function showToast(message, duration = 2400) {
    const text = String(message || '').trim();
    if (!text) return;

    let toast = $('#app-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'app-toast';
      toast.className = 'app-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.setAttribute('aria-atomic', 'true');
      document.body.appendChild(toast);
    }

    toast.textContent = text;
    toast.classList.remove('is-visible');
    void toast.offsetWidth;
    toast.classList.add('is-visible');

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
      toastTimer = null;
    }, duration);
  }

  async function copyTextToClipboard(text) {
    const value = String(text ?? '');
    if (!value) return false;

    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(value);
        return true;
      } catch {
        // Fallback to textarea + execCommand('copy')
      }
    }

    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    try {
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, value.length);
      return Boolean(document.execCommand('copy'));
    } catch {
      return false;
    } finally {
      if (textarea.parentNode) {
        textarea.parentNode.removeChild(textarea);
      }
    }
  }

  function buildIngredientsCopyText(recipe) {
    const title = String(recipe?.title_th || recipe?.title_en || 'สูตรอาหารไทย').trim();
    const baseServings = Math.max(1, Number(recipe?.servings) || 2);
    const targetServings = Math.max(1, Number(state.currentServings) || baseServings);
    const ingredients = Array.isArray(recipe?.ingredients) ? recipe.ingredients : [];

    const lines = ingredients.map((ing) => {
      const name = String(ing?.name_th || ing?.name_en || ing?.slug || '').trim();
      const amount = scaleAmountText(ing?.amount_text || '', baseServings, targetServings);
      return amount && amount !== '-' ? `- ${name} (${amount})` : `- ${name}`;
    });

    if (lines.length === 0) {
      return `สูตร: ${title}\nวัตถุดิบ:\n- ยังไม่มีรายการวัตถุดิบ`;
    }
    return `สูตร: ${title}\nวัตถุดิบ:\n${lines.join('\n')}`;
  }

  async function handleCopyRecipeIngredients(recipe) {
    if (!recipe) return;
    const text = buildIngredientsCopyText(recipe);
    const ok = await copyTextToClipboard(text);
    if (ok) {
      showToast('คัดลอกรายการวัตถุดิบแล้ว');
    } else {
      showToast('ไม่สามารถคัดลอกวัตถุดิบได้ในเบราว์เซอร์นี้');
    }
  }

  async function handleShareRecipe(recipe) {
    if (!recipe) return;
    const title = String(recipe.title_th || recipe.title_en || 'ThaiFinder').trim();
    const description = String(
      recipe.description_th || recipe.title_en || 'สูตรอาหารไทยทำง่ายจากวัตถุดิบในตู้เย็น'
    ).trim();
    const url = typeof window !== 'undefined' && window.location ? window.location.href : '';
    const summary = `${title} — ${description}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text: summary, url });
        showToast('แชร์เมนูเรียบร้อยแล้ว');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return;
        }
        // Fallback to copying share summary when Web Share fails
      }
    }

    const fallbackText = url ? `${summary}\n${url}` : summary;
    const ok = await copyTextToClipboard(fallbackText);
    if (ok) {
      showToast('คัดลอกสรุปเมนูสำหรับแชร์แล้ว');
    } else {
      showToast('ไม่สามารถแชร์หรือคัดลอกข้อความได้ในเบราว์เซอร์นี้');
    }
  }

  async function parseSafeJsonResponse(res) {
    if (!res) {
      return { ok: false, static_mode: true };
    }
    const contentType = String(res.headers.get('content-type') || '').toLowerCase();
    const isJsonContent = contentType.includes('application/json') || contentType.includes('+json');
    if (!isJsonContent) {
      return { ok: false, static_mode: true };
    }
    try {
      const text = await res.text();
      if (!text || !text.trim()) {
        return { ok: false, static_mode: true };
      }
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, static_mode: true };
      }
      return parsed;
    } catch {
      return { ok: false, static_mode: true };
    }
  }

  async function apiGet(url) {
    if (state.staticMode) {
      return { ok: false, static_mode: true };
    }
    try {
      const res = await fetch(url, {
        credentials: 'same-origin',
        headers: { Accept: 'application/json' },
      });
      const data = await parseSafeJsonResponse(res);
      if (data && data.static_mode) {
        state.staticMode = true;
      }
      return data;
    } catch {
      state.staticMode = true;
      return { ok: false, static_mode: true };
    }
  }

  async function apiPost(url, body) {
    if (state.staticMode) {
      return { ok: false, static_mode: true };
    }
    try {
      const res = await fetch(url, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(body),
      });
      const data = await parseSafeJsonResponse(res);
      if (data && data.static_mode) {
        state.staticMode = true;
      }
      return data;
    } catch {
      state.staticMode = true;
      return { ok: false, static_mode: true };
    }
  }

  async function loadStaticDataset() {
    if (state.staticDataset) {
      return state.staticDataset;
    }
    if (state.staticDatasetPromise) {
      return state.staticDatasetPromise;
    }

    state.staticDatasetPromise = (async () => {
      try {
        const res = await fetch('./assets/data/recipes.json', {
          headers: { Accept: 'application/json' },
        });
        if (res && res.ok) {
          const decoded = await res.json();
          if (decoded && typeof decoded === 'object') {
            state.staticDataset = {
              categories: Array.isArray(decoded.categories) ? decoded.categories : [],
              ingredients: Array.isArray(decoded.ingredients) ? decoded.ingredients : [],
              recipes: Array.isArray(decoded.recipes) ? decoded.recipes : [],
            };
            return state.staticDataset;
          }
        }
      } catch {
        // Ignore fetch error and fall back to empty dataset
      }
      state.staticDataset = { categories: [], ingredients: [], recipes: [] };
      return state.staticDataset;
    })();

    return state.staticDatasetPromise;
  }

  async function loadStaticIconsFromManifest() {
    let manifestMap = null;
    try {
      const res = await fetch('./assets/icons-3d/manifest.json', {
        headers: { Accept: 'application/json' },
      });
      if (res && res.ok) {
        const text = await res.text();
        const decoded = JSON.parse(text);
        if (decoded && typeof decoded === 'object') {
          manifestMap = (decoded.icons && typeof decoded.icons === 'object') ? decoded.icons : decoded;
        }
      }
    } catch {
      manifestMap = null;
    }

    return FALLBACK_ICONS_READY.map((item) => {
      const rawPath = manifestMap && typeof manifestMap[item.slug] === 'string'
        ? manifestMap[item.slug]
        : item.icon_path;
      return {
        id: item.id,
        slug: item.slug,
        thai_name: item.thai_name,
        category_slug: item.category_slug,
        icon_path: String(rawPath || `assets/icons-3d/${item.slug}.png`).replace(/^\.?\//, ''),
        is_pantry_staple: Number(item.is_pantry_staple || 0),
      };
    });
  }

  function readLocalProfile() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return {
        id: 1,
        display_name: typeof parsed.display_name === 'string'
          && parsed.display_name.trim()
          && parsed.display_name.trim() !== 'คุณอนิวัฒน์ · เชฟประจำบ้าน'
          && parsed.display_name.trim() !== 'เชฟประจำบ้าน'
          ? parsed.display_name.trim()
          : DEFAULT_PROFILE.display_name,
        default_spice: typeof parsed.default_spice === 'string'
          ? parsed.default_spice
          : DEFAULT_PROFILE.default_spice,
        allergies: Array.isArray(parsed.allergies) ? parsed.allergies.filter(Boolean) : [],
        appliances: Array.isArray(parsed.appliances) ? parsed.appliances.filter(Boolean) : [],
      };
    } catch {
      return null;
    }
  }

  function writeLocalProfile(profile) {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // Ignore quota / private mode storage errors
    }
  }

  function readLocalSavedIds() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.SAVED);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const unique = [];
      const seen = new Set();
      parsed.forEach((val) => {
        const id = Number(val);
        if (Number.isInteger(id) && id > 0 && !seen.has(id)) {
          seen.add(id);
          unique.push(id);
        }
      });
      return unique;
    } catch {
      return [];
    }
  }

  function writeLocalSavedIds(ids) {
    try {
      const clean = [];
      const seen = new Set();
      (Array.isArray(ids) ? ids : []).forEach((val) => {
        const id = Number(val);
        if (Number.isInteger(id) && id > 0 && !seen.has(id)) {
          seen.add(id);
          clean.push(id);
        }
      });
      window.localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(clean));
    } catch {
      // Ignore quota / private mode storage errors
    }
  }

  function readLocalHistoryEntries() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.HISTORY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map((entry) => {
          if (!entry || typeof entry !== 'object') return null;
          const recipeId = Number(entry.recipe_id ?? entry.id);
          if (!Number.isInteger(recipeId) || recipeId <= 0) return null;
          return {
            recipe_id: recipeId,
            cooked_at: typeof entry.cooked_at === 'string' && entry.cooked_at ? entry.cooked_at : new Date().toISOString(),
            note: entry.note ? String(entry.note) : null,
          };
        })
        .filter(Boolean)
        .slice(0, 50);
    } catch {
      return [];
    }
  }

  function writeLocalHistoryEntries(entries) {
    try {
      const clean = (Array.isArray(entries) ? entries : [])
        .map((entry) => {
          if (!entry || typeof entry !== 'object') return null;
          const recipeId = Number(entry.recipe_id ?? entry.id);
          if (!Number.isInteger(recipeId) || recipeId <= 0) return null;
          return {
            recipe_id: recipeId,
            cooked_at: typeof entry.cooked_at === 'string' && entry.cooked_at ? entry.cooked_at : new Date().toISOString(),
            note: entry.note ? String(entry.note) : null,
          };
        })
        .filter(Boolean)
        .slice(0, 50);
      window.localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(clean));
    } catch {
      // Ignore quota / private mode storage errors
    }
  }

  function hydrateLocalSavedAndHistory(dataset) {
    const recipes = Array.isArray(dataset && dataset.recipes) ? dataset.recipes : [];
    const recipeById = new Map();
    recipes.forEach((r) => {
      recipeById.set(Number(r.id), r);
    });

    const savedIds = readLocalSavedIds();
    const savedRecipes = savedIds
      .map((id) => recipeById.get(id))
      .filter(Boolean);

    const historyEntries = readLocalHistoryEntries();
    const cookingHistory = historyEntries
      .map((entry) => {
        const r = recipeById.get(entry.recipe_id);
        if (!r) return null;
        return {
          ...r,
          cooked_at: entry.cooked_at,
          note: entry.note,
        };
      })
      .filter(Boolean);

    return { savedRecipes, cookingHistory };
  }

  function sortRecipeMatches(list, sort) {
    return list.sort((a, b) => {
      if (sort === 'time') {
        return (
          (Number(a.prep_minutes) - Number(b.prep_minutes)) ||
          (Number(b.match_percent) - Number(a.match_percent)) ||
          (Number(a.missing_count) - Number(b.missing_count)) ||
          (Number(a.id) - Number(b.id))
        );
      }
      if (sort === 'calories') {
        return (
          (Number(a.calories) - Number(b.calories)) ||
          (Number(b.match_percent) - Number(a.match_percent)) ||
          (Number(a.missing_count) - Number(b.missing_count)) ||
          (Number(a.id) - Number(b.id))
        );
      }
      // Default: 'match'
      return (
        (Number(b.match_percent) - Number(a.match_percent)) ||
        (Number(a.missing_count) - Number(b.missing_count)) ||
        (Number(a.prep_minutes) - Number(b.prep_minutes)) ||
        (Number(a.id) - Number(b.id))
      );
    });
  }

  function getActiveAllergies() {
    if (!state.profile || !Array.isArray(state.profile.allergies)) return [];
    return state.profile.allergies
      .map((item) => String(item || '').trim())
      .filter(Boolean);
  }

  function normalizeAllergyKey(label) {
    return String(label || '').trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function getExcludedAllergenSlugs(allergies) {
    const excluded = new Set();
    if (!Array.isArray(allergies)) return excluded;
    allergies.forEach((raw) => {
      const key = normalizeAllergyKey(raw);
      if (!key) return;
      const mapped = ALLERGY_EXCLUDED_SLUGS[key];
      if (Array.isArray(mapped)) {
        mapped.forEach((slug) => excluded.add(String(slug).toLowerCase()));
      }
    });
    return excluded;
  }

  function recipeHasExcludedAllergen(recipe, excludedSlugs) {
    if (!excludedSlugs || excludedSlugs.size === 0) return false;
    const ings = Array.isArray(recipe && recipe.ingredients) ? recipe.ingredients : [];
    return ings.some((item) => {
      const slug = String((item && item.slug) || '').trim().toLowerCase();
      return slug !== '' && excludedSlugs.has(slug);
    });
  }

  function buildRecipeFilterParams(options = {}) {
    const params = new URLSearchParams();

    if (state.selectedKeys.size > 0) {
      params.set('ingredients', Array.from(state.selectedKeys).join(','));
    }
    if (state.spice && state.spice !== 'all') {
      params.set('spice', state.spice);
    }
    if (state.appliances && state.appliances.size > 0) {
      params.set('appliance', Array.from(state.appliances).join(','));
    }
    if (state.strictPantry) {
      params.set('strict_pantry', '1');
    }
    if (state.maxTime && state.maxTime !== 'all') {
      params.set('max_time', state.maxTime);
    }
    if (options.includeSort && state.sort) {
      params.set('sort', state.sort);
    }
    if (state.query.trim()) {
      params.set('q', state.query.trim());
    }
    const activeAllergies = getActiveAllergies();
    if (activeAllergies.length > 0) {
      params.set('allergies', activeAllergies.join(','));
    }
    if (options.excludeId !== undefined && options.excludeId !== null && Number(options.excludeId) > 0) {
      params.set('exclude_id', String(Number(options.excludeId)));
    }
    return params;
  }

  function pickRandomFromPool(pool, excludeId) {
    if (!Array.isArray(pool) || pool.length === 0) return null;
    const filtered =
      pool.length > 1 && excludeId !== null && excludeId !== undefined
        ? pool.filter((r) => Number(r.id) !== Number(excludeId))
        : pool;
    const candidates = filtered.length > 0 ? filtered : pool;
    return candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
  }

  function matchStaticRecipes(recipes) {
    const selectedIds = new Set();
    const selectedSlugs = new Set();

    state.selectedKeys.forEach((rawKey) => {
      const key = String(rawKey || '').trim();
      if (!key) return;
      if (/^\d+$/.test(key)) {
        selectedIds.add(Number(key));
      } else {
        selectedSlugs.add(key.toLowerCase());
      }
      const catalogItem = state.catalogByKey.get(key);
      if (catalogItem) {
        if (catalogItem.id !== null && catalogItem.id !== undefined) {
          selectedIds.add(Number(catalogItem.id));
        }
        if (catalogItem.slug) {
          selectedSlugs.add(String(catalogItem.slug).toLowerCase());
        }
      }
    });

    const hasSelectedIngredients = selectedIds.size > 0 || selectedSlugs.size > 0;
    const queryLower = state.query.trim().toLowerCase();
    const spiceFilter = String(state.spice || 'all').trim();
    const applianceFilterSet = state.appliances instanceof Set ? state.appliances : new Set();
    const strictPantry = Boolean(state.strictPantry);
    const maxTimeRaw = String(state.maxTime || 'all').trim();
    const maxTimeMinutes =
      maxTimeRaw !== '' && maxTimeRaw !== 'all' && /^\d+$/.test(maxTimeRaw) && Number(maxTimeRaw) > 0
        ? Number(maxTimeRaw)
        : null;
    const excludedAllergenSlugs = getExcludedAllergenSlugs(state.profile.allergies);

    const exactMatches = [];
    const nearMatches = [];

    (Array.isArray(recipes) ? recipes : []).forEach((recipe) => {
      if (recipeHasExcludedAllergen(recipe, excludedAllergenSlugs)) {
        return;
      }
      if (spiceFilter !== '' && spiceFilter !== 'all' && recipe.spice_level !== spiceFilter) {
        return;
      }
      if (applianceFilterSet.size > 0 && !applianceFilterSet.has(String(recipe.appliance || '').trim())) {
        return;
      }
      if (maxTimeMinutes !== null && Number(recipe.prep_minutes || 0) > maxTimeMinutes) {
        return;
      }

      const ings = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
      if (queryLower !== '') {
        const hay = `${recipe.title_th || ''} ${recipe.title_en || ''} ${recipe.description_th || ''}`.toLowerCase();
        const matchesRecipeText = hay.includes(queryLower);
        const matchesIngredient =
          !matchesRecipeText &&
          ings.some((item) => {
            const ingName = String((item && item.name_th) || '').toLowerCase();
            const ingSlug = String((item && item.slug) || '').toLowerCase();
            return ingName.includes(queryLower) || ingSlug.includes(queryLower);
          });
        if (!matchesRecipeText && !matchesIngredient) {
          return;
        }
      }

      // Default (strictPantry=false): pantry staples (is_pantry_staple = 1) and optional ingredients do not count as missing.
      // Strict mode (strictPantry=true): required pantry staples (is_optional = 0) count as required ingredients.
      let required = ings.filter((item) => {
        if (Number(item.is_optional || 0) !== 0) return false;
        if (!strictPantry && Number(item.is_pantry_staple || 0) === 1) return false;
        return true;
      });
      if (required.length === 0) {
        required = ings;
      }

      const totalReq = required.length;
      let matchedReq = 0;
      const missing = [];
      const substitutions = [];

      required.forEach((item) => {
        const itemId = Number(item.id);
        const itemSlug = String(item.slug || '').toLowerCase();
        const isMatched =
          (Number.isFinite(itemId) && selectedIds.has(itemId)) ||
          (itemSlug !== '' && selectedSlugs.has(itemSlug));

        if (isMatched) {
          matchedReq += 1;
        } else {
          missing.push({
            id: itemId,
            slug: item.slug || '',
            name_th: item.name_th,
            icon_path: item.icon_path,
            substitute_note: item.substitute_note || null,
          });
          if (item.substitute_note && String(item.substitute_note).trim()) {
            substitutions.push(`${item.name_th}: ${String(item.substitute_note).trim()}`);
          }
        }
      });

      if (!hasSelectedIngredients) {
        exactMatches.push({
          ...recipe,
          match_percent: 100,
          matched_count: totalReq,
          required_count: totalReq,
          missing_count: 0,
          missing_ingredients: [],
          substitutions: [],
        });
        return;
      }

      const matchPercent = totalReq > 0 ? Math.round((matchedReq / totalReq) * 100) : 100;
      const enriched = {
        ...recipe,
        match_percent: matchPercent,
        matched_count: matchedReq,
        required_count: totalReq,
        missing_count: missing.length,
        missing_ingredients: missing,
        substitutions,
      };

      if (enriched.missing_count === 0) {
        exactMatches.push(enriched);
      } else if (enriched.missing_count <= 2 && matchedReq > 0) {
        nearMatches.push(enriched);
      }
    });

    const sortMode = ['match', 'time', 'calories'].includes(state.sort) ? state.sort : 'match';
    sortRecipeMatches(exactMatches, sortMode);
    sortRecipeMatches(nearMatches, sortMode);

    return { exactMatches, nearMatches };
  }

  function scaleAmountText(amountText, baseServings, targetServings) {
    const text = String(amountText || '').trim();
    if (!text) return '-';
    const base = Math.max(1, Number(baseServings) || 2);
    const target = Math.max(1, Number(targetServings) || base);
    if (base === target) return text;
    const factor = target / base;

    // Scale fractions (e.g. 1/2) or decimals/integers (e.g. 200, 1.5)
    return text.replace(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)/g, (match, num, den, plain) => {
      let val = 0;
      if (num !== undefined && den !== undefined && Number(den) !== 0) {
        val = Number(num) / Number(den);
      } else if (plain !== undefined) {
        val = Number(plain);
      } else {
        return match;
      }
      const scaled = val * factor;
      if (!Number.isFinite(scaled)) return match;
      const rounded = Math.round(scaled * 10) / 10;
      return Number.isInteger(rounded) ? String(rounded) : String(rounded).replace(/\.0$/, '');
    });
  }

  function formatSpiceBadgeClass(level) {
    const allowed = ['none', 'mild', 'medium', 'hot'];
    return allowed.includes(level) ? level : 'medium';
  }

  function formatCookedDate(dateStr) {
    if (!dateStr) return 'เพิ่งทำเมื่อสักครู่';
    try {
      const normalized = String(dateStr).replace(' ', 'T');
      const d = new Date(normalized);
      if (Number.isNaN(d.getTime())) return String(dateStr);
      return d.toLocaleDateString('th-TH', {
        day: 'numeric',
        month: 'short',
        year: '2-digit',
      });
    } catch {
      return String(dateStr);
    }
  }

  function getBookmarkSvg(filled) {
    if (filled) {
      return `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4.5A2.5 2.5 0 0 1 8.5 2h7A2.5 2.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5Z"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4.5A2.5 2.5 0 0 1 8.5 2h7A2.5 2.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5Z"/></svg>`;
  }

  function getHeartSvg(filled) {
    if (filled) {
      return `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.4s-7-4.5-9.2-8.7C1.1 8.4 3 4.8 6.5 4.8c2 0 3.6 1.1 4.5 2.5.9-1.4 2.5-2.5 4.5-2.5 3.5 0 5.4 3.6 3.7 6.9-2.2 4.2-9.2 8.7-9.2 8.7Z"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.4s-7-4.5-9.2-8.7C1.1 8.4 3 4.8 6.5 4.8c2 0 3.6 1.1 4.5 2.5.9-1.4 2.5-2.5 4.5-2.5 3.5 0 5.4 3.6 3.7 6.9-2.2 4.2-9.2 8.7-9.2 8.7Z"/></svg>`;
  }

  // ---------------------------------------------------------------------------
  // Catalog Normalization (MySQL ingredients OR 48 Ready 3D Emojis)
  // ---------------------------------------------------------------------------

  function buildCatalog(rawIngredients, iconsReady, source = 'db') {
    const hasRaw = Array.isArray(rawIngredients) && rawIngredients.length > 0;
    state.ingredientsSource = hasRaw ? source : 'icons';

    const rawList = hasRaw
      ? rawIngredients
      : (Array.isArray(iconsReady) && iconsReady.length > 0 ? iconsReady : FALLBACK_ICONS_READY);

    state.catalog = rawList.map((item) => {
      const slug = String(item.slug || '').trim();
      const hasNumericId = item.id !== undefined && item.id !== null && Number.isFinite(Number(item.id));
      const id = hasNumericId ? Number(item.id) : null;
      const key = id !== null ? String(id) : slug;
      const nameTh = String(item.name_th || item.thai_name || slug);
      const categorySlug = String(item.category_slug || 'pantry');
      const iconPath = normalizeIconPath(item.icon_path, slug);
      const isPantryStaple = Number(item.is_pantry_staple || 0);

      return {
        key,
        id,
        slug,
        name_th: nameTh,
        category_slug: categorySlug,
        icon_path: iconPath,
        is_pantry_staple: isPantryStaple,
      };
    });

    state.catalogByKey = new Map();
    state.catalog.forEach((item) => {
      state.catalogByKey.set(item.key, item);
    });
  }

  function getSelectedItems() {
    const items = [];
    state.selectedKeys.forEach((key) => {
      const item = state.catalogByKey.get(key);
      if (item) items.push(item);
    });
    return items;
  }

  // ---------------------------------------------------------------------------
  // Navigation & Modal
  // ---------------------------------------------------------------------------

  function switchView(viewName) {
    const validViews = ['home', 'fridge', 'results', 'detail', 'profile'];
    if (!validViews.includes(viewName)) return;

    if (viewName === 'detail' && state.activeView !== 'detail') {
      state.previousView = state.activeView;
    }

    state.activeView = viewName;

    $$('.view').forEach((section) => {
      section.classList.toggle('active', section.id === `view-${viewName}`);
    });

    const shell = $('#app-shell');
    if (shell) {
      shell.classList.toggle('detail-open', viewName === 'detail');
    }

    const activeNav = viewName === 'results' ? 'home' : viewName;
    $$('.bottom-nav .nav-item').forEach((btn) => {
      const isMatch = btn.dataset.nav === activeNav;
      btn.classList.toggle('active', isMatch);
      if (isMatch) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (viewName === 'results') {
      renderResultsView();
    } else if (viewName === 'profile') {
      renderProfileView();
    } else if (viewName === 'fridge') {
      renderFridgeSelectedTray();
      renderFridgePreview();
    }

    try {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }
  }

  function switchProfileSubtab(subtab) {
    const valid = ['saved', 'history', 'settings'];
    if (!valid.includes(subtab)) return;
    state.profileSubTab = subtab;

    $$('#profile-subtabs .seg-tab').forEach((btn) => {
      const active = btn.dataset.subtab === subtab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    valid.forEach((name) => {
      const panel = $(`#profile-panel-${name}`);
      if (panel) panel.classList.toggle('active', name === subtab);
    });
  }

  function openModal(html) {
    const modal = $('#app-modal');
    const body = $('#app-modal-body');
    if (!modal || !body) return;
    body.innerHTML = html;
    modal.hidden = false;
  }

  function closeModal() {
    const modal = $('#app-modal');
    if (!modal) return;
    modal.hidden = true;
  }

  // ---------------------------------------------------------------------------
  // 3D Emoji Tiles & Fridge Picker Rendering (Views 1 & 2)
  // ---------------------------------------------------------------------------

  function createEmojiTile(item) {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isSelected = state.selectedKeys.has(item.key);
    btn.className = 'emoji-tile' + (isSelected ? ' selected' : '');
    btn.title = item.name_th;
    btn.setAttribute('aria-label', item.name_th);
    btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    btn.dataset.key = item.key;

    const img = document.createElement('img');
    img.src = item.icon_path;
    img.alt = item.name_th;
    img.loading = 'eager';
    img.decoding = 'async';
    btn.appendChild(img);

    btn.addEventListener('click', () => {
      toggleIngredientSelection(item.key);
    });

    return btn;
  }

  function toggleIngredientSelection(key) {
    if (state.selectedKeys.has(key)) {
      state.selectedKeys.delete(key);
    } else {
      state.selectedKeys.add(key);
    }
    syncEmojiTileStates();
    renderFridgeSelectedTray();
    renderFridgePreview();
    renderResultsActiveFilters();
    loadRecipes();
  }

  function syncEmojiTileStates() {
    $$('.emoji-tile[data-key]').forEach((tile) => {
      const isSelected = state.selectedKeys.has(tile.dataset.key);
      tile.classList.toggle('selected', isSelected);
      tile.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  function renderHomeQuickEmojis() {
    const container = $('#home-quick-emojis');
    if (!container) return;
    container.innerHTML = '';
    state.catalog.forEach((item) => {
      container.appendChild(createEmojiTile(item));
    });
  }

  function syncStrictPantryToggle() {
    const toggleBtn = $('#btn-strict-pantry');
    if (!toggleBtn) return;
    toggleBtn.classList.toggle('active', Boolean(state.strictPantry));
    toggleBtn.setAttribute('aria-pressed', state.strictPantry ? 'true' : 'false');
  }

  function renderFridgeCategories() {
    const container = $('#fridge-categories');
    if (!container) return;
    container.innerHTML = '';

    const grouped = new Map();
    CATEGORY_ORDER.forEach((slug) => grouped.set(slug, []));

    state.catalog.forEach((item) => {
      const cat = item.category_slug || 'pantry';
      if (!grouped.has(cat)) grouped.set(cat, []);
      grouped.get(cat).push(item);
    });

    grouped.forEach((items, catSlug) => {
      if (!items.length) return;

      const block = document.createElement('div');
      block.className = 'category-block';

      if (catSlug === 'pantry') {
        const header = document.createElement('div');
        header.className = 'category-header';

        const heading = document.createElement('h3');
        heading.className = 'category-title';
        heading.textContent = CATEGORY_LABELS[catSlug] || catSlug;
        header.appendChild(heading);

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.id = 'btn-strict-pantry';
        toggleBtn.className = 'strict-pantry-toggle' + (state.strictPantry ? ' active' : '');
        toggleBtn.setAttribute('aria-pressed', state.strictPantry ? 'true' : 'false');
        toggleBtn.title = 'ถ้าเปิดไว้ เครื่องปรุงพื้นฐานจะไม่ถูกติ๊กให้อัตโนมัติ';
        toggleBtn.innerHTML =
          '<span class="strict-pantry-dot" aria-hidden="true"></span><span>ไม่มีเครื่องปรุงเลย</span>';
        toggleBtn.addEventListener('click', () => {
          state.strictPantry = !state.strictPantry;
          syncStrictPantryToggle();
          renderResultsActiveFilters();
          loadRecipes();
        });
        header.appendChild(toggleBtn);
        block.appendChild(header);

        const hint = document.createElement('p');
        hint.className = 'category-hint';
        hint.textContent = 'ถ้าเปิดไว้ เครื่องปรุงพื้นฐานจะไม่ถูกติ๊กให้อัตโนมัติ';
        block.appendChild(hint);
      } else {
        const heading = document.createElement('h3');
        heading.className = 'category-title';
        heading.textContent = CATEGORY_LABELS[catSlug] || catSlug;
        block.appendChild(heading);
      }

      const grid = document.createElement('div');
      grid.className = 'emoji-grid';
      items.forEach((item) => {
        grid.appendChild(createEmojiTile(item));
      });

      block.appendChild(grid);
      container.appendChild(block);
    });
  }

  function renderFridgeSelectedTray() {
    const iconsBox = $('#fridge-selected-icons');
    const pill = $('#fridge-selected-pill');
    const selected = getSelectedItems();

    if (pill) {
      pill.textContent = `${selected.length} อย่าง`;
    }

    if (!iconsBox) return;
    iconsBox.innerHTML = '';

    if (selected.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'selected-tray-empty';
      empty.textContent = 'แตะเลือกวัตถุดิบด้านล่างเพื่อใส่ตู้เย็น';
      iconsBox.appendChild(empty);
      return;
    }

    selected.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'selected-mini-item';
      btn.title = `นำ ${item.name_th} ออก`;
      btn.setAttribute('aria-label', `นำ ${item.name_th} ออก`);

      const img = document.createElement('img');
      img.src = item.icon_path;
      img.alt = item.name_th;
      img.loading = 'eager';
      img.decoding = 'async';
      btn.appendChild(img);

      btn.addEventListener('click', () => {
        toggleIngredientSelection(item.key);
      });

      iconsBox.appendChild(btn);
    });
  }

  function renderFridgePreview() {
    const avatarsBox = $('#fridge-preview-avatars');
    const textBox = $('#fridge-preview-text');
    const submitBtn = $('#btn-fridge-submit');

    const selected = getSelectedItems();
    const exactCount = state.exactMatches.length;
    const nearCount = state.nearMatches.length;

    if (avatarsBox) {
      const iconsToShow = selected.length > 0
        ? selected.slice(0, 4).map((item) => ({ src: item.icon_path, alt: item.name_th }))
        : DEFAULT_PREVIEW_SLUGS.map((slug) => ({
            src: `./assets/icons-3d/${slug}.png`,
            alt: '',
          }));

      avatarsBox.innerHTML = iconsToShow
        .map(
          (icon) =>
            `<span class="preview-avatar"><img src="${escapeHtml(icon.src)}" alt="${escapeHtml(icon.alt)}" loading="eager" decoding="async" /></span>`
        )
        .join('');
    }

    if (textBox) {
      let subline = 'เลือกวัตถุดิบเพื่อจับคู่สูตรอาหารไทย';
      if (exactCount > 0 && nearCount > 0) {
        subline = `และอีก ${nearCount} เมนูที่ขาดเพียง 1–2 อย่าง`;
      } else if (exactCount > 0) {
        subline = selected.length > 0
          ? `จับคู่จากวัตถุดิบที่คุณเลือก ${selected.length} อย่าง`
          : `พร้อมเลือกทำจากคลัง ${exactCount} สูตรอาหารไทย`;
      } else if (nearCount > 0) {
        subline = `พบ ${nearCount} เมนูใกล้เคียง (ขาด 1–2 อย่าง)`;
      } else if (selected.length > 0) {
        subline = `เลือกแล้ว ${selected.length} อย่าง · ลองเลือกวัตถุดิบเพิ่มหรือปรับตัวกรอง`;
      }

      textBox.innerHTML = `
        <strong>พร้อมทำได้ทันที ${exactCount} เมนู</strong>
        <span>${escapeHtml(subline)}</span>
      `;
    }

    if (submitBtn) {
      if (exactCount === 0 && nearCount > 0) {
        submitBtn.textContent = `ดู ${nearCount} สูตรใกล้เคียง →`;
      } else {
        submitBtn.textContent = `ดู ${exactCount} สูตรที่ทำได้ →`;
      }
    }
  }

  function syncCookingFilterPills() {
    $$('#filter-appliance .filter-pill').forEach((btn) => {
      const slug = btn.dataset.appliance || '';
      const isActive = slug !== '' && state.appliances.has(slug);
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
    $$('#filter-spice .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.spice === state.spice);
    });
    $$('#filter-time .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.time === state.maxTime);
    });
  }

  // ---------------------------------------------------------------------------
  // Home Recipes Rendering (View 1)
  // ---------------------------------------------------------------------------

  function renderHomeRecipes() {
    renderHomeHero();
    renderHomeInstantCarousel();
  }

  function renderHomeHero() {
    const slot = $('#home-hero-slot');
    if (!slot) return;

    const featured = state.exactMatches[0] || state.nearMatches[0] || null;
    if (!featured) {
      const selectedCount = state.selectedKeys.size;
      const hasQuery = state.query.trim().length > 0;
      const hasActiveFilters =
        selectedCount > 0 ||
        state.appliances.size > 0 ||
        state.strictPantry ||
        state.spice !== 'all' ||
        state.maxTime !== 'all' ||
        getActiveAllergies().length > 0;
      const title = hasQuery
        ? `ไม่พบเมนูที่ค้นหา "${state.query.trim()}"`
        : hasActiveFilters
          ? 'ไม่พบเมนูที่ตรงกับเงื่อนไขนี้ (0 เมนู)'
          : 'ยังไม่มีสูตรอาหารในฐานข้อมูล (0 เมนู)';
      const desc = hasQuery || hasActiveFilters
        ? 'ลองเพิ่มวัตถุดิบในตู้เย็น หรือปรับตัวกรองอุปกรณ์/ความเผ็ด/เวลา เพื่อดูเมนูเพิ่มเติมจากคลังสูตรอาหารไทย'
        : 'คลังวัตถุดิบ 3D ทั้ง 48 ชิ้นพร้อมเลือกใช้งานแล้ว · เมื่อนำเข้าสูตรอาหารลง MySQL เมนูแนะนำจะแสดงที่นี่ทันที';

      slot.innerHTML = `
        <div class="hero-empty-card">
          <div class="hero-empty-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 11h14l-1.2 7.2A2 2 0 0 1 15.8 20H8.2a2 2 0 0 1-2-1.8L5 11Z" />
              <path d="M3 11h18" />
              <path d="M9 7.5c0-1.1.8-1.8 1.5-2.5M14 7.5c0-1.1.8-1.8 1.5-2.5" />
            </svg>
          </div>
          <h3 class="hero-empty-title">${escapeHtml(title)}</h3>
          <p class="hero-empty-desc">${escapeHtml(desc)}</p>
          <div class="hero-empty-actions">
            <button type="button" class="btn-cook-pill" data-action="go-fridge">เปิดตู้เย็นฉัน →</button>
          </div>
        </div>
      `;

      const goBtn = $('[data-action="go-fridge"]', slot);
      if (goBtn) {
        goBtn.addEventListener('click', () => switchView('fridge'));
      }
      return;
    }

    const isNear = Number(featured.missing_count || 0) > 0;
    const isSaved = state.savedRecipeIds.has(Number(featured.id));
    const matchText = isNear
      ? `ขาด ${featured.missing_count} อย่าง · ${featured.match_percent ?? 0}%`
      : `${featured.match_percent ?? 100}% ตรงตู้เย็น`;
    const matchNote = isNear
      ? `ขาดอีก ${featured.missing_count} อย่าง`
      : 'มีวัตถุดิบครบ ทำได้ทันที';
    const spiceClass = formatSpiceBadgeClass(featured.spice_level);
    const spiceText = SPICE_LABELS[featured.spice_level] || featured.spice_level || 'เผ็ดกลาง';

    slot.innerHTML = `
      <article class="hero-recipe-card" data-recipe-id="${featured.id}">
        <div class="hero-media">
          ${renderRecipeImageTag(featured.image_url, featured.title_th, 'eager')}
          <div class="hero-top-bar">
            <span class="glass-match-pill">
              <span class="dot-live" aria-hidden="true"></span>
              <span>${escapeHtml(matchText)}</span>
            </span>
            <button
              type="button"
              class="card-icon-circle ${isSaved ? 'saved' : ''}"
              data-action="toggle-save"
              aria-label="${isSaved ? 'นำออกจากรายการบันทึก' : 'บันทึกสูตรนี้'}"
            >
              ${getHeartSvg(isSaved)}
            </button>
          </div>
          <div class="hero-scrim-title">
            <h3>${escapeHtml(featured.title_th)}</h3>
            <p>${escapeHtml(featured.title_en || featured.description_th || 'สูตรอาหารไทยทำง่ายที่บ้าน')}</p>
          </div>
        </div>
        <div class="hero-body">
          <div class="meta-row">
            <span>⏱ ${Number(featured.prep_minutes) || 0} นาที</span>
            <span class="meta-sep">•</span>
            <span>🔥 ${Number(featured.calories) || 0} kcal</span>
            <span class="spice-badge ${spiceClass}">${escapeHtml(spiceText)}</span>
          </div>
          <div class="hero-footer">
            <span class="hero-match-note">${escapeHtml(matchNote)}</span>
            <button type="button" class="btn-cook-pill" data-action="open-detail">ทำเมนูนี้ →</button>
          </div>
        </div>
      </article>
    `;

    const card = $('.hero-recipe-card', slot);
    const saveBtn = $('[data-action="toggle-save"]', slot);
    if (saveBtn) {
      saveBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSaveRecipe(featured);
      });
    }
    if (card) {
      card.addEventListener('click', () => openRecipeDetail(featured.id, featured));
    }
  }

  function renderHomeInstantCarousel() {
    const carousel = $('#home-instant-carousel');
    if (!carousel) return;

    const list = state.exactMatches.length > 0 ? state.exactMatches.slice(0, 8) : state.nearMatches.slice(0, 8);
    carousel.innerHTML = '';

    if (list.length === 0) {
      const selected = getSelectedItems();
      const previewIcons = selected.length > 0
        ? selected.slice(0, 3).map((item) => item.icon_path)
        : DEFAULT_PREVIEW_SLUGS.slice(0, 3).map((slug) => `./assets/icons-3d/${slug}.png`);

      carousel.innerHTML = `
        <div class="carousel-empty">
          <div class="carousel-empty-icons" aria-hidden="true">
            ${previewIcons
              .map((src) => `<img src="${escapeHtml(src)}" alt="" loading="eager" decoding="async" />`)
              .join('')}
          </div>
          <div class="carousel-empty-text">
            <strong>พร้อมทำทันที 0 เมนู</strong>
            <span>ลองปรับคำค้นหา ตัวกรอง หรือแตะเลือกวัตถุดิบ 3D ด้านบนเพื่อจับคู่สูตรอาหารไทย</span>
          </div>
        </div>
      `;
      return;
    }

    list.forEach((recipe) => {
      const card = document.createElement('article');
      card.className = 'mini-recipe-card';
      const isNear = Number(recipe.missing_count || 0) > 0;
      const badgeLabel = isNear
        ? `ขาด ${recipe.missing_count} อย่าง`
        : `${recipe.match_percent ?? 100}% ตรง`;

      card.innerHTML = `
        <div class="mini-media">
          ${renderRecipeImageTag(recipe.image_url, recipe.title_th, 'lazy')}
          <span class="glass-match-pill sm ${isNear ? '' : 'green'}">${escapeHtml(badgeLabel)}</span>
        </div>
        <div class="mini-body">
          <h3 class="mini-title">${escapeHtml(recipe.title_th)}</h3>
          <p class="mini-meta">⏱ ${Number(recipe.prep_minutes) || 0} นาที · 🔥 ${Number(recipe.calories) || 0} kcal</p>
        </div>
      `;

      card.addEventListener('click', () => openRecipeDetail(recipe.id, recipe));
      carousel.appendChild(card);
    });
  }

  // ---------------------------------------------------------------------------
  // Results View Rendering (View 3)
  // ---------------------------------------------------------------------------

  function renderResultsView() {
    const totalCount = state.exactMatches.length + state.nearMatches.length;
    const titleEl = $('#results-title');
    if (titleEl) {
      titleEl.textContent = `สูตรอาหารที่จับคู่ได้ (${totalCount})`;
    }

    renderResultsActiveFilters();
    syncSortBar();
    renderResultsList($('#results-exact-list'), state.exactMatches, false);
    renderResultsList($('#results-near-list'), state.nearMatches, true);
  }

  function renderResultsActiveFilters() {
    const row = $('#results-active-filters');
    if (!row) return;
    row.innerHTML = '';

    const chips = [];

    getSelectedItems().forEach((item) => {
      chips.push({
        label: item.name_th,
        neutral: false,
        onRemove: () => {
          state.selectedKeys.delete(item.key);
          syncEmojiTileStates();
          renderFridgeSelectedTray();
          renderFridgePreview();
          renderResultsActiveFilters();
          loadRecipes();
        },
      });
    });

    if (state.query.trim()) {
      chips.push({
        label: `ค้นหา: ${state.query.trim()}`,
        neutral: false,
        onRemove: () => {
          state.query = '';
          const input = $('#home-search-input');
          if (input) input.value = '';
          renderResultsActiveFilters();
          loadRecipes();
        },
      });
    }

    Array.from(state.appliances).forEach((applianceSlug) => {
      chips.push({
        label: APPLIANCE_LABELS[applianceSlug] || applianceSlug,
        neutral: true,
        onRemove: () => {
          state.appliances.delete(applianceSlug);
          syncCookingFilterPills();
          renderResultsActiveFilters();
          loadRecipes();
        },
      });
    });

    if (state.strictPantry) {
      chips.push({
        label: '🧂 ไม่มีเครื่องปรุงติดครัว',
        strictPantry: true,
        onRemove: () => {
          state.strictPantry = false;
          syncStrictPantryToggle();
          renderResultsActiveFilters();
          loadRecipes();
        },
      });
    }

    if (state.spice !== 'all') {
      chips.push({
        label: SPICE_LABELS[state.spice] || state.spice,
        neutral: true,
        onRemove: () => {
          state.spice = 'all';
          syncCookingFilterPills();
          renderResultsActiveFilters();
          loadRecipes();
        },
      });
    }

    if (state.maxTime !== 'all') {
      chips.push({
        label: TIME_LABELS[state.maxTime] || `≤ ${state.maxTime} นาที`,
        neutral: true,
        onRemove: () => {
          state.maxTime = 'all';
          syncCookingFilterPills();
          renderResultsActiveFilters();
          loadRecipes();
        },
      });
    }

    getActiveAllergies().forEach((allergyLabel) => {
      chips.push({
        label: allergyLabel,
        allergy: true,
        onRemove: () => {
          switchView('profile');
          switchProfileSubtab('settings');
        },
      });
    });

    chips.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      if (chip.allergy) {
        btn.className = 'active-chip allergy';
        btn.setAttribute('aria-label', `จัดการตัวกรองอาหารที่แพ้ ${chip.label} ในตั้งค่าโปรไฟล์`);
        btn.title = 'แตะเพื่อแก้ไขในตั้งค่าโปรไฟล์';
        btn.textContent = `🚫 ${chip.label}`;
      } else if (chip.strictPantry) {
        btn.className = 'active-chip strict-pantry';
        btn.setAttribute('aria-label', 'ปิดโหมดไม่มีเครื่องปรุงติดครัว');
        btn.textContent = `${chip.label} ×`;
      } else {
        btn.className = 'active-chip' + (chip.neutral ? ' neutral' : '');
        btn.setAttribute('aria-label', `ลบตัวกรอง ${chip.label}`);
        btn.textContent = `${chip.label} ×`;
      }
      btn.addEventListener('click', chip.onRemove);
      row.appendChild(btn);
    });
  }

  function syncSortBar() {
    $$('#results-sort-bar .sort-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sort === state.sort);
    });
  }

  function buildMissingHintText(recipe) {
    const missingList = Array.isArray(recipe.missing_ingredients) ? recipe.missing_ingredients : [];
    const missingNames = missingList.map((m) => m.name_th).filter(Boolean);

    let subHint = '';
    const withSub = missingList.find((m) => m.substitute_note && String(m.substitute_note).trim());
    if (withSub) {
      const note = String(withSub.substitute_note).trim();
      subHint = note.includes('แทน') ? note : `ใช้ ${note} แทนได้`;
    } else if (Array.isArray(recipe.substitutions) && recipe.substitutions.length > 0) {
      const first = String(recipe.substitutions[0]).trim();
      const parts = first.split(':');
      const note = (parts.length > 1 ? parts.slice(1).join(':') : first).trim();
      subHint = note.includes('แทน') ? note : `ใช้ ${note} แทนได้`;
    }

    if (missingNames.length === 0 && !subHint) return '';
    const base = missingNames.length > 0 ? `ขาด: ${missingNames.join(', ')}` : `ขาด ${recipe.missing_count || 1} อย่าง`;
    return subHint ? `${base} · ${subHint}` : base;
  }

  function renderResultsList(container, list, isNear) {
    if (!container) return;
    container.innerHTML = '';

    if (!Array.isArray(list) || list.length === 0) {
      const heading = isNear
        ? 'ยังไม่มีเมนูแนะนำเพิ่มเติม (0 เมนู)'
        : 'ยังไม่มีสูตรที่ทำได้ทันที (0 เมนู)';
      const desc = isNear
        ? 'เลือกวัตถุดิบในหน้าตู้เย็นฉันเพื่อดูเมนูที่ขาดเพียง 1–2 อย่างพร้อมคำแนะนำของใช้แทน'
        : 'ลองปรับตัวกรอง หรือเลือกวัตถุดิบเพิ่มเติมในหน้าตู้เย็นฉัน';

      container.innerHTML = `
        <div class="empty-state-card">
          <strong>${escapeHtml(heading)}</strong>
          <p>${escapeHtml(desc)}</p>
        </div>
      `;
      return;
    }

    list.forEach((recipe) => {
      const card = document.createElement('article');
      card.className = 'result-card';
      const isSaved = state.savedRecipeIds.has(Number(recipe.id));
      const badgeClass = isNear ? 'missing' : 'exact';
      const badgeText = isNear
        ? `ขาด ${recipe.missing_count} อย่าง (${recipe.match_percent ?? 0}%)`
        : `${recipe.match_percent ?? 100}% ตรงตู้เย็น`;
      const missingHint = isNear ? buildMissingHintText(recipe) : '';
      const spiceText = SPICE_LABELS[recipe.spice_level] || recipe.spice_level || 'เผ็ดกลาง';

      card.innerHTML = `
        <div class="result-media">
          ${renderRecipeImageTag(recipe.image_url, recipe.title_th, 'lazy')}
          <div class="result-badges">
            <div class="result-badges-left">
              <span class="status-badge ${badgeClass}">${escapeHtml(badgeText)}</span>
            </div>
            <button
              type="button"
              class="card-icon-circle ${isSaved ? 'bookmarked' : ''}"
              data-action="toggle-save"
              aria-label="${isSaved ? 'นำออกจากรายการบันทึก' : 'บันทึกสูตรนี้'}"
            >
              ${getBookmarkSvg(isSaved)}
            </button>
          </div>
        </div>
        <div class="result-body">
          <h3 class="result-card-title">${escapeHtml(recipe.title_th)}</h3>
          ${missingHint ? `<div class="missing-callout">💡 ${escapeHtml(missingHint)}</div>` : ''}
          <div class="result-footer">
            <div class="result-meta">
              <span>⏱ ${Number(recipe.prep_minutes) || 0} นาที</span>
              <span>🔥 ${Number(recipe.calories) || 0} kcal</span>
              <span>🌶 ${escapeHtml(spiceText)}</span>
            </div>
            <span class="result-cta-link">ดูสูตร →</span>
          </div>
        </div>
      `;

      const saveBtn = $('[data-action="toggle-save"]', card);
      if (saveBtn) {
        saveBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleSaveRecipe(recipe);
        });
      }

      card.addEventListener('click', () => openRecipeDetail(recipe.id, recipe));
      container.appendChild(card);
    });
  }

  // ---------------------------------------------------------------------------
  // Recipe Detail View (View 4 — NO Cook Mode, NO Timer)
  // ---------------------------------------------------------------------------

  async function openRecipeDetail(recipeId, fallbackRecipe = null) {
    let recipe = fallbackRecipe;

    if (state.dbConnected && !state.staticMode) {
      const data = await apiGet(`./api/recipes.php?id=${encodeURIComponent(recipeId)}`);
      if (data && !data.static_mode && data.recipe) {
        recipe = data.recipe;
      }
    }

    if (!state.dbConnected || state.staticMode || !recipe || !Array.isArray(recipe.ingredients) || !Array.isArray(recipe.steps)) {
      const dataset = await loadStaticDataset();
      const staticRecipe = dataset.recipes.find((r) => Number(r.id) === Number(recipeId));
      if (staticRecipe) {
        recipe = {
          ...(recipe || {}),
          ...staticRecipe,
        };
      }
    }

    if (!recipe) {
      openModal(`
        <div class="modal-icon-circle">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16h.01" />
          </svg>
        </div>
        <h3 class="modal-title">ไม่พบรายละเอียดสูตรอาหาร</h3>
        <p class="modal-desc">ไม่สามารถโหลดข้อมูลสูตรนี้จากฐานข้อมูลได้ในขณะนี้</p>
        <div class="modal-actions">
          <button type="button" class="btn-cta-green" data-action="close-modal">ปิด</button>
        </div>
      `);
      return;
    }

    state.currentDetail = recipe;
    state.currentServings = Math.max(1, Number(recipe.servings) || 2);
    state.detailCookedJustNow = false;
    renderRecipeDetail();
    switchView('detail');
  }

  function isIngredientExplicitlySelected(ing) {
    if (state.selectedKeys.size === 0) return false;
    if (ing.id !== undefined && ing.id !== null && state.selectedKeys.has(String(ing.id))) return true;
    if (ing.slug && state.selectedKeys.has(String(ing.slug))) return true;
    for (const key of state.selectedKeys) {
      const item = state.catalogByKey.get(key);
      if (!item) continue;
      if (ing.id !== undefined && ing.id !== null && item.id === Number(ing.id)) return true;
      if (ing.slug && item.slug === String(ing.slug)) return true;
    }
    return false;
  }

  function isIngredientOwned(ing) {
    const isStaple = Number(ing.is_pantry_staple || 0) === 1;
    if (isStaple) {
      if (state.strictPantry) {
        return isIngredientExplicitlySelected(ing);
      }
      return true;
    }
    if (state.selectedKeys.size === 0) return true;
    return isIngredientExplicitlySelected(ing);
  }

  function renderRecipeDetail() {
    const container = $('#detail-content');
    const recipe = state.currentDetail;
    if (!container || !recipe) return;

    const baseServings = Math.max(1, Number(recipe.servings) || 2);
    const targetServings = state.currentServings;
    const isSaved = state.savedRecipeIds.has(Number(recipe.id));
    const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
    const steps = Array.isArray(recipe.steps) ? recipe.steps : [];

    let haveCount = 0;
    let requiredCount = 0;
    let matchedRequiredCount = 0;

    const ingsHtml = ingredients.map((ing) => {
      const isStaple = Number(ing.is_pantry_staple || 0) === 1;
      const isExplicitlySelected = isIngredientExplicitlySelected(ing);
      const have = isIngredientOwned(ing);
      const isAutoPantry = !state.strictPantry && isStaple && !isExplicitlySelected;
      if (have) haveCount += 1;
      const isRequired = Number(ing.is_optional || 0) === 0 && (state.strictPantry || !isStaple);
      if (isRequired) {
        requiredCount += 1;
        if (have) matchedRequiredCount += 1;
      }

      const iconPath = normalizeIconPath(ing.icon_path, ing.slug);
      const amount = scaleAmountText(ing.amount_text || '-', baseServings, targetServings);
      const subNote = !have && ing.substitute_note && String(ing.substitute_note).trim()
        ? String(ing.substitute_note).trim()
        : '';
      const subDisplay = subNote
        ? (subNote.includes('แทน') || subNote.includes('งด') ? subNote : `ใช้ ${subNote} แทนได้`)
        : '';

      return `
        <div class="ingredient-row">
          <div class="ingredient-main">
            <span class="ing-check ${have ? 'have' : 'missing'}" aria-label="${have ? 'มีแล้ว' : 'ขาด'}">${have ? '✓' : '!'}</span>
            <img class="ing-emoji" src="${escapeHtml(iconPath)}" alt="${escapeHtml(ing.name_th)}" loading="eager" decoding="async" />
            <span class="ing-name">${escapeHtml(ing.name_th)}${isAutoPantry ? ' <span class="ing-pantry-hint">(ติดครัว)</span>' : ''}</span>
            ${have ? '' : '<span class="ing-missing-tag">ขาด</span>'}
            <span class="ing-qty">${escapeHtml(amount)}</span>
          </div>
          ${subDisplay ? `<p class="ing-sub-tip">💡 ${escapeHtml(subDisplay)}</p>` : ''}
        </div>
      `;
    }).join('');

    const stepsHtml = steps.length > 0
      ? steps
          .map(
            (step, idx) => `
              <li class="step-item">
                <span class="step-num">${idx + 1}</span>
                <span class="step-text">${escapeHtml(step)}</span>
              </li>
            `
          )
          .join('')
      : `<li class="step-item"><span class="step-num">1</span><span class="step-text">ยังไม่ได้ระบุขั้นตอนการทำสำหรับเมนูนี้</span></li>`;

    const matchPercent = state.selectedKeys.size === 0
      ? 100
      : requiredCount > 0
        ? Math.round((matchedRequiredCount / requiredCount) * 100)
        : (ingredients.length > 0 ? Math.round((haveCount / ingredients.length) * 100) : (recipe.match_percent ?? 100));
    const spiceLevel = recipe.spice_level || 'medium';
    const spicePillClass = spiceLevel === 'hot' || spiceLevel === 'medium' ? 'spicy' : 'mild';
    const spiceLabel = SPICE_LABELS[spiceLevel] || spiceLevel;
    const applianceLabel = APPLIANCE_LABELS[recipe.appliance] || recipe.appliance || 'กระทะ';

    container.innerHTML = `
      <div class="detail-hero">
        ${renderRecipeImageTag(recipe.image_url, recipe.title_th, 'eager')}
        <div class="detail-topbar">
          <button type="button" id="btn-detail-back" class="detail-float-btn" aria-label="กลับ">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <span class="detail-brand-pill">Recipe-Thai-Finder-by-ingredient</span>
          <div class="detail-actions-right">
            <button
              type="button"
              class="detail-float-btn ${isSaved ? 'saved' : ''}"
              data-detail-action="toggle-save"
              aria-label="${isSaved ? 'นำออกจากที่บันทึก' : 'บันทึกสูตรนี้'}"
            >
              ${getBookmarkSvg(isSaved)}
            </button>
          </div>
        </div>
      </div>

      <div class="detail-sheet">
        <div class="detail-handle" aria-hidden="true"></div>

        <div class="detail-title-row">
          <div>
            <h1 class="detail-title">${escapeHtml(recipe.title_th)}</h1>
            ${recipe.title_en ? `<p class="detail-subtitle">${escapeHtml(recipe.title_en)}</p>` : ''}
          </div>
          <span class="detail-match-pill">${matchPercent}% ตรงตู้เย็น</span>
        </div>

        <div class="detail-stats">
          <span class="stat-pill">⏱ ${Number(recipe.prep_minutes) || 0} นาที</span>
          <span class="stat-pill">🔥 ${Number(recipe.calories) || 0} kcal</span>
          <span class="stat-pill ${spicePillClass}">🌶 ${escapeHtml(spiceLabel)}</span>
          <span class="stat-pill">🍳 ${escapeHtml(applianceLabel)}</span>
        </div>

        <div class="detail-quick-actions" role="group" aria-label="เครื่องมือคัดลอกและแชร์สูตร">
          <button
            type="button"
            class="detail-action-btn"
            data-detail-action="copy-ingredients"
            aria-label="คัดลอกรายการวัตถุดิบ"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>คัดลอกวัตถุดิบ</span>
          </button>
          <button
            type="button"
            class="detail-action-btn detail-action-btn-share"
            data-detail-action="share-recipe"
            aria-label="แชร์เมนูนี้"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span>แชร์เมนู</span>
          </button>
        </div>

        <div class="serving-row">
          <span class="serving-label">จำนวนที่เสิร์ฟ</span>
          <div class="serving-stepper">
            <button type="button" class="stepper-btn" data-detail-action="serving-minus" aria-label="ลดจำนวนเสิร์ฟ">−</button>
            <span class="stepper-val">${targetServings} ที่</span>
            <button type="button" class="stepper-btn plus" data-detail-action="serving-plus" aria-label="เพิ่มจำนวนเสิร์ฟ">+</button>
          </div>
        </div>

        <div class="detail-section">
          <div class="detail-section-head">
            <h3>วัตถุดิบ (${ingredients.length} อย่าง)</h3>
            <span class="detail-section-summary">มีแล้ว ${haveCount}/${ingredients.length}</span>
          </div>
          <div class="ingredient-list">
            ${ingsHtml || '<div class="ingredient-row"><span class="ing-name">ไม่มีรายการวัตถุดิบ</span></div>'}
          </div>
        </div>

        <div class="detail-section">
          <div class="detail-section-head">
            <h3>วิธีทำ (${steps.length} ขั้นตอน)</h3>
          </div>
          <ol class="steps-list">
            ${stepsHtml}
          </ol>
        </div>

        ${recipe.description_th ? `
        <div class="detail-section detail-reference-section">
          <div class="detail-section-head">
            <h3>อ้างอิง</h3>
          </div>
          <p class="detail-desc detail-reference-card">${escapeHtml(recipe.description_th)}</p>
        </div>` : ''}
      </div>

      <div class="detail-sticky-cta">
        <button
          type="button"
          class="btn-save-cooked ${state.detailCookedJustNow ? 'cooked-done' : ''}"
          data-detail-action="log-cooked"
        >
          ${state.detailCookedJustNow ? 'บันทึกประวัติการทำแล้ว ✓' : 'บันทึกว่าทำเมนูนี้แล้ว ✓'}
        </button>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Profile View (View 5)
  // ---------------------------------------------------------------------------

  function buildSettingsSummaryText(profile) {
    const spice = SPICE_LABELS[profile.default_spice] || SPICE_LABELS.medium;
    const allergies = Array.isArray(profile.allergies) && profile.allergies.length > 0
      ? profile.allergies.slice(0, 2).join(', ')
      : 'ไม่จำกัดอาหาร';
    const appliances = Array.isArray(profile.appliances) && profile.appliances.length > 0
      ? profile.appliances.map((a) => APPLIANCE_SHORT_LABELS[a] || APPLIANCE_LABELS[a] || a).join('/')
      : 'ทุกอุปกรณ์';
    return `ตั้งค่า: ${spice} · ${allergies} · ${appliances}`;
  }

  function syncSettingsFormFromProfile() {
    const p = state.profile;
    const nameInput = $('#setting-name');
    const spiceSelect = $('#setting-spice');
    if (nameInput) nameInput.value = p.display_name || DEFAULT_PROFILE.display_name;
    if (spiceSelect) spiceSelect.value = p.default_spice || 'medium';

    const allergySet = new Set(
      (Array.isArray(p.allergies) ? p.allergies : []).map((item) => normalizeAllergyKey(item))
    );
    $$('input[name="allergy"]').forEach((cb) => {
      cb.checked = allergySet.has(normalizeAllergyKey(cb.value));
    });

    const applianceSet = new Set(Array.isArray(p.appliances) ? p.appliances : []);
    $$('input[name="appliance"]').forEach((cb) => {
      cb.checked = applianceSet.has(cb.value);
    });
  }

  function createProfileRecipeCard(recipe, mode) {
    const card = document.createElement('article');
    card.className = 'profile-recipe-card';
    const metaExtra = mode === 'history'
      ? `ทำเมื่อ ${formatCookedDate(recipe.cooked_at)}`
      : `🔥 ${Number(recipe.calories) || 0} kcal`;

    card.innerHTML = `
      <div class="profile-recipe-thumb">
        ${renderRecipeImageTag(recipe.image_url, recipe.title_th, 'lazy')}
        <span class="glass-match-pill green">⏱ ${Number(recipe.prep_minutes) || 0} นาที</span>
      </div>
      <div class="profile-recipe-body">
        <div class="profile-recipe-head">
          <h4 class="profile-recipe-title">${escapeHtml(recipe.title_th)}</h4>
        </div>
        <p class="profile-recipe-meta">${escapeHtml(metaExtra)} · ${escapeHtml(SPICE_LABELS[recipe.spice_level] || recipe.spice_level || 'เผ็ดกลาง')}</p>
        <button type="button" class="${mode === 'history' ? 'btn-card-soft' : 'btn-card-green'}">
          ${mode === 'history' ? 'ทำอีกครั้ง' : 'ดูสูตร'}
        </button>
      </div>
    `;

    card.addEventListener('click', () => openRecipeDetail(recipe.id, recipe));
    return card;
  }

  function renderProfileAuthCard() {
    const card = $('#profile-auth-card');
    if (!card) return;

    const isOffline = state.staticMode || !state.dbConnected;
    const isSignedIn = Boolean(state.authenticated && state.authUser && !isOffline);
    const feedbackHtml = state.authFeedback
      ? `<p class="auth-card-feedback" role="status">${escapeHtml(state.authFeedback)}</p>`
      : '';

    if (isSignedIn) {
      const email = String(state.authUser.email || state.profile.email || '').trim();
      card.innerHTML = `
        <div class="auth-card-signed-in">
          <div class="auth-email-group">
            <span class="auth-email-pill" title="${escapeHtml(email)}">
              <span class="auth-email-pill-dot" aria-hidden="true"></span>
              <span class="auth-email-text">${escapeHtml(email || 'สมาชิกเข้าสู่ระบบแล้ว')}</span>
            </span>
          </div>
          <button type="button" id="btn-auth-logout" class="btn-auth-logout">ออกจากระบบ</button>
        </div>
        ${feedbackHtml}
      `;

      const logoutBtn = $('#btn-auth-logout', card);
      if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
      }
      return;
    }

    card.innerHTML = `
      <p class="auth-card-guest-copy">เข้าสู่ระบบเพื่อซิงก์สูตรโปรดและประวัติข้ามเครื่อง</p>
      <div class="auth-card-actions">
        <button type="button" class="btn-auth-soft-green" data-auth-open="login">เข้าสู่ระบบ</button>
        <button type="button" class="btn-auth-outline" data-auth-open="register">สมัครสมาชิก</button>
      </div>
      ${isOffline ? `<div class="auth-offline-notice">${escapeHtml(OFFLINE_AUTH_NOTICE)}</div>` : ''}
      ${feedbackHtml}
    `;

    $$('[data-auth-open]', card).forEach((btn) => {
      btn.addEventListener('click', () => {
        openAuthModal(btn.dataset.authOpen === 'register' ? 'register' : 'login');
      });
    });
  }

  function openAuthModal(mode = 'login', preservedEmail = '') {
    const activeMode = mode === 'register' ? 'register' : 'login';
    state.authMode = activeMode;
    const isRegister = activeMode === 'register';
    const isOffline = state.staticMode || !state.dbConnected;

    openModal(`
      <div class="auth-modal">
        <div class="auth-modal-head">
          <div class="modal-icon-circle green" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8.5" r="3.8" />
              <path d="M5 19.5C6.2 15.6 8.8 14 12 14C15.2 14 17.8 15.6 19 19.5" />
            </svg>
          </div>
          <h3 class="modal-title">${isRegister ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'}</h3>
          <p class="auth-modal-sub">ซิงก์สูตรที่บันทึก ประวัติการทำ และความชอบส่วนตัวข้ามอุปกรณ์</p>
        </div>

        <div class="auth-tabs" role="tablist" aria-label="สลับโหมดบัญชีสมาชิก">
          <button type="button" class="auth-tab ${!isRegister ? 'active' : ''}" data-auth-tab="login" role="tab" aria-selected="${!isRegister ? 'true' : 'false'}">เข้าสู่ระบบ</button>
          <button type="button" class="auth-tab ${isRegister ? 'active' : ''}" data-auth-tab="register" role="tab" aria-selected="${isRegister ? 'true' : 'false'}">สมัครสมาชิก</button>
        </div>

        ${isOffline ? `<div class="auth-offline-notice">${escapeHtml(OFFLINE_AUTH_NOTICE)}</div>` : ''}

        <form id="auth-modal-form" class="auth-form" novalidate>
          ${isRegister ? `
            <label class="form-field">
              <span class="field-label">ชื่อแสดงผล</span>
              <input type="text" id="auth-display-name" class="field-input" maxlength="120" autocomplete="name" placeholder="เช่น usertester" />
            </label>
          ` : ''}

          <label class="form-field">
            <span class="field-label">อีเมล</span>
            <input type="email" id="auth-email" class="field-input" maxlength="190" autocomplete="email" placeholder="name@example.com" value="${escapeHtml(preservedEmail)}" />
          </label>

          <label class="form-field">
            <span class="field-label">รหัสผ่าน</span>
            <input type="password" id="auth-password" class="field-input" minlength="6" autocomplete="${isRegister ? 'new-password' : 'current-password'}" placeholder="อย่างน้อย 6 ตัวอักษร" />
          </label>

          <div id="auth-form-error" class="auth-error-box" role="alert" hidden></div>

          <button type="submit" id="btn-auth-submit" class="btn-cta-green" ${isOffline ? 'disabled' : ''}>
            ${isRegister ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'}
          </button>
        </form>
      </div>
    `);

    const modalBody = $('#app-modal-body');
    if (!modalBody) return;

    $$('[data-auth-tab]', modalBody).forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const nextMode = tabBtn.dataset.authTab === 'register' ? 'register' : 'login';
        if (nextMode === state.authMode) return;
        const currentEmail = ($('#auth-email', modalBody)?.value || '').trim();
        openAuthModal(nextMode, currentEmail);
      });
    });

    const form = $('#auth-modal-form', modalBody);
    if (form) {
      form.addEventListener('submit', handleAuthSubmit);
    }
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    const modalBody = $('#app-modal-body');
    if (!modalBody) return;

    const mode = state.authMode === 'register' ? 'register' : 'login';
    const isRegister = mode === 'register';
    const errorBox = $('#auth-form-error', modalBody);
    const submitBtn = $('#btn-auth-submit', modalBody);

    const setError = (msg) => {
      if (!errorBox) return;
      errorBox.textContent = msg;
      errorBox.hidden = !msg;
    };

    setError('');

    if (state.staticMode || !state.dbConnected) {
      setError(OFFLINE_AUTH_NOTICE);
      return;
    }

    const displayName = isRegister ? ($('#auth-display-name', modalBody)?.value || '').trim() : '';
    const email = ($('#auth-email', modalBody)?.value || '').trim().toLowerCase();
    const password = $('#auth-password', modalBody)?.value || '';

    if (isRegister && !displayName) {
      setError('กรุณาระบุชื่อแสดงผล');
      return;
    }
    if (isRegister && displayName.length > 120) {
      setError('ชื่อแสดงผลต้องไม่เกิน 120 ตัวอักษร');
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('กรุณาระบุอีเมลให้ถูกต้อง');
      return;
    }
    if (password.length < 6) {
      setError('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
      return;
    }

    const originalLabel = isRegister ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = isRegister ? 'กำลังสมัครสมาชิก...' : 'กำลังเข้าสู่ระบบ...';
    }

    const payload = isRegister
      ? { action: 'register', display_name: displayName, email, password }
      : { action: 'login', email, password };

    const res = await apiPost('./api/auth.php', payload);

    if (!res || res.static_mode || res.db_connected === false) {
      state.dbConnected = false;
      renderProfileAuthCard();
      openAuthModal(mode, email);
      return;
    }

    if (!res.ok || !res.authenticated) {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
      setError(res.error || res.message || 'ไม่สามารถดำเนินการได้ กรุณาตรวจสอบข้อมูลอีกครั้ง');
      return;
    }

    state.dbConnected = true;
    state.authenticated = true;
    state.authUser = res.user || { email, display_name: displayName || state.profile.display_name };
    state.authFeedback = isRegister
      ? 'สมัครสมาชิกเรียบร้อยแล้ว · ซิงก์ข้อมูลบัญชีของคุณแล้ว'
      : 'เข้าสู่ระบบเรียบร้อยแล้ว · ซิงก์ข้อมูลจากบัญชีของคุณแล้ว';

    closeModal();
    await loadProfile(false);
    await loadRecipes();
  }

  async function handleLogout() {
    if (state.dbConnected && !state.staticMode) {
      await apiPost('./api/auth.php', { action: 'logout' });
    }
    state.authenticated = false;
    state.authUser = null;
    state.authFeedback = 'ออกจากระบบแล้ว · ใช้งานต่อในโหมดบุคคลทั่วไปได้ทันที';
    state.lastRandomRecipeId = null;

    await loadProfile(false);
    await loadRecipes();
  }

  function renderProfileView() {
    const nameEl = $('#profile-display-name');
    const savedPill = $('#profile-saved-pill');
    const historyPill = $('#profile-history-pill');
    const summaryEl = $('#settings-summary-text');

    if (nameEl) nameEl.textContent = state.profile.display_name || DEFAULT_PROFILE.display_name;
    if (savedPill) savedPill.textContent = `บันทึก ${state.savedRecipes.length} สูตร`;
    if (historyPill) historyPill.textContent = `เคยทำแล้ว ${state.cookingHistory.length} เมนู`;
    if (summaryEl) summaryEl.textContent = buildSettingsSummaryText(state.profile);

    renderProfileAuthCard();

    // Saved list
    const savedBox = $('#profile-saved-list');
    if (savedBox) {
      savedBox.innerHTML = '';
      if (state.savedRecipes.length === 0) {
        savedBox.innerHTML = `
          <div class="empty-state-card">
            <strong>ยังไม่มีสูตรที่บันทึกไว้</strong>
            <p>กดไอคอนบันทึกบนการ์ดสูตรอาหารเพื่อเก็บเมนูโปรดไว้ทำภายหลัง</p>
          </div>
        `;
      } else {
        state.savedRecipes.forEach((r) => savedBox.appendChild(createProfileRecipeCard(r, 'saved')));
      }
    }

    // History preview (top 3 inside Saved panel)
    const previewBox = $('#profile-history-preview');
    if (previewBox) {
      previewBox.innerHTML = '';
      if (state.cookingHistory.length === 0) {
        previewBox.innerHTML = `
          <div class="empty-state-card">
            <strong>ยังไม่มีประวัติการทำอาหาร</strong>
            <p>เมื่อกด “บันทึกว่าทำเมนูนี้แล้ว ✓” ในหน้าสูตรอาหาร ประวัติจะแสดงที่นี่</p>
          </div>
        `;
      } else {
        state.cookingHistory.slice(0, 3).forEach((r) => previewBox.appendChild(createProfileRecipeCard(r, 'history')));
      }
    }

    // Full history list
    const historyBox = $('#profile-history-list');
    if (historyBox) {
      historyBox.innerHTML = '';
      if (state.cookingHistory.length === 0) {
        historyBox.innerHTML = `
          <div class="empty-state-card">
            <strong>ยังไม่มีประวัติที่เคยทำทั้งหมด</strong>
            <p>เมนูที่คุณบันทึกว่าทำแล้วจะถูกเก็บรวบรวมไว้ในหน้านี้</p>
          </div>
        `;
      } else {
        state.cookingHistory.forEach((r) => historyBox.appendChild(createProfileRecipeCard(r, 'history')));
      }
    }
  }

  // ---------------------------------------------------------------------------
  // API Actions
  // ---------------------------------------------------------------------------

  async function loadIngredients() {
    const data = await apiGet('./api/ingredients.php');

    if (data && !data.static_mode && data.db_connected && Array.isArray(data.ingredients) && data.ingredients.length > 0) {
      state.dbConnected = true;
      buildCatalog(data.ingredients, data.icons_ready, 'db');
    } else {
      if (!data || data.static_mode) {
        state.staticMode = true;
      }
      state.dbConnected = Boolean(data && !data.static_mode && data.db_connected);

      const dataset = await loadStaticDataset();
      if (dataset.ingredients.length > 0) {
        buildCatalog(dataset.ingredients, null, 'static');
      } else {
        const iconsReady =
          data && !data.static_mode && Array.isArray(data.icons_ready) && data.icons_ready.length > 0
            ? data.icons_ready
            : await loadStaticIconsFromManifest();
        buildCatalog([], iconsReady, 'icons');
      }
    }

    renderHomeQuickEmojis();
    renderFridgeCategories();
    renderFridgeSelectedTray();
    renderFridgePreview();
  }

  async function loadRecipes() {
    const reqSeq = ++state.recipesRequestSeq;
    let loadedFromDb = false;

    if (state.dbConnected && !state.staticMode) {
      const params = buildRecipeFilterParams({ includeSort: true });
      const qs = params.toString();
      const data = await apiGet(qs ? `./api/recipes.php?${qs}` : './api/recipes.php');
      if (reqSeq !== state.recipesRequestSeq) return;

      if (data && !data.static_mode && data.db_connected) {
        state.dbConnected = true;
        state.exactMatches = Array.isArray(data.exact_matches) ? data.exact_matches : [];
        state.nearMatches = Array.isArray(data.near_matches) ? data.near_matches : [];
        loadedFromDb = true;
      } else {
        state.dbConnected = false;
      }
    }

    if (!loadedFromDb) {
      const dataset = await loadStaticDataset();
      if (reqSeq !== state.recipesRequestSeq) return;
      const matched = matchStaticRecipes(dataset.recipes);
      state.exactMatches = matched.exactMatches;
      state.nearMatches = matched.nearMatches;
    }

    renderHomeRecipes();
    renderFridgePreview();
    if (state.activeView === 'results') {
      renderResultsView();
    }
  }

  async function loadAuthSession() {
    if (!state.dbConnected || state.staticMode) {
      state.authenticated = false;
      state.authUser = null;
      return;
    }

    const data = await apiGet('./api/auth.php?action=me');
    if (data && !data.static_mode && data.db_connected) {
      state.authenticated = Boolean(data.authenticated && data.user);
      state.authUser = state.authenticated ? data.user : null;
    } else if (data && data.db_connected === false) {
      state.dbConnected = false;
      state.authenticated = false;
      state.authUser = null;
    }
  }

  async function loadProfile(_preserveFilters = false) {
    const localProfile = readLocalProfile();
    let loadedFromDb = false;

    if (state.dbConnected && !state.staticMode) {
      const data = await apiGet('./api/profile.php');

      if (data && !data.static_mode && data.db_connected) {
        state.dbConnected = true;
        loadedFromDb = true;

        if (typeof data.authenticated === 'boolean') {
          state.authenticated = data.authenticated;
        }

        if (data.profile) {
          state.profile = {
            ...DEFAULT_PROFILE,
            ...data.profile,
            allergies: Array.isArray(data.profile.allergies) ? data.profile.allergies : [],
            appliances: Array.isArray(data.profile.appliances) ? data.profile.appliances : [],
          };
          if (state.authenticated) {
            const email = data.email || data.profile.email || (state.authUser && state.authUser.email) || '';
            state.authUser = {
              ...(state.authUser || {}),
              ...state.profile,
              email,
            };
          } else {
            state.authUser = null;
            writeLocalProfile(state.profile);
          }
        } else if (!state.authenticated) {
          state.authUser = null;
        }

        state.savedRecipes = Array.isArray(data.saved_recipes) ? data.saved_recipes : [];
        state.cookingHistory = Array.isArray(data.cooking_history) ? data.cooking_history : [];
      } else {
        state.dbConnected = false;
      }
    }

    if (!loadedFromDb) {
      state.authenticated = false;
      state.authUser = null;
      state.profile = localProfile || { ...DEFAULT_PROFILE };
      const dataset = await loadStaticDataset();
      const hydrated = hydrateLocalSavedAndHistory(dataset);
      state.savedRecipes = hydrated.savedRecipes;
      state.cookingHistory = hydrated.cookingHistory;
    }

    state.savedRecipeIds = new Set(state.savedRecipes.map((r) => Number(r.id)));
    syncSettingsFormFromProfile();
    renderProfileView();
  }

  async function toggleSaveRecipe(recipe) {
    const recipeId = Number(recipe.id);
    if (!recipeId) return;

    const currentlySaved = state.savedRecipeIds.has(recipeId);
    const nextSaved = !currentlySaved;

    if (nextSaved) {
      state.savedRecipeIds.add(recipeId);
      if (!state.savedRecipes.some((r) => Number(r.id) === recipeId)) {
        state.savedRecipes.unshift(recipe);
      }
    } else {
      state.savedRecipeIds.delete(recipeId);
      state.savedRecipes = state.savedRecipes.filter((r) => Number(r.id) !== recipeId);
    }

    renderHomeRecipes();
    if (state.activeView === 'results') renderResultsView();
    if (state.activeView === 'detail') renderRecipeDetail();
    renderProfileView();

    if (state.dbConnected && !state.staticMode) {
      const res = await apiPost('./api/profile.php', {
        action: 'toggle_save',
        recipe_id: recipeId,
        saved: nextSaved,
      });
      if (res && !res.static_mode && res.persisted) {
        await loadProfile();
        renderHomeRecipes();
        if (state.activeView === 'results') renderResultsView();
        if (state.activeView === 'detail') renderRecipeDetail();
        return;
      }
    }

    writeLocalSavedIds(state.savedRecipes.map((r) => Number(r.id)));
  }

  async function logCookedRecipe(recipe) {
    const recipeId = Number(recipe.id);
    if (!recipeId) return;

    state.detailCookedJustNow = true;
    state.cookingHistory.unshift({
      ...recipe,
      cooked_at: new Date().toISOString(),
    });
    if (state.cookingHistory.length > 50) {
      state.cookingHistory = state.cookingHistory.slice(0, 50);
    }
    renderRecipeDetail();
    renderProfileView();

    if (state.dbConnected && !state.staticMode) {
      const res = await apiPost('./api/profile.php', {
        action: 'log_cooked',
        recipe_id: recipeId,
      });
      if (res && !res.static_mode && res.persisted) {
        await loadProfile();
        return;
      }
    }

    writeLocalHistoryEntries(
      state.cookingHistory.map((item) => ({
        recipe_id: Number(item.id),
        cooked_at: item.cooked_at,
        note: item.note || null,
      }))
    );
  }

  function showRandomRecipeModal(r, meta = {}) {
    const spiceText = SPICE_LABELS[r.spice_level] || r.spice_level || 'เผ็ดกลาง';
    const matchTier = meta.matchTier || 'all';
    const poolSize = Number(meta.poolSize || 0);
    const hasFridgeSelection = state.selectedKeys.size > 0;
    const activeAllergies = getActiveAllergies();

    let badgeClass = 'neutral';
    let badgeText = '';
    let subHintText = '';

    if (hasFridgeSelection && matchTier === 'exact') {
      badgeClass = 'exact';
      badgeText = '🎯 ตรงวัตถุดิบในตู้เย็น 100%';
    } else if (hasFridgeSelection && matchTier === 'near') {
      badgeClass = 'near';
      const missingCount = Math.max(
        1,
        Number(r.missing_count) || (Array.isArray(r.missing_ingredients) ? r.missing_ingredients.length : 1)
      );
      badgeText = `💡 ใกล้เคียงตู้เย็น · ขาด ${missingCount} อย่าง`;
      subHintText = buildMissingHintText(r);
    } else {
      badgeClass = 'neutral';
      const fallbackPoolSize =
        poolSize > 0
          ? poolSize
          : (state.exactMatches.length ||
              (state.staticDataset && Array.isArray(state.staticDataset.recipes)
                ? state.staticDataset.recipes.length
                : 0));
      const basePoolLabel = fallbackPoolSize > 0
        ? `🎲 สุ่มจาก ${fallbackPoolSize} เมนูที่พร้อมทำ`
        : '🎲 สุ่มเมนูที่พร้อมทำ';
      badgeText = activeAllergies.length > 0
        ? `${basePoolLabel} · ปลอดอาหารแพ้`
        : basePoolLabel;
    }

    openModal(`
      <div class="modal-icon-circle" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="3.5" />
          <circle cx="9" cy="9" r="1.2" fill="currentColor" />
          <circle cx="15" cy="9" r="1.2" fill="currentColor" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
          <circle cx="9" cy="15" r="1.2" fill="currentColor" />
          <circle cx="15" cy="15" r="1.2" fill="currentColor" />
        </svg>
      </div>
      <div class="modal-context-badge ${badgeClass}">${escapeHtml(badgeText)}</div>
      <h3 class="modal-title">${escapeHtml(r.title_th)}</h3>
      <p class="modal-desc">⏱ ${Number(r.prep_minutes) || 0} นาที · 🔥 ${Number(r.calories) || 0} kcal · 🌶 ${escapeHtml(spiceText)}</p>
      ${subHintText ? `<p class="modal-sub-hint">💡 ${escapeHtml(subHintText)}</p>` : ''}
      <div class="modal-actions">
        <button type="button" class="btn-secondary-pill" data-action="reroll-random">สุ่มใหม่</button>
        <button type="button" class="btn-cta-green" data-action="open-random-detail">ดูสูตรนี้เลย →</button>
      </div>
    `);

    const rerollBtn = $('[data-action="reroll-random"]', $('#app-modal-body'));
    const openBtn = $('[data-action="open-random-detail"]', $('#app-modal-body'));
    if (rerollBtn) rerollBtn.addEventListener('click', handleRandomPick);
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        closeModal();
        openRecipeDetail(r.id, r);
      });
    }
  }

  async function handleRandomPick() {
    let data = null;

    if (state.dbConnected && !state.staticMode) {
      const params = buildRecipeFilterParams({ excludeId: state.lastRandomRecipeId });
      const qs = params.toString();
      data = await apiGet(qs ? `./api/random.php?${qs}` : './api/random.php');
      if (data && !data.static_mode && data.recipe) {
        state.lastRandomRecipeId = Number(data.recipe.id);
        showRandomRecipeModal(data.recipe, {
          matchTier: data.match_tier || 'all',
          poolSize: Number(data.pool_size || 0),
        });
        return;
      }
      if (data && !data.static_mode && data.db_connected) {
        const dbMessage = data.message || 'ยังไม่มีสูตรอาหารในฐานข้อมูล MySQL สำหรับสุ่ม เมื่อเพิ่มข้อมูลสูตรอาหารแล้ว ระบบจะสุ่มเมนูเด็ดให้ทันที';
        openModal(`
          <div class="modal-icon-circle" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="3.5" />
              <circle cx="9" cy="9" r="1.2" fill="currentColor" />
              <circle cx="15" cy="9" r="1.2" fill="currentColor" />
              <circle cx="12" cy="12" r="1.2" fill="currentColor" />
              <circle cx="9" cy="15" r="1.2" fill="currentColor" />
              <circle cx="15" cy="15" r="1.2" fill="currentColor" />
            </svg>
          </div>
          <h3 class="modal-title">ยังไม่มีเมนูให้สุ่มในตอนนี้</h3>
          <p class="modal-desc">${escapeHtml(dbMessage)}</p>
          <div class="modal-actions">
            <button type="button" class="btn-secondary-pill" data-action="close-modal">ปิด</button>
            <button type="button" class="btn-cta-green" data-action="modal-go-fridge">เปิดตู้เย็นฉัน</button>
          </div>
        `);
        return;
      }
      state.dbConnected = false;
    }

    const dataset = await loadStaticDataset();
    const allRecipes = Array.isArray(dataset.recipes) ? dataset.recipes : [];
    const excludedSlugs = getExcludedAllergenSlugs(state.profile.allergies);
    const allergySafeRecipes = allRecipes.filter((r) => !recipeHasExcludedAllergen(r, excludedSlugs));

    const hasFridgeOrFilters =
      state.selectedKeys.size > 0 ||
      state.spice !== 'all' ||
      state.appliances.size > 0 ||
      state.strictPantry ||
      state.maxTime !== 'all' ||
      state.query.trim() !== '';

    const matched = matchStaticRecipes(allRecipes);
    const exactPool = matched.exactMatches;
    const nearPool = matched.nearMatches;

    let pool = [];
    let matchTier = 'all';

    if (hasFridgeOrFilters && exactPool.length > 0) {
      pool = exactPool;
      matchTier = 'exact';
    } else if (nearPool.length > 0) {
      pool = nearPool;
      matchTier = 'near';
    } else {
      pool = allergySafeRecipes;
      matchTier = 'all';
    }

    if (pool.length > 0) {
      const picked = pickRandomFromPool(pool, state.lastRandomRecipeId);
      if (picked) {
        state.lastRandomRecipeId = Number(picked.id);
        showRandomRecipeModal(picked, { matchTier, poolSize: pool.length });
        return;
      }
    }

    const message = (data && data.message)
      ? data.message
      : getActiveAllergies().length > 0
        ? 'ไม่พบเมนูที่ตรงตามเงื่อนไขอาหารที่แพ้ ลองปรับรายการอาหารที่แพ้ในหน้าโปรไฟล์ › ตั้งค่า'
        : 'ยังไม่มีสูตรอาหารสำหรับสุ่มในขณะนี้ สามารถเลือกวัตถุดิบ 3D ทั้ง 48 ชิ้นในหน้าตู้เย็นฉันได้ทันที';

    openModal(`
      <div class="modal-icon-circle" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="3.5" />
          <circle cx="9" cy="9" r="1.2" fill="currentColor" />
          <circle cx="15" cy="9" r="1.2" fill="currentColor" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
          <circle cx="9" cy="15" r="1.2" fill="currentColor" />
          <circle cx="15" cy="15" r="1.2" fill="currentColor" />
        </svg>
      </div>
      <h3 class="modal-title">ยังไม่มีเมนูให้สุ่มในตอนนี้</h3>
      <p class="modal-desc">${escapeHtml(message)}</p>
      <div class="modal-actions">
        <button type="button" class="btn-secondary-pill" data-action="close-modal">ปิด</button>
        <button type="button" class="btn-cta-green" data-action="modal-go-fridge">เปิดตู้เย็นฉัน</button>
      </div>
    `);
  }

  function openScanFridgeModal() {
    openModal(`
      <div class="modal-icon-circle green" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="6" width="18" height="13" rx="3" />
          <circle cx="12" cy="12.5" r="3" />
          <path d="M8.5 6l1.3-2h4.4l1.3 2" />
        </svg>
      </div>
      <h3 class="modal-title">สแกนตู้เย็นด้วยกล้อง</h3>
      <p class="modal-desc">ฟีเจอร์สแกนวัตถุดิบจากภาพถ่ายเตรียมโครงสร้างไว้พร้อมเชื่อมต่อโมดูล AI ในเวอร์ชันถัดไป ระหว่างนี้สามารถแตะเลือกอีโมจิวัตถุดิบ 3D ทั้ง 48 ชิ้นได้ทันที</p>
      <div class="modal-actions">
        <button type="button" class="btn-secondary-pill" data-action="close-modal">ปิด</button>
        <button type="button" class="btn-cta-green" data-action="modal-go-fridge">เลือกวัตถุดิบ 3D</button>
      </div>
    `);
  }

  // ---------------------------------------------------------------------------
  // Event Binding
  // ---------------------------------------------------------------------------

  function bindEvents() {
    // Bottom Navigation
    $$('.bottom-nav .nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.nav) switchView(btn.dataset.nav);
      });
    });

    // Home actions
    const addFridgeBtn = $('#btn-home-add-fridge');
    if (addFridgeBtn) {
      addFridgeBtn.addEventListener('click', () => switchView('fridge'));
    }

    const searchInput = $('#home-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        clearTimeout(state.searchDebounceTimer);
        state.searchDebounceTimer = setTimeout(() => {
          loadRecipes();
        }, 240);
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          clearTimeout(state.searchDebounceTimer);
          loadRecipes().then(() => switchView('results'));
        }
      });
    }

    const scanBtn = $('#btn-scan-fridge');
    if (scanBtn) {
      scanBtn.addEventListener('click', openScanFridgeModal);
    }

    const randomBtn = $('#btn-home-random');
    if (randomBtn) {
      randomBtn.addEventListener('click', handleRandomPick);
    }

    const seeAllBtn = $('#btn-home-see-all');
    if (seeAllBtn) {
      seeAllBtn.addEventListener('click', () => switchView('results'));
    }

    // Fridge actions
    const clearBtn = $('#btn-fridge-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.selectedKeys.clear();
        syncEmojiTileStates();
        renderFridgeSelectedTray();
        renderFridgePreview();
        renderResultsActiveFilters();
        loadRecipes();
      });
    }

    $$('#filter-appliance .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.appliance || '';
        if (!val || val === 'all') return;
        if (state.appliances.has(val)) {
          state.appliances.delete(val);
        } else {
          state.appliances.add(val);
        }
        syncCookingFilterPills();
        renderResultsActiveFilters();
        loadRecipes();
      });
    });

    $$('#filter-spice .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.spice || 'all';
        state.spice = state.spice === val ? 'all' : val;
        syncCookingFilterPills();
        renderResultsActiveFilters();
        loadRecipes();
      });
    });

    $$('#filter-time .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.time || 'all';
        state.maxTime = (state.maxTime === val && val !== 'all') ? 'all' : val;
        syncCookingFilterPills();
        renderResultsActiveFilters();
        loadRecipes();
      });
    });

    const fridgeSubmitBtn = $('#btn-fridge-submit');
    if (fridgeSubmitBtn) {
      fridgeSubmitBtn.addEventListener('click', () => switchView('results'));
    }

    // Results actions
    const resultsBackBtn = $('#btn-results-back');
    if (resultsBackBtn) {
      resultsBackBtn.addEventListener('click', () => switchView('home'));
    }

    const resultsEditFridgeBtn = $('#btn-results-edit-fridge');
    if (resultsEditFridgeBtn) {
      resultsEditFridgeBtn.addEventListener('click', () => switchView('fridge'));
    }

    $$('#results-sort-bar .sort-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSort = btn.dataset.sort || 'match';
        if (state.sort === nextSort) return;
        state.sort = nextSort;
        syncSortBar();
        loadRecipes();
      });
    });

    // Recipe Detail delegated events (works for both fallback #btn-detail-back and dynamic render)
    const detailContainer = $('#detail-content');
    if (detailContainer) {
      detailContainer.addEventListener('click', (e) => {
        const backBtn = e.target.closest('#btn-detail-back');
        if (backBtn) {
          switchView(state.previousView || 'home');
          return;
        }

        const actionEl = e.target.closest('[data-detail-action]');
        if (!actionEl || !state.currentDetail) return;

        const action = actionEl.dataset.detailAction;
        if (action === 'toggle-save') {
          toggleSaveRecipe(state.currentDetail);
        } else if (action === 'serving-minus') {
          if (state.currentServings > 1) {
            state.currentServings -= 1;
            renderRecipeDetail();
          }
        } else if (action === 'serving-plus') {
          if (state.currentServings < 12) {
            state.currentServings += 1;
            renderRecipeDetail();
          }
        } else if (action === 'log-cooked') {
          logCookedRecipe(state.currentDetail);
        } else if (action === 'copy-ingredients') {
          handleCopyRecipeIngredients(state.currentDetail);
        } else if (action === 'share-recipe') {
          handleShareRecipe(state.currentDetail);
        }
      });
    }

    // Profile actions
    const profileSettingsTopBtn = $('#btn-profile-settings-top');
    if (profileSettingsTopBtn) {
      profileSettingsTopBtn.addEventListener('click', () => switchProfileSubtab('settings'));
    }

    $$('#profile-subtabs .seg-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.subtab) switchProfileSubtab(btn.dataset.subtab);
      });
    });

    const openSettingsCardBtn = $('#btn-open-settings-card');
    if (openSettingsCardBtn) {
      openSettingsCardBtn.addEventListener('click', () => switchProfileSubtab('settings'));
    }

    // Settings Form Submit
    const settingsForm = $('#settings-form');
    if (settingsForm) {
      settingsForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const feedback = $('#settings-feedback');
        const displayName = ($('#setting-name')?.value || '').trim() || DEFAULT_PROFILE.display_name;
        const defaultSpice = $('#setting-spice')?.value || 'medium';
        const allergies = $$('input[name="allergy"]:checked').map((el) => el.value);
        const appliances = $$('input[name="appliance"]:checked').map((el) => el.value);

        const payload = {
          action: 'update_settings',
          display_name: displayName,
          default_spice: defaultSpice,
          allergies,
          appliances,
        };

        let nextProfile = {
          id: state.profile.id || 1,
          email: state.profile.email || (state.authUser && state.authUser.email) || undefined,
          display_name: displayName,
          default_spice: defaultSpice,
          allergies,
          appliances,
        };
        let message = 'บันทึกโปรไฟล์และอัปเดตตัวกรองอาหารที่แพ้เรียบร้อยแล้ว';

        const res = await apiPost('./api/profile.php', payload);
        if (res && res.static_mode) {
          message = 'บันทึกโปรไฟล์และอัปเดตตัวกรองอาหารที่แพ้ไว้ในเครื่องแล้ว (โหมดพรีวิวบนเบราว์เซอร์)';
        } else {
          if (res && res.profile) {
            nextProfile = {
              ...nextProfile,
              ...res.profile,
              allergies: Array.isArray(res.profile.allergies) ? res.profile.allergies : allergies,
              appliances: Array.isArray(res.profile.appliances) ? res.profile.appliances : appliances,
            };
          }
          if (res && res.persisted) {
            message = 'บันทึกโปรไฟล์และอัปเดตตัวกรองอาหารที่แพ้เรียบร้อยแล้ว';
          } else if (res && res.message) {
            message = `${res.message} · อัปเดตตัวกรองอาหารที่แพ้แล้ว`;
          }
        }

        state.profile = nextProfile;
        if (state.authenticated && state.authUser) {
          state.authUser = {
            ...state.authUser,
            display_name: nextProfile.display_name,
          };
        } else {
          writeLocalProfile(nextProfile);
        }
        state.lastRandomRecipeId = null;
        syncSettingsFormFromProfile();
        renderProfileView();
        renderResultsActiveFilters();
        await loadRecipes();

        if (feedback) {
          feedback.textContent = message;
        }
      });
    }

    // Modal close & delegated actions
    const modalCloseBtn = $('#btn-modal-close');
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }

    const modalBackdrop = $('#app-modal');
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
          closeModal();
          return;
        }
        const actionEl = e.target.closest('[data-action]');
        if (!actionEl) return;
        const action = actionEl.dataset.action;
        if (action === 'close-modal') {
          closeModal();
        } else if (action === 'modal-go-fridge') {
          closeModal();
          switchView('fridge');
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = $('#app-modal');
        if (modal && !modal.hidden) closeModal();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Bootstrap
  // ---------------------------------------------------------------------------

  async function init() {
    bindEvents();
    syncCookingFilterPills();
    syncSortBar();
    await loadIngredients();
    await loadAuthSession();
    await loadProfile(false);
    await loadRecipes();
  }

  init().catch(() => {
    // Prevent any unexpected unhandled rejection during bootstrap
  });
})();
