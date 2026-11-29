// =========================================================
// キザミ script.js
// 1. メニュー 2. 打刻デモ(時計と記録) 3. 料金の計算 4. フッターの年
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


// ---------- 2. 打刻デモ ----------
// 数字を2けたにそろえる関数(例:7 → "07")
function twoDigits(n) {
  return String(n).padStart(2, '0');
}

// 今の時刻を "09:05:30" の形にする関数
function timeText(date, withSeconds) {
  const hm = twoDigits(date.getHours()) + ':' + twoDigits(date.getMinutes());
  return withSeconds ? hm + ':' + twoDigits(date.getSeconds()) : hm;
}

// 時計を1秒ごとに書き換える
const clock = document.getElementById('demo-clock');
const dateBox = document.getElementById('demo-date');
const weekdays = ['日', '月', '火', '水', '木', '金', '土'];

function updateClock() {
  const now = new Date();
  clock.textContent = timeText(now, true);
  dateBox.textContent = (now.getMonth() + 1) + '月' + now.getDate() + '日(' + weekdays[now.getDay()] + ')';
}
updateClock();
setInterval(updateClock, 1000); // 1000ミリ秒 = 1秒ごとに updateClock を実行する

// 出勤・休憩・退勤のボタン
const statusBox = document.getElementById('demo-status');
const log = document.getElementById('demo-log');
const punchButtons = document.querySelectorAll('.punch');

// ボタンを押した後の状態の文章
const statusText = {
  '出勤': '勤務中です',
  '休憩': '休憩中です',
  '退勤': 'おつかれさまでした'
};

punchButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const action = button.dataset.action; // "出勤" など
    const time = timeText(new Date(), false);

    statusBox.textContent = statusText[action];

    // 記録の一番上に追加する(prepend = 先頭に入れる)
    const item = document.createElement('li');
    item.textContent = time + ' ' + action;
    log.prepend(item);

    // 記録は最新の4件だけ残す
    while (log.children.length > 4) {
      log.lastElementChild.remove();
    }

    // 押したボタンだけ色を変える → style.css の .punch.is-active
    punchButtons.forEach(function (b) { b.classList.remove('is-active'); });
    button.classList.add('is-active');
  });
});


// ---------- 3. 料金の計算 ----------
const staffInput = document.getElementById('staff');
const staffOutput = document.getElementById('staff-output');
const billingInputs = document.querySelectorAll('input[name="billing"]');

// プランごとの「1人あたりの月額」
const unitPrice = { standard: 300, pro: 500 };
const FREE_LIMIT = 5; // フリープランの人数の上限

// 数字を「4,500円」のように3けたごとに区切って表示する
function yen(n) {
  return n.toLocaleString('ja-JP') + '円';
}

function updatePrices() {
  const staff = Number(staffInput.value);   // スライダーの値(文字)を数字に変える
  const yearly = document.querySelector('input[name="billing"]:checked').value === 'yearly';

  staffOutput.textContent = staff + '人';

  // 毎月払いなら「月額」、1年払いなら「12か月 - 2か月分 = 10か月分」を年額で表示
  function priceText(monthly) {
    if (yearly) return yen(monthly * 10) + '<small>/年</small>';
    return yen(monthly) + '<small>/月</small>';
  }

  // フリー:5人を超えたら使えない
  const free = document.getElementById('price-free');
  if (staff <= FREE_LIMIT) {
    free.innerHTML = '0円';
    free.closest('.plan').classList.remove('is-disabled');
  } else {
    free.innerHTML = '対象外';
    free.closest('.plan').classList.add('is-disabled'); // → style.css で薄く表示
  }

  document.getElementById('price-standard').innerHTML = priceText(unitPrice.standard * staff);
  document.getElementById('price-pro').innerHTML = priceText(unitPrice.pro * staff);
}

// スライダーを動かしている間ずっと(input イベント)計算し直す
staffInput.addEventListener('input', updatePrices);
billingInputs.forEach(function (input) {
  input.addEventListener('change', updatePrices);
});
updatePrices(); // 最初に1回計算しておく


// ---------- 4. フッターの年 ----------
document.getElementById('year').textContent = new Date().getFullYear();
