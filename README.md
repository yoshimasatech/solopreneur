# Solopreneur Activity Hub

**じょん（UIHEON JEONG）** のソロプレナー × AI 1人会社（1人＋15体のAIチーム体制）の活動ハブサイトです。Spotify ダーク UI の操作性と Shopify Editions / Live Globe に着想を得たオブシディアン・ガラスデザインを融合し、活動の5本柱・3D回転地球儀＆Tailscaleインフラ構成・15体のAIチーム・実アイコン付き公開iOSアプリ17本・Now（Artist Pick）を一望できます。

- **公開 URL**: https://yoshimasatech.github.io/solopreneur/
- **自社アプリ（toC）**: https://komaranai.com/
- **法人AI導入・開発（toB）**: https://jeonglab.net/

## 構成

ビルド不要の軽量静的サイト（HTML / CSS / Vanilla JS + `data.json`）です。

```text
.
├── index.html          # メインページ（SEO / no-JS フォールバック付き）
├── styles.css          # オブシディアン・ダークスタジオUI（デスクトップ2カラム＋モバイルミニプレイヤー）
├── app.js              # data.json 読み込み・3Dドットマトリクス地球儀・Tailscaleトポロジー・絞り込みUI・Now Playing制御
├── data.json           # 5本柱・インフラ構成・AIチーム15体・公開アプリ17本・Now の単一データソース
├── assets/icons/*.png  # 公開中の自社iOSアプリ17本の公式アプリアイコン
├── favicon.svg         # オリジナル幾何学ブランドエンブレム
└── og.png              # OGP 画像（1200×630）
```

## コンテンツの更新方法

メトリクス、インフラ構成、AIエージェント一覧、公開アプリ、Now（今月の注力事項）などの更新は `data.json` を編集して `main` ブランチへ push するだけで反映されます。

```bash
# 1. data.json を編集（必要に応じて index.html のフォールバックも同期）
# 2. JSON 構文チェック
python3 -m json.tool data.json > /dev/null

# 3. コミット & main へ反映（GitHub Pages が自動更新）
git add .
git commit -m "Update solopreneur activity data"
git push origin main
```

### ローカルプレビュー

```bash
python3 -m http.server 8080
# http://localhost:8080/ をブラウザで開く
```
