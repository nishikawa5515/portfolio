# Jotaro Sakurai — Portfolio Site

## このサイトの目的

長岡工業高等専門学校 電子制御工学科に在籍する櫻井 丈太郎（Jotaro Sakurai）の、就職活動用個人ポートフォリオサイトです。

自宅サーバー（Proxmox VE / Linux / ZFS / 10GbE / Docker / 監視・バックアップ・復旧試験）の継続運用や、DCON2027作品「ユキミル」での企画・チームリーダー経験など、「つくって終わりではなく、運用し、直し、改善し続ける」姿勢を企業担当者へ分かりやすく伝えることを目的としています。

フレームワークやビルドツール、外部CDN・外部フォント・外部スクリプトに依存しない静的構成として設計しており、Nginxでそのまま配信できます。

---

## 現在の公開ステータス

- **ローカル表示**：Mac 上でのローカル表示確認済み
- **Cloudflare Tunnel 公開**：未実施（現在はセルフホスト公開の準備段階）
- **外部リンク・連絡先**：GitHub、note、メールアドレスは未確定のため、`index.html` 内で HTML コメントにより画面上では非表示（確定後に復元可能）
- **プロフィール写真枠**：画面上では非表示（今後の利用に備え `assets/profile-placeholder.svg` 自体は保持）
- **正式公開前に必須の更新**：フッターのホスティング表記（Cloudflare Tunnel 公開後の文章へ復元）および OGP メタタグ（`og:url`・`og:image`）の差し替えが必要

---

## ファイル構成

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── profile-placeholder.svg
    ├── homelab-placeholder.svg
    ├── yukimiru-placeholder.svg
    └── og-placeholder.svg
```

---

## Macでローカル表示する方法

ターミナルで `portfolio` ディレクトリへ移動し、Python標準の簡易HTTPサーバーを起動します。

```bash
cd portfolio
python3 -m http.server 8080
```

確認URL：

```text
http://127.0.0.1:8080
```

停止するときはターミナルで `Control + C` を押します。

---

## HTML / CSS / JavaScript の役割

- **`index.html`**
  - ページ構造、見出し階層、本文、OGPメタタグ、セマンティックHTMLおよびアクセシビリティ属性を定義します。
  - JavaScriptが無効な環境でも、すべての主要コンテンツとナビゲーションを閲覧できます。
- **`style.css`**
  - CSS変数によるライトモード／ダークモードの配色管理、余白・タイポグラフィ、レスポンシブレイアウト、`prefers-reduced-motion` 対応を担当します。
  - 外部フォントを使用せず、OS標準のシステムフォントで読みやすく表示します。
- **`script.js`**
  - スマートフォン表示時のメニュー開閉（`aria-expanded` 更新、`Escape` キーでの閉じる操作、メニュー外クリック・リンク選択時の自動クローズ、画面幅変更時の状態リセット）のみを担当する必要最小限のスクリプトです。

---

## 画像の差し替え方法

現在は用途が分かるSVGプレースホルダーを配置しています。本物の写真・図版へ差し替える際は、`assets/` ディレクトリに最適化済みの画像（JPG / PNG / WebP など）を配置し、`index.html` の `src` と `alt` を更新してください。

CSS側で `aspect-ratio` と `object-fit: cover` を指定しているため、差し替え後もレイアウトの縦横比は維持されます。

| 用途 | 現在のファイル | 推奨縦横比 | 現在の状態 / `index.html` の参照箇所 |
| :--- | :--- | :--- | :--- |
| プロフィール写真 | `assets/profile-placeholder.svg` | 1:1（正方形・600x600px以上） | 現在は画面上で非表示（ファイル自体は保持） |
| ユキミル（DCON2027） | `assets/yukimiru-placeholder.svg` | 16:9（1200x675px目安） | `#projects` 1件目の `<img>` |
| HomeLab | `assets/homelab-placeholder.svg` | 16:9（1200x675px目安） | `#projects` 2件目の `<img>` |
| OGP画像 | `assets/og-placeholder.svg` | 1.91:1（1200x630px推奨・PNG） | `<head>` 内の `meta[property="og:image"]`（公開前差し替え必須） |

**注意**：
- 写真に Exif 情報（位置情報など）が含まれていないか、公開前に必ず削除・確認してください。
- OGP画像（`og:image`）は多くのSNSでSVGが展開されないため、公開時は `1200x630` の PNG 画像を作成し、公開ドメイン付きの絶対URL（例：`https://example.com/assets/og.png`）へ更新することを推奨します。

---

## 正式公開前の更新・復元箇所

`index.html` 内に HTML コメントで更新・復元箇所を明記しています。正式公開前に以下をすべて確認・更新してください。

1. **OGPのサイトURL・画像URL（`<head>` 内・公開前差し替え必須）**
   - `meta[property="og:url"]`（仮値 `https://example.com/` を正式ドメインの絶対URLへ変更）
   - `meta[property="og:image"]`（仮の `assets/og-placeholder.svg` を正式なPNG画像の絶対URLへ変更）
2. **フッターのホスティング表記（`<footer class="site-footer">` 内・Cloudflare Tunnel 公開後に更新）**
   - 現在は準備段階の表記（`This website is being prepared for self-hosting on a private Proxmox VE environment.`）になっています。
   - Cloudflare Tunnel 経由での公開が完了したら、直上の HTML コメントに記載されている元の文章（`This website is self-hosted on a private Proxmox VE environment and published through Cloudflare Tunnel.`）へ戻してください。
3. **HeroセクションのGitHubボタン（`<section class="hero">` 内・現在はコメントアウトで非表示）**
   - 正式な GitHub プロフィール URL が確定したら、`href` を差し替えてコメントアウトを解除し復元してください。
4. **Contactセクション（`<section id="contact">` 内・現在はコメントアウトで非表示）**
   - 現在は暫定案内文のみを表示し、`.contact-list` 全体を HTML コメントで非表示にしています。
   - GitHub、note、Email の正式な情報が確定したら、案内文を更新したうえで `.contact-list` のコメントアウトを解除し、各 `href` と表示テキストを差し替えてください。

---

## Nginxへの配置（`/var/www/portfolio`）

ビルド処理は不要なため、`portfolio/` 内のファイルをそのままサーバーの `/var/www/portfolio` へ配置して配信できます。

### 配置構成例

```text
/var/www/portfolio/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── profile-placeholder.svg
    ├── homelab-placeholder.svg
    ├── yukimiru-placeholder.svg
    └── og-placeholder.svg
```

※ `README.md` は配信対象に含めず除外して配置することを推奨します。

### Nginx設定例（静的配信用）

```nginx
server {
    listen 127.0.0.1:8080;
    server_name example.com;

    root /var/www/portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    location ~* \.(css|js|svg|png|jpg|jpeg|webp)$ {
        expires 7d;
        add_header Cache-Control "public, max-age=604800";
    }
}
```

---

## Cloudflare Tunnelでの公開予定について

現在は Mac 上でのローカル表示確認段階であり、Cloudflare Tunnel による外部公開は未実施です。

将来的にプライベートな Proxmox VE 環境上の Nginx で静的配信し、Cloudflare Tunnel 経由で外部公開する構成を想定しています。

- ルーター側のポート開放を行わず、オリジンサーバーから Cloudflare 側へのアウトバウンド接続で公開します。
- Tunnel の設定値やトークン、オリジンの内部アドレスなどの設定情報は、このリポジトリおよび公開ディレクトリ（`/var/www/portfolio`）には一切含めない運用とします。

---

## 公開前の個人情報・セキュリティチェックリスト

公開前に以下の項目を必ず確認してください。

- [ ] 実在する内部IPアドレス（プライベートIP）が含まれていないか
- [ ] Tailscale の IPアドレスやマジックDNS名が含まれていないか
- [ ] SSH公開鍵・秘密鍵、SSH設定内容が含まれていないか
- [ ] Cloudflare Tunnel のトークンやアカウントIDが含まれていないか
- [ ] APIキー、パスワード、認証情報が含まれていないか
- [ ] 学籍番号、自宅住所、電話番号が含まれていないか
- [ ] サーバーの実ホスト名、Proxmoxノード名、管理画面URLが含まれていないか
- [ ] NASやSambaの共有名、ローカルの個人ファイル名が含まれていないか
- [ ] 本人の許可がない他人の氏名や写真が含まれていないか
- [ ] 写真のExif（GPS位置情報・撮影機材など）を削除したか
- [ ] 未確定の資格合格や未確定の採用・内定情報を記載していないか
- [ ] OGP（`og:url` / `og:image`）の仮値やフッターの準備中表記を正式公開用へ更新したか
- [ ] 非表示にしていた GitHub / note / Email の正式リンクを必要に応じて復元・更新したか

---

## サーバーへ秘密情報を置かない注意

- `/var/www/portfolio` 配下は公開領域のため、設定メモ、`.env`、鍵ファイル、バックアップアーカイブ、内部構成図、運用台帳の原本などを絶対に置かないでください。
- Git管理する場合は、公開用リポジトリに秘密情報や内部ネットワーク資料をコミットしないよう、事前に差分確認を行ってください。

---

## 更新方法

1. ローカル環境で `index.html` / `style.css` / `script.js` / `assets/` を編集します。
2. `python3 -m http.server 8080` でローカル起動し、PC幅・スマートフォン幅・ダークモード・JavaScript無効時の表示を確認します。
3. 上記「公開前の個人情報・セキュリティチェックリスト」を確認します。
4. 差分ファイルを `/var/www/portfolio` へ反映し、公開URLで表示とリンク動作を確認します。
