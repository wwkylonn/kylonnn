// ---------- Helpers ----------
const ls = {
  get(key, fallback){ try{ return JSON.parse(localStorage.getItem(key)) ?? fallback }catch{ return fallback }},
  set(key, val){ localStorage.setItem(key, JSON.stringify(val)) }
};
const FAVORITES_KEY = 'kylon:favorites';

function getFavorites(){ return new Set(ls.get(FAVORITES_KEY, [])) }
function setFavorites(set){ ls.set(FAVORITES_KEY, Array.from(set)) }

// ---------- Data (минимальный набор для отображения) ----------
const PRODUCTS = [
  {id:'m1', name:'Кроссовки Runner X', price:129, img:'https://picsum.photos/seed/m1/600'},
  {id:'m2', name:'Парка Arctic', price:199, img:'https://picsum.photos/seed/m2/600'},
  {id:'m3', name:'Джинсы Slim', price:89, img:'https://picsum.photos/seed/m3/600'},
  {id:'m4', name:'Часы Quartz', price:149, img:'https://picsum.photos/seed/m4/600'},

  {id:'w1', name:'Ботинки Grace', price:139, img:'https://picsum.photos/seed/w1/600'},
  {id:'w2', name:'Пальто Soft', price:229, img:'https://picsum.photos/seed/w2/600'},
  {id:'w3', name:'Брюки Flow', price:99, img:'https://picsum.photos/seed/w3/600'},
  {id:'w4', name:'Сумка Mini', price:119, img:'https://picsum.photos/seed/w4/600'},

  {id:'g1', name:'Наушники AirBeat', price:159, img:'https://picsum.photos/seed/g1/600'},
  {id:'g2', name:'Смарт-часы Pulse', price:219, img:'https://picsum.photos/seed/g2/600'},

  {id:'d1', name:'Лампа Loft', price:79, img:'https://picsum.photos/seed/d1/600'},
  {id:'d2', name:'Постер Abstract', price:29, img:'https://picsum.photos/seed/d2/600'},

  {id:'f1', name:'Коврик Yoga Pro', price:59, img:'https://picsum.photos/seed/f1/600'},
  {id:'f2', name:'Гантели 2×5 кг', price:89, img:'https://picsum.photos/seed/f2/600'},
];

const cartGrid = document.getElementById('cartGrid');
const emptyMsg = document.getElementById('emptyMsg');

function renderCart(){
  const favs = getFavorites();
  const items = PRODUCTS.filter(p=>favs.has(p.id));
  emptyMsg.style.display = items.length ? 'none' : 'block';
  cartGrid.innerHTML = items.map(p=>`
    <div class="card">
      <div class="thumb"><img src="${p.img}" alt="${p.name}"></div>
      <div class="card-body">
        <div class="name">${p.name}</div>
        <div class="row">
          <div class="price">${p.price} BYN</div>
          <button class="remove" data-remove="${p.id}">Убрать</button>
        </div>
      </div>
    </div>
  `).join('');
}

cartGrid.addEventListener('click', (e)=>{
  const btn = e.target.closest('[data-remove]');
  if(!btn) return;
  const id = btn.getAttribute('data-remove');
  const favs = getFavorites();
  favs.delete(id);
  setFavorites(favs);
  renderCart();
});

renderCart();
