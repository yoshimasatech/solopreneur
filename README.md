# Solopreneur Activity Hub

**じょん（UIHEON JEONG）** のソロプレナー × AI 1人会社（1人＋12体のAIチーム体制）の活動ハブサイトです。Spotify Desktop / Mobile Artist App に着想を得たダーク UI で、活動の5本柱・12体のAIチーム・公開中の iOS アプリ 17本・Now（Artist Pick）を一望できます。

- **公開 URL**: https://yoshimasatech.github.io/solopreneur/
- **自社アプリ（toC）**: https://komaranai.com/
- **法人AI導入・開発（toB）**: https://jeonglab.net/

## 構成

ビルド不要の軽量静的サイト（HTML / CSS / Vanilla JS + `data.json`）です。

```text
.
├── index.html   # メインページ（SEO / no-JS フォールバック付き）
├── styles.css   # Spotify着想ダークUIスタイル（デスクトップ2カラム＋モバイルミニプレイヤー）
├── app.js       # data.json 読み込み・絞り込みUI・Now Playing ハイライトツアー制御
├── data.json    # 5本柱・AIチーム12体・公開アプリ17本・Now の単一データソース
├── favicon.svg  # Spotify風ダーク＋グリーン ファビコン
└── og.png       # OGP 画像（1200×630）
```

## コンテンツの更新方法

メトリクス、AIエージェント一覧、公開アプリ、Now（今月の注力事項）などの更新は `data.json` を編集して `main` ブランチへ push するだけで反映されます。

```bash
# 1. data.json を編集（必要に応じて index.html のフォールバックも同期）
# 2. JSON 構文チェック
python3 -m json.tool data.json > /dev/null

# 3. コミット & main へ反映（GitHub Pages が自動更新）
git add data.json
git commit -m "Update solopreneur activity data"
git push origin main
```

### ローカルプレビュー

```bash
python3 -m http.server 8080
# http://localhost:8080/ をブラウザで開く
```

## カスタムドメインを後から設定する方法

HTML / CSS / JS 内のアセット参照はすべて相対パス（`./styles.css` など）になっているため、カスタムドメインのルート公開にもそのまま対応します。

1. リポジトリの **Settings → Pages → Custom domain** に希望ドメインを入力して保存（`CNAME` ファイルが作成されます）。
2. 利用中の DNS で対象ドメインの `CNAME` レコード（サブドメインの場合）または `A` / `AAAA` レコード（Apex ドメインの場合）を GitHub Pages に向ける。
3. DNS 反映後、**Enforce HTTPS** を有効化。
4. `index.html` の `canonical` / `og:url` / `og:image` / `twitter:image` と `data.json` の `meta.siteUrl` をカスタムドメインへ更新して push。
