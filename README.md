# Webpack 開発環境テンプレート

このプロジェクトは、以下の機能を備えた Webpack 開発環境のテンプレートです：

## ✅ 主な機能

- SCSS のコンパイル  
- Pug テンプレートと `page.json` によるデータ挿入  
- 画像の圧縮と WebP の生成（本番ビルド時）  
- ライブリロード対応の開発サーバー  
- 本番用ビルドでの JS/CSS/画像の圧縮  
- 出力先ディレクトリの切り替え（開発: `dist/`, 本番: `docs/`）

---

## 📁 ディレクトリ構成

├── dist/ # 開発用出力
├── docs/ # 本番用出力
├── src/
│ ├── pug/
│ │ ├── data/
│ │ │ └── page.json
│ │ ├── _layout.pug
│ │ ├── about.pug
│ │ └── index.pug
│ ├── images/
│ ├── js/
│ │ ├── main.js
│ │ └── module.js
│ └── scss/
│ └── style.scss
├── webpack.common.js
├── webpack.dev.js
├── webpack.prod.js
└── package.json

yaml
コピーする
編集する

---

## 🚀 セットアップ手順

### 1. 依存パッケージのインストール

```bash
npm install
```
### 2. 開発サーバー起動（dist/ に出力、ライブリロード）
```bash
npm run dev
```
### 3. 本番ビルド（docs/ に出力、圧縮・最適化）
```bash
npm run build
```
## ⚙️ 技術スタック & ツール
+Webpack 5
+SCSS（sass-loader, css-loader, style-loader, MiniCssExtractPlugin）
+Pug（pug-loader, html-webpack-plugin）
+JSON 読み込みによる Pug 変数注入
+開発用：webpack-dev-server
+画像最適化：image-minimizer-webpack-plugin, imagemin-webp
+本番ビルド時の圧縮：TerserPlugin, CssMinimizerPlugin

## 🔧 注意点
+_layout.pug のように先頭が _ のファイルは自動的に出力対象から除外されます。
+SCSS ローダーは webpack.common.js ではなく webpack.dev.js / webpack.prod.js に個別定義してください。
+WebP は本番ビルド時にのみ生成されます。

## 🧪 テスト
以下のコマンドで出力を確認できます：

```bash
npm run dev    # http://localhost:8080 にアクセス
npm run build  # docs/ フォルダ内を確認
```
## 📝 ライセンス
MIT
