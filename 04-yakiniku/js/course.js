// =========================================================
// course.js … コースの内容のページ(course.html)用
// URL の「?c=ume」の部分を読んで、梅・竹・松のどれを表示するか決める
// =========================================================


// ---------- 1. コースのデータ ----------
// 料理を変えるときは、items の中の行を書き換えるだけ
const courses = {
  ume: {
    name: '梅',
    price: 4000,
    lead: 'はじめての方に。人気の部位を少しずつ味わえるコースです。',
    photo: 'photo-1773903238064-b82a5bb99ac9',
    alt: '丸い網の上で、肉と野菜を焼いている様子',
    width: 1200, height: 800,      // 写真の元の大きさ(縦横の比率を正しく表示するため)
    items: [
      ['キムチの盛り合わせ', '白菜、大根、きゅうり'],
      ['ナムル3種', ''],
      ['チョレギサラダ', ''],
      ['上カルビ', '自家製の甘いタレで'],
      ['豚トロ', '塩とレモンで'],
      ['鶏もも 柚子こしょう', ''],
      ['焼き野菜', 'かぼちゃ、玉ねぎ、しいたけ'],
      ['冷麺 または ご飯とスープ', 'お好きな方をお選びください']
    ]
  },
  take: {
    name: '竹',
    price: 5500,
    lead: '厚切りタンと、その日に入った希少部位を味わう、いちばん人気のコースです。',
    photo: 'photo-1692899667309-f99fc00ed0df',
    alt: '厚めに切った、霜降りの牛肉',
    width: 1200, height: 900,
    items: [
      ['キムチとナムルの盛り合わせ', ''],
      ['チョレギサラダ', ''],
      ['厚切りタン塩', '1cmの厚切り'],
      ['角切りハラミ', 'タレをもみ込んで'],
      ['上カルビ', ''],
      ['本日の希少部位', 'その日の仕入れから1種類'],
      ['豚トロ', ''],
      ['焼き野菜', ''],
      ['冷麺 または 石焼きビビンバ', 'お好きな方をお選びください'],
      ['柚子のシャーベット', '']
    ]
  },
  matsu: {
    name: '松',
    price: 8000,
    lead: '特選ロースの焼きすきまで、店の自慢の部位をそろえたコースです。記念日や接待にも。',
    photo: 'photo-1764994880917-b46601e402ab',
    alt: '器に盛った、薄切りの霜降り牛肉に葉を添えた様子',
    width: 1200, height: 1800,    // 縦長の写真
    wide: true,                   // true にすると、写真をページの幅いっぱいの横長で表示する
    items: [
      ['前菜3種', ''],
      ['炙り和牛の握り', '2貫'],
      ['チョレギサラダ', ''],
      ['厚切りタン塩', ''],
      ['特選ロース', ''],
      ['ミスジ', 'わさび醤油で'],
      ['角切りハラミ', ''],
      ['本日の希少部位 2種', 'その日の仕入れから'],
      ['特選ロースの焼きすき', '卵黄にくぐらせて'],
      ['焼き野菜', ''],
      ['冷麺 または 石焼きビビンバ', 'お好きな方をお選びください'],
      ['本日のデザート', '']
    ]
  }
};


// ---------- 2. URL から、どのコースかを読み取る ----------
// URLSearchParams … URL の「?」から後ろ(例:c=take)を読みやすくしてくれる部品
const params = new URLSearchParams(location.search);
let key = params.get('c');          // "ume" / "take" / "matsu"

// 知らない値や、?c= がないときは「竹」を表示する
if (!courses[key]) {
  key = 'take';
}
const course = courses[key];


// ---------- 3. ページに書き込む ----------
function yen(n) {
  return n.toLocaleString('ja-JP') + '円';
}

document.title = course.name + 'コース | 炭火焼肉 ひのこ亭'; // ブラウザのタブの名前
document.getElementById('course-name').textContent = course.name + 'コース';
document.getElementById('course-price').innerHTML = yen(course.price) + '<small>/お一人様(税込み)</small>';
document.getElementById('course-lead').textContent = course.lead;

const photo = document.getElementById('course-photo');
// 写真は切り抜かずに、元の形のまま表示する(fit=crop を付けない)
photo.src = 'https://images.unsplash.com/' + course.photo + '?w=1200&q=80&auto=format';
photo.alt = course.alt;
// 元の大きさを伝えておくと、読み込み中も正しい比率の場所が確保され、画面がガタつかない
photo.width = course.width;
photo.height = course.height;

// wide: true のコースは、写真を幅いっぱいの横長にする → style.css の .course-top.is-wide
if (course.wide) {
  document.querySelector('.course-top').classList.add('is-wide');
  photo.src = 'https://images.unsplash.com/' + course.photo + '?w=1600&q=80&auto=format';
}

document.getElementById('course-count').textContent = '全' + course.items.length + '品の内容';

const list = document.getElementById('course-items');
course.items.forEach(function (item) {
  const name = item[0];
  const note = item[1];
  const noteHtml = note ? '<span>' + note + '</span>' : '';
  list.insertAdjacentHTML('beforeend', '<li>' + name + noteHtml + '</li>');
});

// 「このコースで予約する」は、トップページの予約フォームでこのコースを選んだ状態で開く
// → index.html の js/script.js が「?course=竹」を読み取る
document.getElementById('course-reserve').href = 'index.html?course=' + encodeURIComponent(course.name) + '#reserve';

// 切り替えのボタンで、今見ているコースに印をつける
document.querySelectorAll('.course-switch a').forEach(function (link) {
  if (link.dataset.key === key) {
    link.setAttribute('aria-current', 'page'); // → style.css で色が変わる
  }
});
