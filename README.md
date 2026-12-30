# Jotaro Sakurai — Portfolio Site

長岡工業高等専門学校 電子制御工学科 櫻井 丈太郎（Jotaro Sakurai / オンライン活動名：にしかわ）の個人ポートフォリオサイトです。

- **公開URL**: `https://nishikawa5515.dev/`
- **GitHub**: `https://github.com/nishikawa5515`
- **公開連絡先**: `contact@nishikawa5515.dev`

フレームワーク、ビルド工程、外部CDN、外部フォント、外部JavaScriptライブラリを使用せず、静的 HTML / CSS / JavaScript のみで構成しています。プライベートな Proxmox VE 環境上の Nginx で配信し、Cloudflare Tunnel 経由で公開しています。

---

## ファイル構成

```text
portfolio/
├── .github/
│   └── workflows/
│       └── validate.yml
├── scripts/
│   └── validate_site.py
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── og.png          # OGP画像（1200x630 PNG・公開前に配置）
    ├── favicon.png     # ファビコン（PNG・公開前に配置）
    ├── paw-cursor.svg  # 肉球のマウスカーソル
    └── (SNSアイコン画像)
```

※ 本文では軽量性と表現の正確性を優先し、仮のSVG画像は参照していません。ユキミルは情報カード、HomeLabは抽象構成図を HTML / CSS で描画しています。

---

## ローカル表示確認

```bash
python3 -m http.server 8080
```

ブラウザで `http://127.0.0.1:8080/` を開いて確認します。終了時は `Control + C` を押します。

## 猫と撫でた回数

頭を横になでるか「なでる」を押すと、撫でた回数が増えます。顔の上でマウスを左右に往復させるか、顔を横にドラッグすると、目と口が一時的に消えます。スマートフォンでは顔を横にスワイプできます。顔をこすっても回数は増えません。

このリポジトリには画面側のコードを収録しています。回数を記録する API は別サービスで、本番サイト（`https://nishikawa5515.dev`）でのみ利用します。ローカルでは猫と遊べますが、カウンターは非表示で、本番の回数は増えません。

「あなた」はそのブラウザで撫でた回数、「みんな」は全員の総回数です。「みんな」が増えて100の倍数になったときに特別なセリフが出ます。

## 自動検証の実行

GitHub Actions（`.github/workflows/validate.yml`）と同じ検証をローカルで実行できます。

```bash
python3 scripts/validate_site.py
```

---

## アセット一覧（OGP・Favicon・SNSアイコン）

画像はすべて `assets/` に配置し、差し替えやすい固定ファイル名で管理します。

| 用途 | ファイル名 | 推奨サイズ / 形式 | 参照箇所 |
| :--- | :--- | :--- | :--- |
| OGP画像 | `assets/og.png` | 1200×630px / PNG | `meta[property="og:image"]`（絶対URL） |
| ファビコン | `assets/favicon.png` | 512×512px または 64×64px / PNG | `link[rel="icon"]` |
| X（旧Twitter）アイコン | `assets/icon-x.png` | 40×40px 以上（表示 20×20px）/ PNG | Contact の SNS カード追加時 |
| YouTube アイコン | `assets/icon-youtube.png` | 40×40px 以上（表示 20×20px）/ PNG | Contact の SNS カード追加時 |
| note アイコン | `assets/icon-note.png` | 40×40px 以上（表示 20×20px）/ PNG | Contact の SNS カード追加時 |
| Zenn アイコン | `assets/icon-zenn.png` | 40×40px 以上（表示 20×20px）/ PNG | Contact の SNS カード追加時 |
| Qiita アイコン | `assets/icon-qiita.png` | 40×40px 以上（表示 20×20px）/ PNG | Contact の SNS カード追加時 |

SNSリンクを追加する場合は、`assets/` に該当アイコンを配置したうえで、`index.html` の `#contact` 内にあるコメントテンプレートをコピーして `href`・`src`・表示名を設定してください。

---

## 技術・設計方針

- **静的構成**: 外部リクエストを発生させず、`system-ui` フォントのみで高速に描画します。
- **軽量な動的表現**: 猫のリアクション、テーマ切り替え、モバイルメニュー開閉、`IntersectionObserver` によるセクション表示とナビゲーションの現在地強調を実装しています。
- **アクセシビリティ**: `prefers-reduced-motion: reduce` 時のアニメーション無効化、スキップリンク、キーボード操作対応、JavaScript 無効時の全コンテンツ閲覧に対応しています。
- **セキュリティ / CSP**: インラインスクリプトやインラインスタイルを使わず、`Content-Security-Policy: default-src 'self'` 下でそのまま動作します。

---

## 公開前の個人情報・セキュリティ確認

- 内部IPアドレス、ローカルホスト参照、CT/VM番号、MACアドレス、Tunnel ID・トークン、秘密鍵を含めないこと
- 写真や画像を追加する場合は Exif 情報（位置情報など）を削除すること
- 公開ディレクトリへ `.env`、鍵ファイル、運用台帳、設定メモなどの非公開ファイルを配置しないこと
