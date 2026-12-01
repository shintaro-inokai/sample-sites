# 炭火焼肉 ひのこ亭(架空)

架空の焼肉店を想定して制作した、Webサイトのサンプルです。
実在の店舗、住所、電話番号とは関係ありません。

## 想定した課題
- 来店を考えている人が、スマートフォンで「何が食べられるか」「いくらかかるか」を確かめて、そのまま予約まで進めること

## 工夫したところ
- お品書きを JavaScript の配列にまとめ、タブで「おすすめ・牛・豚・鶏・野菜・〆」を切り替えて表示する(1つの料理を複数のタブに出せる)
- 予約フォームで、日にち・時間・人数・コースを選ぶと、予約内容と合計金額がその場で表示される
- 定休日(火曜日)や、1名でのコース選択など、予約できない条件をその場で知らせる
- 時間と人数の選択肢は、営業時間と席数から JavaScript で作っている
- スマートフォンでは、画面の下に「電話する」「予約する」のボタンを固定した
- コースを押すと、料理の内容のページが新しいタブで開く。ページは `course.html` の1つだけで、URL の `?c=ume` などで梅・竹・松を切り替える
- コースのページの「このコースで予約する」から戻ると、予約フォームでそのコースが選ばれた状態になる
- 炭の黒と火の色を使い、夜のお店らしい雰囲気にした

## 使った技術
HTML / CSS / JavaScript(ライブラリなし)

## ファイル構成
```
04-yakiniku/
├── index.html     … トップページ
├── course.html    … コースの内容のページ(梅・竹・松で共通)
├── css/style.css  … 見た目(2つのページで共通)
└── js/
    ├── script.js  … トップページの動き(メニュー、お品書きのタブ、予約フォーム)
    └── course.js  … コースのページの動き(URL を読んでコースを表示)
```

## 写真の出典
写真はすべて [Unsplash](https://unsplash.com/) の無料写真(Unsplash License)を使用しています。
- ファーストビュー:https://unsplash.com/photos/xIVargormXU
- 特選ロース:https://unsplash.com/photos/nid9M5qSuKs
- 厚切りタン塩:https://unsplash.com/photos/4AY1asZPoYs
- 角切りハラミ:https://unsplash.com/photos/1ok-cifMvg0
- 豚トロ:https://unsplash.com/photos/hrkEJHZpUMs
- 焼き野菜の盛り合わせ:https://unsplash.com/photos/zSKijIPD-Yo
- お席:https://unsplash.com/photos/Shzb6CEVPtU
- 梅コース:https://unsplash.com/photos/g68m5V_jkDE
- 竹コース:https://unsplash.com/photos/o9n3krP7u90
- 松コース:https://unsplash.com/photos/ueJz76nvnk8
