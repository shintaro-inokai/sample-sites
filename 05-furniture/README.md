# 常永 TOKOWA(架空)

国産の無垢材を使い、職人が手でつくる高級家具ブランドを想定した、Webサイトのサンプルです。
実在の会社、製品、住所とは関係ありません。

## 想定した課題
- 高価な家具を検討する人が、木の種類やサイズによる値段の違いを、店に行く前に確かめられること
- 無垢材ならではの「年月で色が変わる」魅力を、言葉だけでなく目で見て伝えること

## 工夫したところ
- 家具と木の種類のデータを `js/data.js` にまとめ、トップページと家具のページの両方で使っている(値段を変えるときは1か所直すだけ)
- 家具のページは `product.html` の1つだけで、URL の `?id=nagi` などで6つの家具を切り替える
- 木の種類(オーク・チェリー・ウォールナット)とサイズを選ぶと、値段がその場で計算される
- スライダーで「お届けから何年後か」を動かすと、CSS の filter で写真の色が変わり、木の種類ごとの経年変化をイメージで見られる
- 一覧は「ダイニング・リビング・収納」で絞り込める。カードを段違いに並べて、展示室のような見せ方にした
- 色を灰白色・墨色・真鍮色にしぼり、家具の写真が主役になるようにした

## 使った技術
HTML / CSS / JavaScript(ライブラリなし)

## ファイル構成
```
05-furniture/
├── index.html      … トップページ
├── product.html    … 家具のページ(6つの家具で共通)
├── css/style.css   … 見た目(2つのページで共通)
└── js/
    ├── data.js     … 家具と木の種類のデータ、共通の関数
    ├── main.js     … トップページの動き(メニュー、一覧、絞り込み)
    └── product.js  … 家具のページの動き(値段の計算、経年変化)
```

## 写真の出典
写真はすべて [Unsplash](https://unsplash.com/) の無料写真(Unsplash License)を使用しています。
- ファーストビュー:https://unsplash.com/photos/P1kzp3lIg4A
- 凪:https://unsplash.com/photos/h_BP6DlGOvo
- 縁:https://unsplash.com/photos/JSUUbTs_UZ0
- 梢:https://unsplash.com/photos/RCWIK0fsETc
- 凛:https://unsplash.com/photos/7mmmEkyk0aQ
- 憩:https://unsplash.com/photos/nQBc6clG3X4
- 蔵:https://unsplash.com/photos/SE4It9_ko-o
- つくり方:https://unsplash.com/photos/GfYA6q5ESLI 、https://unsplash.com/photos/3cIvvzjE6Lk
