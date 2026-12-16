(() => {
  const state = {
    activeTab: 'discover',
    profileSubTab: 'saved',
    ingredients: [],
    iconsReady: [],
    selectedIds: new Set(),
    spice: 'all',
    appliance: 'all',
    query: '',
    exactMatches: [],
    nearMatches: [],
    profile: {
      display_name: 'เชฟประจำบ้าน',
      default_spice: 'all',
      appliances: ['pan', 'airfryer', 'microwave'],
    },
    savedRecipes: [],
    cookingHistory: [],
    dbConnected: false,
  };

  const CATEGORY_LABELS = {
    meat: 'เนื้อสัตว์และอาหารทะเล',
    veg: 'ผักและสมุนไพรไทย',
    egg_tofu: 'ไข่ เต้าหู้ และเส้น',
    pantry: 'เครื่องปรุงติดครัวไทย',
  };

  const SPICE_LABELS = {
    none: 'ไม่เผ็ด',
    mild: 'เผ็ดน้อย',
    medium: 'เผ็ดกลาง',
    hot: 'เผ็ดมาก',
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  async function apiGet(url) {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    return res.json();
  }

  async function apiPost(url, body) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    return res.json();
  }

  function updateCounts() {
    const count = state.selectedIds.size;
    $('#mobile-fridge-count').textContent = String(count);
    $('#side-fridge-count').textContent = String(count);
    $('#fridge-selected-count').textContent = String(count);
  }

  function switchTab(tab) {
    state.activeTab = tab;
    $$('.tab-panel').forEach((el) => el.classList.toggle('active', el.id === `tab-${tab}`));
    $$('.bottom-nav-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
    $$('.side-nav-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
  }

  function switchProfileSubtab(sub) {
    state.profileSubTab = sub;
    $$('.subtab-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.subtab === sub));
    $$('.subtab-panel').forEach((el) => el.classList.toggle('active', el.id === `subtab-${sub}`));
  }

  function createEmojiTile(ing) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'emoji-tile' + (state.selectedIds.has(Number(ing.id)) ? ' selected' : '');
    btn.title = ing.name_th;
    btn.setAttribute('aria-label', ing.name_th);

    const img = document.createElement('img');
    img.src = ing.icon_path || `./assets/icons-3d/${ing.slug}.png`;
    img.alt = ing.name_th;
    btn.appendChild(img);

    btn.addEventListener('click', () => {
      const id = Number(ing.id);
      if (state.selectedIds.has(id)) {
        state.selectedIds.delete(id);
      } else {
        state.selectedIds.add(id);
      }
      updateCounts();
      renderIngredientPickers();
      loadRecipes();
    });

    return btn;
  }

  function renderIngredientPickers() {
    const mobileQuick = $('#mobile-quick-ingredients');
    const ipadQuick = $('#ipad-quick-ingredients');
    const categoriesBox = $('#fridge-categories-container');

    mobileQuick.innerHTML = '';
    ipadQuick.innerHTML = '';
    categoriesBox.innerHTML = '';

    if (state.ingredients.length === 0) {
      const emptyHtml = `
        <div class="empty-card">
          <div class="empty-ico">🧊</div>
          <h4>ยังไม่มีข้อมูลวัตถุดิบในฐานข้อมูล</h4>
          <p>พร้อมรับข้อมูลจาก MySQL แล้ว (ดูคลังอีโมจิ 3D ด้านล่างที่เตรียมไว้ 22 ชิ้นได้เลย)</p>
        </div>
      `;
      mobileQuick.innerHTML = '<div class="muted small">ยังไม่มีวัตถุดิบใน MySQL — รอนำเข้าข้อมูล</div>';
      ipadQuick.innerHTML = '<div class="muted small">ยังไม่มีวัตถุดิบใน MySQL</div>';
      categoriesBox.innerHTML = emptyHtml;
      return;
    }

    state.ingredients.slice(0, 10).forEach((ing) => mobileQuick.appendChild(createEmojiTile(ing)));
    state.ingredients.forEach((ing) => ipadQuick.appendChild(createEmojiTile(ing)));

    const grouped = {};
    state.ingredients.forEach((ing) => {
      const cat = ing.category_slug || 'other';
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(ing);
    });

    Object.entries(grouped).forEach(([catSlug, list]) => {
      const card = document.createElement('div');
      card.className = 'cat-card';
      const title = document.createElement('h3');
      title.style.margin = '0 0 10px';
      title.style.fontSize = '14.5px';
      title.textContent = CATEGORY_LABELS[catSlug] || catSlug;
      card.appendChild(title);

      const grid = document.createElement('div');
      grid.className = 'emoji-grid';
      list.forEach((ing) => grid.appendChild(createEmojiTile(ing)));
      card.appendChild(grid);
      categoriesBox.appendChild(card);
    });
  }

  const ICON_THAI_LABELS = {
    minced_pork: 'หมูสับ',
    chicken: 'ไก่',
    shrimp: 'กุ้ง',
    fish: 'ปลา',
    squid: 'หมึก',
    egg: 'ไข่ไก่',
    basil: 'ใบกะเพรา',
    garlic: 'กระเทียม',
    chili: 'พริกขี้หนู',
    kale: 'คะน้า',
    lime: 'มะนาว',
    shallot: 'หอมแดง',
    tomato: 'มะเขือเทศ',
    tofu: 'เต้าหู้ไข่',
    noodles: 'เส้น/วุ้นเส้น',
    fish_sauce: 'น้ำปลา',
    curry_paste: 'พริกแกง',
    coconut_milk: 'กะทิ',
    oyster_sauce: 'ซอสหอย',
    oil: 'น้ำมันพืช',
    palm_sugar: 'น้ำตาลปี๊บ',
    lemongrass: 'ข่า/ตะไคร้',
  };

  function renderReadyIconsShowcase() {
    const box = $('#ready-icons-showcase');
    box.innerHTML = '';
    const entries = Array.isArray(state.iconsReady)
      ? state.iconsReady.map((item) => [item.id, `./assets/icons-3d/${item.file}`])
      : Object.entries(state.iconsReady || {});

    entries.forEach(([id, relPath]) => {
      const label = ICON_THAI_LABELS[id] || id;
      const src = relPath.startsWith('./') || relPath.startsWith('/') ? relPath : `./${relPath}`;
      const tile = document.createElement('div');
      tile.className = 'emoji-tile showcase-item';
      tile.title = label;
      tile.innerHTML = `
        <img src="${src}" alt="${label}" />
        <span class="tile-label">${label}</span>
      `;
      box.appendChild(tile);
    });
  }

  function renderRecipeCards(container, list, isNear) {
    container.innerHTML = '';
    if (!list || list.length === 0) {
      container.innerHTML = `
        <div class="empty-card">
          <div class="empty-ico">${isNear ? '✨' : '🍲'}</div>
          <h4>${isNear ? 'ยังไม่มีเมนูแนะนำเพิ่มเติม' : 'ยังไม่มีเมนูอาหารในฐานข้อมูล'}</h4>
          <p>${
            state.dbConnected
              ? 'เมื่อเพิ่มข้อมูลสูตรอาหารลงตาราง recipes ใน MySQL แล้ว เมนูจะแสดงที่นี่ทันที'
              : 'พร้อมเชื่อมต่อ MySQL (นำเข้า database/schema.sql และเพิ่มข้อมูลเมนูอาหารได้เลย)'
          }</p>
        </div>
      `;
      return;
    }

    list.forEach((r) => {
      const card = document.createElement('article');
      card.className = 'recipe-card';
      const badgeText = isNear
        ? `ขาด ${r.missing_count} อย่าง (${r.match_percent}%)`
        : `${r.match_percent ?? 100}% ตรงวัตถุดิบ`;

      const subTip = isNear && r.substitutions && r.substitutions.length > 0
        ? `<div class="sub-tip">💡 ใช้แทนได้: ${r.substitutions[0]}</div>`
        : '';

      card.innerHTML = `
        <div class="recipe-thumb">
          <img src="${r.image_url || './assets/icons-3d/minced_pork.png'}" alt="${r.title_th}" />
          <span class="match-badge ${isNear ? 'near' : ''}">${badgeText}</span>
        </div>
        <div class="recipe-body">
          <h4>${r.title_th}</h4>
          <div class="recipe-meta">
            <span>⏱ ${r.prep_minutes} นาที</span>
            <span>🔥 ${r.calories} kcal</span>
            <span>🌶️ ${SPICE_LABELS[r.spice_level] || r.spice_level}</span>
          </div>
          ${subTip}
        </div>
      `;
      card.addEventListener('click', () => openRecipeModal(r.id));
      container.appendChild(card);
    });
  }

  async function loadRecipes() {
    const params = new URLSearchParams();
    if (state.selectedIds.size > 0) {
      params.set('ingredients', Array.from(state.selectedIds).join(','));
    }
    if (state.spice !== 'all') params.set('spice', state.spice);
    if (state.appliance !== 'all') params.set('appliance', state.appliance);
    if (state.query.trim()) params.set('q', state.query.trim());

    const data = await apiGet(`./api/recipes.php?${params.toString()}`);
    state.dbConnected = Boolean(data.db_connected);
    state.exactMatches = data.exact_matches || [];
    state.nearMatches = data.near_matches || [];

    $('#exact-count').textContent = `${state.exactMatches.length} เมนู`;
    $('#near-count').textContent = `${state.nearMatches.length} เมนู`;

    renderRecipeCards($('#exact-recipes-grid'), state.exactMatches, false);
    renderRecipeCards($('#near-recipes-grid'), state.nearMatches, true);
  }

  async function openRecipeModal(recipeId) {
    const data = await apiGet(`./api/recipes.php?id=${recipeId}`);
    if (!data.recipe) return;
    const r = data.recipe;
    const modal = $('#recipe-modal');
    const body = $('#modal-body');

    const ingsHtml = (r.ingredients || [])
      .map((ing) => {
        const have = state.selectedIds.has(Number(ing.id));
        const sub = ing.substitute_note ? ` · ใช้แทนได้: ${ing.substitute_note}` : '';
        return `
          <li style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
            <img src="${ing.icon_path || `./assets/icons-3d/${ing.slug}.png`}" alt="" style="width:22px;height:22px;object-fit:contain;" />
            <span>${ing.name_th} (${ing.amount_text || '-'})</span>
            <span style="margin-left:auto;font-size:12px;color:${have ? 'var(--primary)' : 'var(--accent)'};">
              ${have ? '✓ มีแล้ว' : 'ขาด'}${sub}
            </span>
          </li>
        `;
      })
      .join('');

    const stepsHtml = (r.steps || [])
      .map((step, idx) => `<li style="margin-bottom:8px;"><strong>ขั้นตอนที่ ${idx + 1}:</strong> ${step}</li>`)
      .join('');

    body.innerHTML = `
      <h2 id="modal-title" style="margin:0 0 8px;">${r.title_th}</h2>
      <p class="muted" style="margin-bottom:12px;">⏱ ${r.prep_minutes} นาที · 🔥 ${r.calories} kcal · ${SPICE_LABELS[r.spice_level] || r.spice_level}</p>
      <h3 style="font-size:15px;">วัตถุดิบ</h3>
      <ul style="list-style:none;padding:0;margin:0 0 14px;">${ingsHtml}</ul>
      <h3 style="font-size:15px;">วิธีทำ</h3>
      <ol style="padding-left:18px;margin:0 0 16px;">${stepsHtml}</ol>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn-outline" id="modal-save-btn" type="button">บันทึกสูตรนี้</button>
        <button class="btn-primary" id="modal-cooked-btn" type="button">บันทึกว่าทำเมนูนี้แล้ว ✓</button>
      </div>
    `;

    $('#modal-save-btn').onclick = async () => {
      await apiPost('./api/profile.php', { action: 'toggle_save', recipe_id: r.id });
      loadProfile();
    };
    $('#modal-cooked-btn').onclick = async () => {
      await apiPost('./api/profile.php', { action: 'log_cooked', recipe_id: r.id });
      loadProfile();
      modal.hidden = true;
    };

    modal.hidden = false;
  }

  async function handleRandomPick() {
    const data = await apiGet('./api/random.php');
    if (data.recipe) {
      openRecipeModal(data.recipe.id);
      return;
    }
    const modal = $('#recipe-modal');
    $('#modal-body').innerHTML = `
      <div class="empty-card" style="border:none;">
        <div class="empty-ico">🎲</div>
        <h4>ยังไม่มีเมนูในฐานข้อมูลให้สุ่ม</h4>
        <p>${data.message || 'เมื่อนำเข้าสูตรอาหารลง MySQL แล้ว ปุ่มสุ่มเมนูจะเลือกเมนูเด็ดให้ทันทีครับ'}</p>
      </div>
    `;
    modal.hidden = false;
  }

  async function loadProfile() {
    const data = await apiGet('./api/profile.php');
    if (data.profile) {
      state.profile = data.profile;
      $('#profile-name').textContent = data.profile.display_name || 'เชฟประจำบ้าน';
      $('#setting-name').value = data.profile.display_name || 'เชฟประจำบ้าน';
      $('#setting-spice').value = data.profile.default_spice || 'all';
    }
    state.savedRecipes = data.saved_recipes || [];
    state.cookingHistory = data.cooking_history || [];
    $('#profile-stats').textContent = `บันทึก ${state.savedRecipes.length} สูตร · เคยทำแล้ว ${state.cookingHistory.length} เมนู`;

    const savedBox = $('#saved-recipes-grid');
    if (state.savedRecipes.length === 0) {
      savedBox.innerHTML = `<div class="empty-card"><div class="empty-ico">🔖</div><h4>ยังไม่มีสูตรที่บันทึกไว้</h4><p>เมื่อมีเมนูอาหารในระบบ คุณสามารถกดบันทึกสูตรโปรดไว้ที่นี่ได้</p></div>`;
    } else {
      renderRecipeCards(savedBox, state.savedRecipes, false);
    }

    const histBox = $('#history-recipes-grid');
    if (state.cookingHistory.length === 0) {
      histBox.innerHTML = `<div class="empty-card"><div class="empty-ico">🍳</div><h4>ยังไม่มีประวัติสูตรที่เคยทำ</h4><p>เมนูที่คุณกด “บันทึกว่าทำเมนูนี้แล้ว ✓” จะถูกเก็บไว้ที่นี่</p></div>`;
    } else {
      renderRecipeCards(histBox, state.cookingHistory, false);
    }
  }

  function bindEvents() {
    $$('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    $$('[data-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => switchProfileSubtab(btn.dataset.subtab));
    });

    $('#goto-fridge-btn').addEventListener('click', () => switchTab('fridge'));
    $('#apply-fridge-btn').addEventListener('click', () => switchTab('discover'));
    $('#mobile-settings-shortcut').addEventListener('click', () => {
      switchTab('profile');
      switchProfileSubtab('settings');
    });

    const clearSelection = () => {
      state.selectedIds.clear();
      updateCounts();
      renderIngredientPickers();
      loadRecipes();
    };
    $('#clear-fridge-btn').addEventListener('click', clearSelection);
    $('#ipad-clear-btn').addEventListener('click', clearSelection);

    $('#search-input').addEventListener('input', (e) => {
      state.query = e.target.value;
      loadRecipes();
    });

    $$('#spice-filters .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#spice-filters .chip').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        state.spice = btn.dataset.spice;
        loadRecipes();
      });
    });

    $$('#appliance-filters .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#appliance-filters .chip').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        state.appliance = btn.dataset.appliance;
        loadRecipes();
      });
    });

    $('#mobile-random-btn').addEventListener('click', handleRandomPick);
    $('#side-random-btn').addEventListener('click', handleRandomPick);
    $('#modal-close-btn').addEventListener('click', () => { $('#recipe-modal').hidden = true; });
    $('#recipe-modal').addEventListener('click', (e) => {
      if (e.target.id === 'recipe-modal') $('#recipe-modal').hidden = true;
    });

    $('#settings-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const appliances = $$('input[name="appliance"]:checked').map((el) => el.value);
      const res = await apiPost('./api/profile.php', {
        action: 'update_settings',
        display_name: $('#setting-name').value,
        default_spice: $('#setting-spice').value,
        appliances,
        allergies: [],
      });
      $('#settings-feedback').textContent = res.ok ? 'บันทึกการตั้งค่าเรียบร้อย' : (res.error || 'บันทึกไม่สำเร็จ');
      loadProfile();
    });
  }

  async function init() {
    bindEvents();
    try {
      const ingData = await apiGet('./api/ingredients.php');
      state.dbConnected = Boolean(ingData.db_connected);
      state.ingredients = ingData.ingredients || [];
      state.iconsReady = ingData.icons_ready || [];
      $('#db-status-text').textContent = state.dbConnected
        ? 'เชื่อมต่อ MySQL แล้ว · พร้อมใช้งาน'
        : 'โหมดรอเชื่อมต่อ MySQL (คลังอีโมจิ 3D พร้อมแล้ว)';
    } catch {
      $('#db-status-text').textContent = 'ไม่สามารถเรียก API ได้';
    }
    updateCounts();
    renderIngredientPickers();
    renderReadyIconsShowcase();
    await Promise.all([loadRecipes(), loadProfile()]);
  }

  init();
})();
