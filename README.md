# LINE PILOT / MANATY LAB ML-10

中学2年・1次関数 v0.8（COCKPIT UPDATE）。傾き・切片、グラフと式、LINE SHOT、TIME ATTACK、FREE FLIGHT、LINE LOCK（2点に直線を重ねるゲーム）。

- Play: https://manaty-bit.github.io/line-pilot/
- 対応言語: 日本語・英語・簡体字中国語
- 学習記録は端末内保存。基礎5ステージと LINE SHOT に共通認定証を追加。
- 共通利用条件: https://manaty-bit.github.io/math-app-portal/terms.html

## 利用条件（日本語）

© 2026 MANATY LAB. All rights reserved.

本教材は、個人学習、家庭学習、学校・学習塾等での授業（有料の授業・講座を含む）に無料でご利用いただけます。

公開URLの共有、Google Classroom等へのリンク掲載、授業での画面投影、学習成果としての賞状の保存・提出、SNS・YouTube・ブログ等での教材紹介は自由に行えます。

第三者素材等を除き、著作権はMANATY LABの権利者に帰属します。第三者素材の個別の権利条件を尊重し、本条件は法令やGitHub利用規約に基づく権利を妨げません。

権利者の許可なく、ソースコードや改変版を再配布すること、教材そのものを販売すること、有料コンテンツとして再配信することは禁止します。

## Terms of use (English)

© 2026 MANATY LAB. All rights reserved.

This learning resource is free to use for individual study, home learning, and instruction at schools, tutoring centers, and similar educational settings, including paid lessons and courses.

You may share the public URL, post links in Google Classroom or similar services, project the resource during lessons, save or submit certificates as evidence of learning, and introduce the resource on social media, YouTube, blogs, and similar platforms.

Except for third-party materials and similar content, copyright belongs to the rights holder of MANATY LAB. Individual rights and conditions for third-party materials must be respected. These terms do not restrict rights granted by applicable law or the GitHub Terms of Service.

Without permission from the rights holder, redistribution of the source code or modified versions, sale of the resource itself, and redistribution as paid content are prohibited.


## Third-party font
Latin Modern Math (Computer Modern family), distributed under GUST Font License / LPPL 1.3c or later. See `fonts/GUST-FONT-LICENSE.txt`. Font is unmodified and served locally.

### v0.6
ポータルと共通の配色、数式と分数の固定高さ、誤概念に基づく選択肢、2点からの傾き、任意の2点でグラフを描く問題を追加。既存の学習記録・LINE LOCKを維持。

### v0.7 — LINE GATE

- `line-gate.html`：27形式、実験・演習、BASIC / STANDARD / HIGH LEVEL、範囲の自力入力、初回正答率とコンボ。
- 斜めの線分、三角形と凸多角形、切片の範囲、指定辺、複数線分、分離区間、定点、長方形の面積条件を収録。
- 有理数で境界・端点・区間の正誤を判定。表示座標と判定を分離。
- 学習データはブラウザ内に保存。旧コースの保存形式は変更しない。

### v0.8 — COCKPIT UPDATE

- LINE GATE: compact desktop layout, separate coordinate labels, zoom, guides, direct drag, area display, linked number line, fraction keypad and multi-topic random scope.
- Stepwise explanations, reveal ends scoring, language changes preserve the current question and input.
- Existing course CSS: shorter formula boxes, sticky actions and safe panel scrolling.
- Mathematical engine unchanged. JavaScript syntax and mocked DOM state transitions checked; real browser and physical device layout verification pending.

## Phase 5-A-6 候補

通常の採点付きミッションをPractice V1へ接続。点の配置、取消・座標選択のキャンセル、係数の調整は採点しない。点・直線・式の指定条件を既存の有理数モデルで「確認する」時に判定。1回目のヒントは方針、2回目は正しい傾き・切片や補助表示が含まれるため解答閲覧扱い。旧GOLD/SILVER、TIME ATTACK、自由探究・回避、既存の保存済み中断データの再開は従来のまま。Practice V1は新規通常演習の成績を保持する。

公開 main の v0.8 に面積二等分と等積変形は確認できないため、本工程で追加しない。再開は `node tests/browser.mjs`。Chromiumの4画面、式と点の独立検算、途中操作・ヒント・再挑戦、言語・テーマ切替を確認。実機は未確認。

## Phase 7-B レビュー候補

- 基礎コース「2点から式へ」は横の変化量、縦の変化量、傾き、切片の順に進む。Aを代入して切片を求め、Bで確認する。難易度はホームの設定に従う。得点・コンボ・保存済み中断データとは独立した練習。
- FREE FLIGHT は現在の直線を破線に固定できる。実線との交点、平行移動量、重なりを既存の有理数モデルで判定する。
- 基礎アプリの設定から明暗を選択。SIMPLE / FUN と独立。別ページの LINE GATE は今回は変更しない。
- 既存検査のほか、Playwright 導入後にリポジトリ直下で `node tests/phase7.mjs` を実行。幅320・375・390・844・1366pxで操作、数式、状態維持を確認する。
- 設定で日本語、英語、簡体字中国語を切り替え可能。

### 共通認定証（LP-1）

新規開始の Stage 0〜4 と LINE SHOT が対象。ヒントなしで全問初回正解なら金、その他の全問達成は銀。2段階目のヒントは解答閲覧として記録。中断からの再開、時間制、自由探究、2点から式へ、LINE LOCK、LINE GATE は対象外。

結果画面で 2400×1600 PNG を保存できる。設定で直近20件を再発行・削除できる。氏名は画像作成にのみ使用し保存・送信しない。端末内の記録に基づくため第三者による本人証明には使えない。

リポジトリ版はロゴを同一オリジンから読み込むため、ルートで `python3 -m http.server 8791 --bind 127.0.0.1` を起動する。別の端末で `node tests/certificates.mjs` を実行して発行、再発行、保存、対象外条件を確認する。
