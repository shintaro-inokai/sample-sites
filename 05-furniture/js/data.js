// =========================================================
// data.js … 家具と木の種類のデータ
// トップページ(index.html)と、家具のページ(product.html)の両方で使う。
// 1つのファイルにまとめておくと、値段を変えるときも1か所直すだけで済む。
// =========================================================


// ---------- 木の種類 ----------
// rate … 値段の倍率(オークを 1 としたとき)
// color … 見本の色
// aging … 年月がたつと色がどう変わるか(product.js の「経年変化」で使う)
const woods = {
  oak: {
    name: 'オーク',
    rate: 1,
    color: '#c9a46b',
    text: '明るく、木目がはっきりした木。年月とともに、あめ色に深まっていきます。',
    aging: { sepia: 0.45, saturate: 0.25, brightness: -0.08 }
  },
  cherry: {
    name: 'チェリー',
    rate: 1.15,
    color: '#a5573a',
    text: 'なめらかな手ざわり。はじめは淡い桃色で、数年で赤みのある深い色に変わります。',
    aging: { sepia: 0.35, saturate: 0.45, brightness: -0.18 }
  },
  walnut: {
    name: 'ウォールナット',
    rate: 1.3,
    color: '#5b3a29',
    text: '落ち着いた濃い茶色の木。使ううちに少しずつ明るくなり、やわらかな色合いになります。',
    aging: { sepia: 0.2, saturate: -0.1, brightness: 0.12 }
  }
};


// ---------- 家具 ----------
// price … オークで、いちばん小さいサイズのときの値段(税込み)
// sizes … サイズと、追加の値段
// width / height … 写真の元の大きさ(比率を正しく表示するため)
const products = [
  {
    id: 'nagi',
    name: '凪',
    reading: 'なぎ',
    type: 'ダイニングテーブル',
    room: 'ダイニング',
    price: 380000,
    sizes: [
      { label: '幅1600mm(4人)', add: 0 },
      { label: '幅1800mm(6人)', add: 40000 },
      { label: '幅2000mm(6〜8人)', add: 80000 }
    ],
    text: '一枚板のように見えるよう、木目のつながる板だけを選んで剥ぎ合わせた天板。角をわずかに丸め、肘を置いたときのあたりをやわらかくしています。',
    photo: 'photo-1758977404039-6e834be8eca8', width: 1000, height: 1280,
    alt: '明るい部屋に置かれた、木のダイニングテーブルと椅子'
  },
  {
    id: 'enishi',
    name: '縁',
    reading: 'えにし',
    type: 'ダイニングチェア',
    room: 'ダイニング',
    price: 98000,
    sizes: [
      { label: '座面:布張り', add: 0 },
      { label: '座面:革張り', add: 24000 }
    ],
    text: '背もたれを体に沿うように3次元に削り出した椅子。長い食事の時間も、腰が疲れにくい角度にしています。',
    photo: 'photo-1774294067819-91abcd349372', width: 1000, height: 1500,
    alt: '白いクッションがついた、すっきりした形の木の椅子'
  },
  {
    id: 'kozue',
    name: '梢',
    reading: 'こずえ',
    type: 'ウィンザーチェア',
    room: 'ダイニング',
    price: 128000,
    sizes: [
      { label: '標準', add: 0 },
      { label: 'アームつき', add: 18000 }
    ],
    text: '細い棒を何本も組んだ背もたれは、木を曲げずに削り出しています。軽く、どこに置いても景色になる椅子です。',
    photo: 'photo-1650476524564-f94dc9669067', width: 1000, height: 1500,
    alt: '木の床に置かれた、背もたれが棒でできた木の椅子'
  },
  {
    id: 'rin',
    name: '凛',
    reading: 'りん',
    type: 'ラウンジチェア',
    room: 'リビング',
    price: 248000,
    sizes: [
      { label: '布張り', add: 0 },
      { label: '革張り', add: 52000 }
    ],
    text: 'ひじ掛けに手をのせたとき、指先がちょうど縁にかかる太さに削っています。読書やうたた寝のための一脚。',
    photo: 'photo-1763279934323-edb3735f6a6e', width: 1000, height: 1500,
    alt: '白い壁の前に置かれた、明るい色の木のひじ掛け椅子'
  },
  {
    id: 'ikoi',
    name: '憩',
    reading: 'いこい',
    type: 'ソファ',
    room: 'リビング',
    price: 680000,
    sizes: [
      { label: '2人掛け', add: 0 },
      { label: '3人掛け', add: 120000 }
    ],
    text: '木の枠にクッションをのせる作り。布は取り外して洗え、20年後に張り替えることもできます。',
    photo: 'photo-1609081144289-eacc3108cd03', width: 1000, height: 1500,
    alt: '白いソファと木の椅子が置かれた、明るいリビング'
  },
  {
    id: 'kura',
    name: '蔵',
    reading: 'くら',
    type: 'サイドボード',
    room: '収納',
    price: 420000,
    sizes: [
      { label: '幅1600mm', add: 0 },
      { label: '幅1800mm', add: 50000 }
    ],
    text: '引き出しは、手で組んだ「蟻組(ありぐみ)」という継ぎ方。何十年開け閉めしても、がたつきません。',
    photo: 'photo-1597406462637-eb560874d1f8', width: 1000, height: 759,
    alt: 'リビングの壁ぎわに置かれた、横長の木の収納家具'
  }
];


// ---------- 共通で使う関数 ----------
function photoUrl(id, width) {
  return 'https://images.unsplash.com/' + id + '?w=' + width + '&q=80&auto=format';
}

// 金額を「380,000円」の形にする
function yen(n) {
  return n.toLocaleString('ja-JP') + '円';
}

// 木の種類とサイズから値段を計算する(1,000円未満は切り上げ)
function calcPrice(product, woodKey, sizeIndex) {
  const base = (product.price + product.sizes[sizeIndex].add) * woods[woodKey].rate;
  return Math.ceil(base / 1000) * 1000;
}
