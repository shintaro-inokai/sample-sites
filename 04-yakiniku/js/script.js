// =========================================================
// 炭火焼肉 ひのこ亭 script.js
// 1. メニュー 2. お品書き(データとタブ) 3. 予約フォーム 4. フッターの年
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


// ---------- 2. お品書き ----------
// 料理を増やすときは { … } を1つコピーして書き換える(設計事務所の作品と同じ考え方)
// tags に「おすすめ」を入れると、おすすめのタブにも表示される
// photo がない料理は、写真なしで文字だけ表示される
const menu = [
  { name: '特選ロース', price: 2480, tags: ['おすすめ', '牛'], text: '細かく入った脂が、炭火でとろける一皿。', photo: 'photo-1663569820326-fece03afdf1c', alt: '霜降りの牛肉が皿に盛られている様子' },
  { name: '厚切りタン塩', price: 1980, tags: ['おすすめ', '牛'], text: '1cmの厚切り。外は香ばしく、中はさくっと。', photo: 'photo-1785636883701-bd4f9e3173c4', alt: '網の上の肉を、トングで返している様子' },
  { name: '角切りハラミ', price: 1680, tags: ['おすすめ', '牛'], text: '自家製タレをもみ込んだ、食べごたえのある角切り。', photo: 'photo-1773903390615-06e8fb34247e', alt: '網の上で焼かれている、角切りの牛肉' },
  { name: '上カルビ', price: 1580, tags: ['牛'], text: '甘めのタレで、ご飯がすすむ定番。' },
  { name: 'ミスジ', price: 1880, tags: ['牛'], text: '肩の奥の希少な部位。さっと焼いて、わさび醤油で。' },
  { name: '豚トロ', price: 980, tags: ['おすすめ', '豚・鶏'], text: '脂の甘さが際立つ、塩とレモンで。', photo: 'photo-1752555535777-0aed7bc93f98', alt: '皿に並べられた、焼く前の豚バラ肉' },
  { name: '鶏もも 柚子こしょう', price: 780, tags: ['豚・鶏'], text: '皮目をぱりっと焼いて、柚子こしょうを添えて。' },
  { name: '焼き野菜の盛り合わせ', price: 680, tags: ['野菜・〆'], text: 'かぼちゃ、玉ねぎ、ピーマン、しいたけ。', photo: 'photo-1765295218807-2d58d3b01123', alt: '器に盛られた生の牛肉と野菜' },
  { name: '冷麺', price: 880, tags: ['野菜・〆'], text: '牛骨のすっきりしたスープで、〆に。' },
  { name: '石焼きビビンバ', price: 980, tags: ['野菜・〆'], text: 'おこげができるまで、混ぜずに待つのがおすすめ。' }
];

function photoUrl(id, width) {
  return 'https://images.unsplash.com/' + id + '?w=' + width + '&q=80&auto=format&fit=crop';
}

// 金額を「2,480円」の形にする
function yen(n) {
  return n.toLocaleString('ja-JP') + '円';
}

const menuList = document.getElementById('menu-list');

// 選んだタブの料理だけを並べ直す関数
function showMenu(tab) {
  menuList.innerHTML = ''; // いったん空にする

  // filter … 条件に合うものだけを取り出す(tags に tab が入っている料理)
  const items = menu.filter(function (item) {
    return item.tags.includes(tab);
  });

  items.forEach(function (item) {
    const photo = item.photo
      ? `<img src="${photoUrl(item.photo, 700)}" alt="${item.alt}" width="700" height="467" loading="lazy">`
      : '';
    menuList.insertAdjacentHTML('beforeend', `
      <li class="menu-item${item.photo ? ' has-photo' : ''}">
        ${photo}
        <div class="menu-text">
          <h3>${item.name}<span class="menu-price">${yen(item.price)}</span></h3>
          <p>${item.text}</p>
        </div>
      </li>`);
  });
}

// タブを押したとき
const tabs = document.querySelectorAll('.tab');
tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
    tab.setAttribute('aria-selected', 'true'); // → style.css の .tab[aria-selected="true"]
    showMenu(tab.dataset.tab);
  });
});

showMenu('おすすめ'); // 最初は「おすすめ」を表示


// ---------- 3. 予約フォーム ----------
const coursePrice = { '梅': 4000, '竹': 5500, '松': 8000 };
const CLOSED_DAY = 2;          // 定休日:2 = 火曜日(0 = 日曜 … 6 = 土曜)
const weekdays = ['日', '月', '火', '水', '木', '金', '土'];

const dateInput = document.getElementById('date');
const timeSelect = document.getElementById('time');
const peopleSelect = document.getElementById('people');
const form = document.getElementById('reserve-form');

// (1) 時間の選択肢を作る:17:00 から 21:00 まで 30分ごと
for (let minutes = 17 * 60; minutes <= 21 * 60; minutes += 30) {
  const h = Math.floor(minutes / 60);
  const m = String(minutes % 60).padStart(2, '0');
  timeSelect.insertAdjacentHTML('beforeend', `<option>${h}:${m}</option>`);
}
timeSelect.value = '18:00';

// (2) 人数の選択肢を作る:1名〜16名
for (let n = 1; n <= 16; n++) {
  peopleSelect.insertAdjacentHTML('beforeend', `<option value="${n}">${n}名</option>`);
}
peopleSelect.value = '2';

// (3) 日にちは「今日」より前を選べないようにする
const today = new Date();
const todayText = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
dateInput.min = todayText;

// (4) 入力内容を確かめて、まとめと合計を表示する関数
function updateSummary() {
  const people = Number(peopleSelect.value);
  const course = document.querySelector('input[name="course"]:checked').value;
  const dateError = document.getElementById('date-error');
  const courseError = document.getElementById('course-error');

  let ok = true;
  let dateLabel = '未選択';

  // 日にちのチェック
  if (dateInput.value === '') {
    dateError.textContent = '';
    ok = false;
  } else {
    // "2026-12-05" を年・月・日に分けて日付にする
    const [y, mo, d] = dateInput.value.split('-').map(Number);
    const picked = new Date(y, mo - 1, d);
    dateLabel = mo + '月' + d + '日(' + weekdays[picked.getDay()] + ')';

    if (picked.getDay() === CLOSED_DAY) {
      dateError.textContent = '火曜日は定休日です。ほかの日をお選びください。';
      ok = false;
    } else if (dateInput.value < todayText) {
      dateError.textContent = '今日以降の日にちをお選びください。';
      ok = false;
    } else {
      dateError.textContent = '';
    }
  }

  // コースは2名様から
  if (course !== 'none' && people < 2) {
    courseError.textContent = 'コースは2名様からご予約いただけます。';
    ok = false;
  } else {
    courseError.textContent = '';
  }

  // まとめを書き込む
  const rows = {
    '日にち': dateLabel,
    '時間': timeSelect.value + '〜',
    '人数': people + '名',
    'コース': course === 'none' ? '席のみ' : course + 'コース'
  };
  const list = document.getElementById('summary-list');
  list.innerHTML = '';
  for (const key in rows) {
    list.insertAdjacentHTML('beforeend', '<dt>' + key + '</dt><dd>' + rows[key] + '</dd>');
  }

  // 合計金額(コースのときだけ)
  const total = document.getElementById('summary-total');
  if (course === 'none') {
    total.textContent = 'お会計は、ご注文に応じて当日お支払いください。';
  } else {
    total.innerHTML = '合計の目安 <strong>' + yen(coursePrice[course] * people) + '</strong>';
  }

  return ok;
}

// コースのページの「このコースで予約する」から来たとき(URL が index.html?course=竹#reserve)は、
// そのコースを最初から選んでおく
const fromCourse = new URLSearchParams(location.search).get('course');
if (coursePrice[fromCourse]) {
  document.querySelector('input[name="course"][value="' + fromCourse + '"]').checked = true;
}

// どの入力が変わっても、まとめを更新する
form.addEventListener('input', updateSummary);
form.addEventListener('change', updateSummary);
updateSummary();

// 予約ボタンを押したとき
form.addEventListener('submit', function (event) {
  event.preventDefault();
  const result = document.getElementById('summary-result');
  if (dateInput.value === '') {
    document.getElementById('date-error').textContent = '日にちをお選びください。';
  }
  if (updateSummary() && dateInput.value !== '') {
    result.textContent = 'この内容でご予約できます。このサイトはサンプルのため、実際には予約されません。';
  } else {
    result.textContent = '';
  }
});


// ---------- 4. フッターの年 ----------
document.getElementById('year').textContent = new Date().getFullYear();
