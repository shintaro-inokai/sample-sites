// =========================================================
// main.js … トップページ(index.html)の動き
// products や yen() は js/data.js で作ったものを使っている
// =========================================================


// ---------- 1. スマホのメニュー(これまでと同じ書き方) ----------
const menuButton = document.getElementById('menu-button');
const nav = document.getElementById('global-nav');

menuButton.addEventListener('click', function () {
  const isOpen = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.textContent = isOpen ? '閉じる' : 'メニュー';
});

nav.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = 'メニュー';
  });
});


// ---------- 2. 家具のカードを作る ----------
const list = document.getElementById('product-list');

products.forEach(function (p) {
  // 押すと product.html?id=nagi のように、その家具のページへ移動する
  list.insertAdjacentHTML('beforeend', `
    <li class="product" data-room="${p.room}">
      <a href="product.html?id=${p.id}">
        <img src="${photoUrl(p.photo, 800)}" alt="${p.alt}" width="${p.width}" height="${p.height}" loading="lazy">
        <span class="product-type">${p.type}</span>
        <span class="product-name">${p.name}<small>${p.reading}</small></span>
        <span class="product-price">${yen(p.price)}〜</span>
      </a>
    </li>`);
});


// ---------- 3. 部屋で絞り込む(設計事務所の作品と同じ仕組み) ----------
const filterButtons = document.querySelectorAll('.filter');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const room = button.dataset.room;

    filterButtons.forEach(function (b) {
      b.classList.remove('is-active');
      b.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('is-active');
    button.setAttribute('aria-pressed', 'true');

    document.querySelectorAll('.product').forEach(function (card) {
      card.hidden = !(room === 'all' || card.dataset.room === room);
    });
  });
});


// ---------- 4. フッターの年 ----------
document.getElementById('year').textContent = new Date().getFullYear();
