const menuData = {
  coffee: [
    ["Эспрессо", "Плотный, насыщенный вкус с шоколадными нотами", "180 ₽"],
    ["Американо", "Чистый вкус любимого кофе", "200 ₽"],
    ["Капучино", "Эспрессо и нежная молочная текстура", "260 ₽"],
    ["Флэт уайт", "Двойной эспрессо с бархатистым молоком", "290 ₽"],
    ["Латте", "Мягкий кофейный вкус и тонкая молочная пена", "280 ₽"],
    ["Фильтр-кофе", "Сезонное зерно, раскрытое альтернативным способом", "240 ₽"]
  ],
  special: [
    ["Мокка", "Эспрессо, шоколад и молоко — наша классика", "320 ₽"],
    ["Солёная карамель", "Нежный латте с карамельной ноткой", "340 ₽"],
    ["Оранж кофе", "Эспрессо и свежая цитрусовая свежесть", "330 ₽"],
    ["Матча-латте", "Японский зелёный чай и молоко", "350 ₽"]
  ],
  dessert: [
    ["Баскский чизкейк", "Нежная текстура и карамельная корочка", "320 ₽"],
    ["Шоколадный тарт", "Насыщенный шоколад в хрустящей основе", "290 ₽"],
    ["Круассан", "Слоёная выпечка с золотистой корочкой", "190 ₽"],
    ["Миндальное печенье", "Небольшое сладкое дополнение к кофе", "150 ₽"]
  ]
};

const grid = document.querySelector("#menu-grid");
const tabs = document.querySelectorAll(".tab");
const toast = document.querySelector(".toast");
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function renderMenu(category) {
  grid.innerHTML = menuData[category].map(([name, description, price]) => `
    <article class="menu-item">
      <div><h3>${name}</h3><p>${description}</p></div>
      <span class="menu-price">${price}</span>
    </article>
  `).join("");
}
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  renderMenu(tab.dataset.category);
}));
toggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
  link.addEventListener("click", () => {
    toast.textContent = "Замените демонстрационный адрес почты на настоящий.";
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2800);
  });
});
renderMenu("coffee");