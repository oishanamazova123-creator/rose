// База из 24 товаров — реальные названия цветов и цены в сумах
const products = [
  { id: 1, name: "Роза Ред Наоми", category: "Розы", price: 390000, desc: "Классическая тёмно-красная роза с плотным бутоном и ароматом.", img: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?https://shavat.ultraflowers.uz/wp-content/uploads/buket-15-roz-naomi.jpg=500&q=80" },
  { id: 2, name: "Роза Пинк О’Хара", category: "Розы", price: 460000, desc: "Пионовидная розовая роза с насыщенным фруктовым ароматом.", img: "https://nflo.ru/upload/iblock/f48/p6ykq12rv0ftq9jqa0x660iwrnmeyj76.webp" },
  { id: 3, name: "Роза Аваланш", category: "Розы", price: 360000, desc: "Стойкая белая роза с крупным бокалом для торжеств.", img: "https://content2.flowwow-images.com/data/flowers/1000x1000/15/1784735183_74130515.jpg" },
  { id: 4, name: "Кустовая роза Бомбастик", category: "Розы", price: 310000, desc: "Пышная ветка с множеством нежно-розовых соцветий.", img: "https://cvetok.tomsk.ru/image/cache/data/bukety_roza_kust/21_kustovaya_roza_bombastic_(2)_500x600.jpg" },
  { id: 5, name: "Роза Блэк Баккара", category: "Розы", price: 330000, desc: "Бархатистый бордово-чёрный сорт с плотными лепестками.", img: "https://million-buketov.ru/d/buket-chernyh-roz-black-baccara.jpg" },
  { id: 6, name: "Роза Джульетта", category: "Розы", price: 520000, desc: "Знаменитая персиково-абрикосовая садовая роза Дэвида Остина.", img: "https://rosesmarket.ru/upload/resize_cache/iblock/aa5/580_580_0/aa52089dfca16fd0b0307b6e11ea3fc1.jpg" },

  { id: 7, name: "Тюльпан Стронг Голд (15 шт)", category: "Тюльпаны", price: 225000, desc: "Ярко-жёлтые бокалы с упругим стеблем.", img: "https://gor-cvety.ru/_next/image?url=https%3A%2F%2Fgor-cvety.ru%2Fphotos%2F3aa73146_1844c63c.jpeg&w=1920&q=15" },
  { id: 8, name: "Тюльпан Пинк Арджент (15 шт)", category: "Тюльпаны", price: 240000, desc: "Свежие розовые тюльпаны в крафтовой упаковке.", img: "https://azalianow.ru/images/e5bc424c-2651-4ac0-9b7d-a249f8a7b527_medium.webp" },
  { id: 9, name: "Тюльпан Айвори Флорадейл", category: "Тюльпаны", price: 230000, desc: "Чистый кремово-белый сорт для лаконичных букетов.", img: "https://images.unsplash.com/photo-1589244159943-460088ed5c92?w=500&q=80https://tfstorage.buchet.uz/api/files/2026/11/07/1794046683306-image_cropper_1794046676671.webp" },
  { id: 10, name: "Тюльпан Негрита (15 шт)", category: "Тюльпаны", price: 255000, desc: "Насыщенный фиолетово-сливовый оттенок.", img: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=500&q=80" },
  { id: 11, name: "Тюльпаны Микс (25 шт)", category: "Тюльпаны", price: 375000, desc: "Большая охапка весенних сортов разных оттенков.", img: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=500&q=80" },
  { id: 12, name: "Пионовидный тюльпан Анжелика", category: "Тюльпаны", price: 320000, desc: "Махровый пудрово-розовый тюльпан с лёгким ароматом.", img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500&q=80" },

  { id: 13, name: "Эустома, розы и эвкалипт", category: "Букеты", price: 480000, desc: "Воздушная композиция с лизиантусом и серебристым эвкалиптом.", img: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=500&q=80" },
  { id: 14, name: "Хризантема Сантини и ромашка", category: "Букеты", price: 340000, desc: "Солнечный букет из кустовой хризантемы и матрикарии.", img: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=500&q=80" },
  { id: 15, name: "Гортензия, лаванда и сирень", category: "Букеты", price: 510000, desc: "Ароматный букет в прованской палитре.", img: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=500&q=80" },
  { id: 16, name: "Ранункулюсы и сухоцветы", category: "Букеты", price: 495000, desc: "Лютики в тёплой гамме с лагурусом и статицей.", img: "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=500&q=80" },
  { id: 17, name: "Пионы Сара Бернар (9 шт)", category: "Букеты", price: 620000, desc: "Крупные розовые пионы в шляпной коробке.", img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=500&q=80" },
  { id: 18, name: "Гипсофила пастельная", category: "Букеты", price: 290000, desc: "Облако из тонированной гипсофилы в матовой плёнке.", img: "https://images.unsplash.com/photo-1533616688419-b7a585564566?w=500&q=80" },

  { id: 19, name: "Фаленопсис (орхидея)", category: "Комнатные", price: 320000, desc: "Цветущая орхидея на два цветоноса в кашпо.", img: "https://images.unsplash.com/photo-1566938064504-a379175168b3?w=500&q=80" },
  { id: 20, name: "Монстера деликатесная", category: "Комнатные", price: 380000, desc: "Растение с крупными резными листьями для интерьера.", img: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500&q=80" },
  { id: 21, name: "Фикус лировидный", category: "Комнатные", price: 470000, desc: "Декоративный фикус с плотными листьями-скрипками.", img: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500&q=80" },
  { id: 22, name: "Эхеверия и хавортия (3 шт)", category: "Комнатные", price: 145000, desc: "Набор суккулентов в керамических стаканчиках.", img: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80" },
  { id: 23, name: "Замиокулькас Зензи", category: "Комнатные", price: 295000, desc: "Компактный теневыносливый суккулент с глянцевой листвой.", img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500&q=80" },
  { id: 24, name: "Лаванда узколистная", category: "Комнатные", price: 165000, desc: "Ароматный кустик для светлого подоконника или балкона.", img: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500&q=80" }
];

// Состояние в localStorage
let cart = JSON.parse(localStorage.getItem("rose_cart") || "[]");
let likes = JSON.parse(localStorage.getItem("rose_likes") || "[]");
let activeCategory = "Все";

// Форматирование цены в сумах
function formatPrice(num) {
  return num.toLocaleString("ru-RU") + " сум";
}

// Заглушка если картинка не загрузилась
function fallbackImg(name) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#ffe4e6"/><text x="50%" y="50%" font-family="sans-serif" font-size="20" fill="#e11d48" text-anchor="middle" dominant-baseline="middle">🌸 ${name}</text></svg>`
  )}`;
}

// Ночной режим
function initTheme() {
  const saved = localStorage.getItem("rose_theme");
  if (saved === "dark") document.body.classList.add("dark");
  updateThemeBtn();
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("rose_theme", isDark ? "dark" : "light");
  updateThemeBtn();
}

function updateThemeBtn() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

// Обновление счётчиков в шапке
function updateBadges() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartBadge = document.getElementById("cartCount");
  const favBadge = document.getElementById("favCount");
  if (cartBadge) cartBadge.textContent = totalQty;
  if (favBadge) favBadge.textContent = likes.length;
}

// Лайк / Избранное
function toggleLike(id) {
  if (likes.includes(id)) {
    likes = likes.filter((x) => x !== id);
  } else {
    likes.push(id);
  }
  localStorage.setItem("rose_likes", JSON.stringify(likes));
  updateBadges();
  renderCurrentPage();
}

// Корзина
function addToCart(id) {
  const found = cart.find((item) => item.id === id);
  if (found) {
    found.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
}

function changeQty(id, delta) {
  const found = cart.find((item) => item.id === id);
  if (!found) return;
  found.qty += delta;
  if (found.qty <= 0) {
    cart = cart.filter((item) => item.id !== id);
  }
  saveCart();
}

function saveCart() {
  localStorage.setItem("rose_cart", JSON.stringify(cart));
  updateBadges();
  renderCartModal();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const p = products.find((x) => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

// Отрисовка карточки товара
function productCardHTML(p) {
  const isLiked = likes.includes(p.id);
  return `
    <div class="card">
      <div class="card-img-wrap">
        <img class="card-img" src="${p.img}" alt="${p.name}" onerror="this.onerror=null;this.src='${fallbackImg(p.name)}'">
        <button class="like-btn ${isLiked ? "liked" : ""}" onclick="toggleLike(${p.id})" title="В избранное">
          ${isLiked ? "♥" : "♡"}
        </button>
      </div>
      <div class="card-body">
        <div class="card-cat">${p.category}</div>
        <div class="card-title">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-footer">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn" onclick="addToCart(${p.id})">В корзину</button>
        </div>
      </div>
    </div>
  `;
}

// Модальное окно корзины
function openCart() {
  renderCartModal();
  const modal = document.getElementById("cartModal");
  if (modal) modal.classList.add("open");
}

function closeCart() {
  const modal = document.getElementById("cartModal");
  if (modal) modal.classList.remove("open");
}

function renderCartModal() {
  const list = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (!list || !totalEl) return;

  if (cart.length === 0) {
    list.innerHTML = `<div class="empty-state">Корзина пока пуста 🌸</div>`;
    totalEl.textContent = formatPrice(0);
    return;
  }

  list.innerHTML = cart
    .map((item) => {
      const p = products.find((x) => x.id === item.id);
      if (!p) return "";
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${p.name}</strong>
            <div style="color: var(--muted); font-size: 0.85rem;">${formatPrice(p.price)} × ${item.qty} = ${formatPrice(p.price * item.qty)}</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = formatPrice(getCartTotal());
}

function checkout() {
  if (cart.length === 0) {
    alert("Корзина пуста!");
    return;
  }
  const total = getCartTotal();
  alert(`Заказ оформлен! Общий счёт: ${formatPrice(total)}.\nСпасибо, что выбрали Rose!`);
  cart = [];
  saveCart();
  closeCart();
}

// Рендер конкретной страницы
function renderCurrentPage() {
  const featuredGrid = document.getElementById("featuredGrid");
  if (featuredGrid) {
    featuredGrid.innerHTML = products.slice(0, 8).map(productCardHTML).join("");
  }

  const catalogGrid = document.getElementById("catalogGrid");
  if (catalogGrid) {
    const query = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
    const filtered = products.filter((p) => {
      const matchCat = activeCategory === "Все" || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
      return matchCat && matchSearch;
    });
    catalogGrid.innerHTML = filtered.length
      ? filtered.map(productCardHTML).join("")
      : `<div class="empty-state" style="grid-column: 1/-1;">По вашему запросу ничего не найдено.</div>`;
  }

  const favGrid = document.getElementById("favoritesGrid");
  if (favGrid) {
    const favProducts = products.filter((p) => likes.includes(p.id));
    favGrid.innerHTML = favProducts.length
      ? favProducts.map(productCardHTML).join("")
      : `<div class="empty-state" style="grid-column: 1/-1;">Вы ещё не добавили букеты в избранное. Нажмите ♡ на любой карточке!</div>`;
  }
}

function setCategory(cat, btnEl) {
  activeCategory = cat;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderCurrentPage();
}

// Вставка общего модального окна корзины
function injectCartModal() {
  if (document.getElementById("cartModal")) return;
  const div = document.createElement("div");
  div.className = "modal-backdrop";
  div.id = "cartModal";
  div.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3>🛒 Ваша корзина</h3>
        <button class="close-btn" onclick="closeCart()">×</button>
      </div>
      <div class="modal-body" id="cartItems"></div>
      <div class="modal-footer">
        <div class="total-row">
          <span>Общий счёт:</span>
          <span id="cartTotal">0 сум</span>
        </div>
        <button class="btn" style="width: 100%;" onclick="checkout()">Оформить заказ</button>
      </div>
    </div>
  `;
  div.addEventListener("click", (e) => {
    if (e.target === div) closeCart();
  });
  document.body.appendChild(div);
}

// Инициализация
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  injectCartModal();
  updateBadges();
  renderCurrentPage();
});