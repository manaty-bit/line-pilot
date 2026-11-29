# LINE PILOT / MANATY LAB ML-10

中学2年・1次関数の基礎先行版 v0.6。傾き・切片、グラフと式、LINE SHOT、TIME ATTACK、FREE FLIGHT、LINE LOCK（2点に直線を重ねるゲーム）。

- Play: https://manaty-bit.github.io/line-pilot/
- 対応言語: 日本語・英語 (Chinese not yet supported)
- 学習記録は端末内保存。賞状画像・標準・図形融合コースは未実装。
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

## v0.7 review build（公開前）

- 傾き：A→Bのxの増加量、yの増加量、傾きの順に数値を組み立てる。負の増加量も扱う。
- 追加コース：選択肢なしのグラフから式、2点から式、変化の割合、平行、交点、面積の二等分・比分割、等積変形。
- 面積：有理数による多角形切断・面積比判定。複数解を許容。後半は割合表示を隠す。
- 誤答・ヒント使用後に類題を最大3問追加。既存記録キーは保持。
- 既存のグラフ作成で正しい2点の選択順を問わない。入門選択肢の分数混入を修正。
- 日本語・英語。中国語、賞状PNG、現実の問題・専用間違い探し、四角形→三角形の等積変形は今後の対象。
- `node tests/learning-core.cjs`（数学エンジンの再現可能なテスト）。実ブラウザ・端末サイズ・授業での操作性は公開前に要確認。
