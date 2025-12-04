// ---------- Data ----------
const PRODUCTS = [
  // Men
  {id:'m1', name:'Кроссовки Runner X', price:129, cat:'men_shoes', img:'https://picsum.photos/seed/m1/600'},
  {id:'m2', name:'Парка Arctic', price:199, cat:'men_outerwear', img:'https://picsum.photos/seed/m2/600'},
  {id:'m3', name:'Джинсы Slim', price:89, cat:'men_pants', img:'https://picsum.photos/seed/m3/600'},
  {id:'m4', name:'Часы Quartz', price:149, cat:'men_accessories', img:'https://picsum.photos/seed/m4/600'},
  // Women
  {id:'w1', name:'Ботинки Grace', price:139, cat:'women_shoes', img:'https://picsum.photos/seed/w1/600'},
  {id:'w2', name:'Пальто Soft', price:229, cat:'women_outerwear', img:'https://picsum.photos/seed/w2/600'},
  {id:'w3', name:'Брюки Flow', price:99, cat:'women_pants', img:'https://picsum.photos/seed/w3/600'},
  {id:'w4', name:'Сумка Mini', price:119, cat:'women_accessories', img:'https://picsum.photos/seed/w4/600'},
  // Gadgets
  {id:'g1', name:'Наушники AirBeat', price:159, cat:'gadgets', img:'https://picsum.photos/seed/g1/600'},
  {id:'g2', name:'Смарт-часы Pulse', price:219, cat:'gadgets', img:'https://picsum.photos/seed/g2/600'},
  // Decor
  {id:'d1', name:'Лампа Loft', price:79, cat:'decor', img:'https://picsum.photos/seed/d1/600'},
  {id:'d2', name:'Постер Abstract', price:29, cat:'decor', img:'https://picsum.photos/seed/d2/600'},
  // Fitness
  {id:'f1', name:'Коврик Yoga Pro', price:59, cat:'fitness', img:'https://picsum.photos/seed/f1/600'},
  {id:'f2', name:'Гантели 2×5 кг', price:89, cat:'fitness', img:'https://picsum.photos/seed/f2/600'},
];

const CAT_TITLES = {
  all: 'Все товары',
  men: 'Мужская одежда',
  men_shoes: 'Мужская одежда · Обувь',
  men_outerwear: 'Мужская одежда · Верхняя одежда',
  men_pants: 'Мужская одежда · Штаны',
  men_accessories: 'Мужская одежда · Аксессуары',
  women: 'Женская одежда',
  women_shoes: 'Женская одежда · Обувь',
  women_outerwear: 'Женская одежда · Верхняя одежда',
  women_pants: 'Женская одежда · Штаны',
  women_accessories: 'Женская одежда · Аксессуары',
  gadgets: 'Гаджеты',
  decor: 'Декор',
  fitness: 'Фитнес товары',
};

// ---------- State helpers ----------
const ls = {
  get(key, fallback){ try{ return JSON.parse(localStorage.getItem(key)) ?? fallback }catch{ return fallback }},
  set(key, val){ localStorage.setItem(key, JSON.stringify(val)) }
};
const FAVORITES_KEY = 'kylon:favorites';
const USER_KEY = 'kylon:user';
const ADDRESS_KEY = 'kylon:address';

function getFavorites(){ return new Set(ls.get(FAVORITES_KEY, [])) }
function setFavorites(set){ ls.set(FAVORITES_KEY, Array.from(set)) }

function getUser(){ return ls.get(USER_KEY, null) }
function setUser(u){ ls.set(USER_KEY, u); updateUserLabel() }
function getAddress(){ return ls.get(ADDRESS_KEY, '') }
function setAddress(a){ ls.set(ADDRESS_KEY, a) }

// ---------- Render products ----------
const grid = document.getElementById('productGrid');
const sectionTitle = document.getElementById('currentSection');

function filteredProducts(filter){
  if(!filter || filter==='all') return PRODUCTS;
  if(filter==='men') return PRODUCTS.filter(p=>p.cat.startsWith('men_'));
  if(filter==='women') return PRODUCTS.filter(p=>p.cat.startsWith('women_'));
  return PRODUCTS.filter(p=>p.cat===filter);
}

function renderProducts(filter='all', search=''){
  const favs = getFavorites();
  const items = filteredProducts(filter).filter(p => p.name.toLowerCase().includes(search.toLowerCase().trim()));
  sectionTitle.textContent = CAT_TITLES[filter ?? 'all'];
  grid.innerHTML = items.map(p => `
    <div class="card" data-id="${p.id}">
      <div class="thumb"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <div class="card-body">
        <div class="name">${p.name}</div>
        <div class="row">
          <div class="price">${p.price} BYN</div>
          <button class="heart ${favs.has(p.id) ? 'active' : ''}" aria-label="В избранное" data-heart="${p.id}">
            <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.35-9.5-8.14C1.4 9.35 3.31 7 6 7c1.71 0 3.41.89 4 2.5C10.59 7.89 12.29 7 14 7c2.69 0 4.6 2.35 3.5 5.86C19.5 16.65 12 21 12 21z"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Initial render
let currentFilter = 'all';
renderProducts(currentFilter);

// ---------- Heart toggle ----------
grid.addEventListener('click', (e)=>{
  const btn = e.target.closest('[data-heart]');
  if(!btn) return;
  const id = btn.getAttribute('data-heart');
  const favs = getFavorites();
  if(favs.has(id)) favs.delete(id); else favs.add(id);
  setFavorites(favs);
  btn.classList.toggle('active');
});

// ---------- Catalog sidebar ----------
const sidebar = document.getElementById('sidebar');
const sidebarBackdrop = document.getElementById('sidebarBackdrop');
const openSidebarBtn = document.getElementById('openSidebar');

function openSidebar(){ sidebar.classList.add('open'); sidebarBackdrop.classList.add('show') }
function closeSidebar(){ sidebar.classList.remove('open'); sidebarBackdrop.classList.remove('show') }

openSidebarBtn.addEventListener('click', openSidebar);
sidebarBackdrop.addEventListener('click', closeSidebar);

// expand/collapse subgroups and filter
sidebar.addEventListener('click', (e)=>{
  const toggler = e.target.closest('.toggle-sub');
  if(toggler){
    const parent = toggler.closest('.cat-item');
    const sub = parent.querySelector('.sub');
    sub.classList.toggle('show');
    return;
  }
  const btn = e.target.closest('button[data-filter]');
  if(btn){
    const filter = btn.getAttribute('data-filter');
    currentFilter = filter;
    renderProducts(filter, document.getElementById('searchInput').value);
    closeSidebar();
    window.scrollTo({top:0, behavior:'smooth'});
  }
});

// ---------- Search ----------
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
function doSearch(){ renderProducts(currentFilter, searchInput.value) }
searchBtn.addEventListener('click', doSearch);
searchInput.addEventListener('input', doSearch);

// ---------- Profile modal / auth ----------
const profileBtn = document.getElementById('profileBtn');
const modal = document.getElementById('profileModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalBtn = document.getElementById('closeModal');
const modalContent = document.getElementById('modalContent');
const userNameLabel = document.getElementById('userNameLabel');

function updateUserLabel(){
  const u = getUser();
  userNameLabel.textContent = u ? u.name : '';
}

function openModal(){
  const u = getUser();
  modal.classList.add('show');
  modalBackdrop.classList.add('show');
  if(!u){
    modalContent.innerHTML = `
      <div class="input">
        <label>Телефон или e‑mail</label>
        <input type="text" id="loginId" placeholder="+375..." />
      </div>
      <div class="input">
        <label>Пароль</label>
        <input type="password" id="loginPwd" placeholder="••••••••" />
      </div>
      <div class="btn-row">
        <button class="btn" id="doLogin">Войти</button>
        <button class="btn" id="showReg">Зарегистрироваться</button>
      </div>
      <div id="regBlock" style="display:none;margin-top:10px">
        <div class="input">
          <label>Имя</label>
          <input type="text" id="regName" placeholder="Ваше имя" />
        </div>
        <div class="input">
          <label>Телефон</label>
          <input type="text" id="regPhone" placeholder="+375..." />
        </div>
        <button class="btn" id="doRegister">Завершить регистрацию</button>
      </div>
    `;
  }else{
    const addr = getAddress();
    modalContent.innerHTML = `
      <div class="input">
        <label>Имя</label>
        <input type="text" id="accName" value="${u.name}" />
      </div>
      <div class="input">
        <label>Телефон</label>
        <input type="text" id="accPhone" value="${u.phone}" />
      </div>
      <div class="input">
        <label>Адрес отправки</label>
        <input type="text" id="accAddr" value="${addr}" placeholder="Введите адрес" />
      </div>
      <div class="btn-row">
        <button class="btn" id="saveAcc">Сохранить</button>
        <button class="close" id="logout">Выйти</button>
      </div>
      <div class="support">Служба поддержки: 8010‑123‑45‑67, 8010‑987‑65‑43</div>
    `;
  }
}
function closeModal(){
  modal.classList.remove('show');
  modalBackdrop.classList.remove('show');
}

profileBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

// Modal actions (delegated)
modalContent.addEventListener('click', (e)=>{
  if(e.target.id==='showReg'){
    document.getElementById('regBlock').style.display='block';
  }
  if(e.target.id==='doRegister'){
    const name = document.getElementById('regName').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    if(!name || !phone){ alert('Заполните имя и телефон'); return; }
    setUser({name, phone});
    updateUserLabel();
    openModal(); // перезагрузим контент модалки в режим аккаунта
  }
  if(e.target.id==='doLogin'){
    const id = document.getElementById('loginId').value.trim();
    const pwd = document.getElementById('loginPwd').value.trim();
    if(!id || !pwd){ alert('Введите логин и пароль'); return; }
    alert('Вход выполнен. Если нет аккаунта — зарегистрируйтесь ниже.');
  }
  if(e.target.id==='saveAcc'){
    const name = document.getElementById('accName').value.trim();
    const phone = document.getElementById('accPhone').value.trim();
    const addr = document.getElementById('accAddr').value.trim();
    if(!name || !phone){ alert('Имя и телефон обязательны'); return; }
    setUser({name, phone});
    setAddress(addr);
    updateUserLabel();
    alert('Данные сохранены');
  }
  if(e.target.id==='logout'){
    localStorage.removeItem(USER_KEY);
    updateUserLabel();
    closeModal();
  }
});

// Initial UI sync
updateUserLabel();
