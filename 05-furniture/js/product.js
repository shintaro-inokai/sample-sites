// =========================================================
// product.js … 家具のページ(product.html)の動き
// 1. URL から家具を決める 2. 書き込む 3. 木とサイズで値段を計算 4. 経年変化
// woods / products / yen() / calcPrice() は js/data.js で作ったもの
// =========================================================


// ---------- 1. URL の「?id=nagi」から、どの家具かを決める ----------
const id = new URLSearchParams(location.search).get('id');

// find … 条件に合う最初の1つを探す。見つからなければ1つ目の家具を表示する
const product = products.find(function (p) { return p.id === id; }) || products[0];


// ---------- 2. ページに書き込む ----------
document.title = product.name + '(' + product.type + ')| 常永 TOKOWA';
document.getElementById('type').textContent = product.type;
document.getElementById('name').innerHTML = product.name + '<small>' + product.reading + '</small>';
document.getElementById('text').textContent = product.text;

const photo = document.getElementById('photo');
photo.src = photoUrl(product.photo, 1400);
photo.alt = product.alt;
photo.width = product.width;
photo.height = product.height;

// 木の種類のボタン(丸い色見本)を作る
const woodBox = document.getElementById('woods');
let first = true;
for (const key in woods) {
  const w = woods[key];
  woodBox.insertAdjacentHTML('beforeend', `
    <label class="wood">
      <input type="radio" name="wood" value="${key}" ${first ? 'checked' : ''}>
      <span class="swatch" style="background:${w.color}"></span>
      ${w.name}
    </label>`);
  first = false;
}

// サイズのボタンを作る
const sizeBox = document.getElementById('sizes');
product.sizes.forEach(function (s, i) {
  const add = s.add > 0 ? '<small>+' + yen(s.add) + '〜</small>' : '';
  sizeBox.insertAdjacentHTML('beforeend', `
    <label class="size">
      <input type="radio" name="size" value="${i}" ${i === 0 ? 'checked' : ''}>
      ${s.label}${add}
    </label>`);
});


// ---------- 3. 選んだ内容で、値段と説明を更新する ----------
const form = document.getElementById('options');
const yearsInput = document.getElementById('years');

function selectedWood() {
  return form.querySelector('input[name="wood"]:checked').value;
}

function update() {
  const woodKey = selectedWood();
  const sizeIndex = Number(form.querySelector('input[name="size"]:checked').value);

  document.getElementById('price').textContent = yen(calcPrice(product, woodKey, sizeIndex));
  document.getElementById('wood-text').textContent = woods[woodKey].text;
  updateAging();
}

form.addEventListener('change', update);


// ---------- 4. 経年変化(写真の色を少しずつ変える) ----------
// CSS の filter を使う
//   sepia … 茶色っぽく(古い写真のように)する
//   saturate … 色の鮮やかさ
//   brightness … 明るさ
// 0年のときは 1(元のまま)。年数が増えるほど、木の種類ごとの aging の値に近づける
function updateAging() {
  const years = Number(yearsInput.value);
  const t = years / 20;                       // 0〜1 の割合にする(20年で最大)
  const a = woods[selectedWood()].aging;

  const sepia = a.sepia * t;
  const saturate = 1 + a.saturate * t;
  const brightness = 1 + a.brightness * t;

  photo.style.filter = `sepia(${sepia}) saturate(${saturate}) brightness(${brightness})`;
  document.getElementById('years-output').textContent = years + '年';
}

yearsInput.addEventListener('input', updateAging);

update(); // 最初に1回、値段などを表示しておく
