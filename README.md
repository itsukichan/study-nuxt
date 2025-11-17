# Nuxt Atomic Design Template

Vue 3とNuxt 3を使用した、Atomicデザインに基づく汎用的なテンプレートプロジェクトです。TypeScriptとTailwind CSSを統合し、すぐに使える設定が整っています。

## 特徴

- 🎨 **Atomic Design**: 再利用可能なコンポーネント構造
- ⚡ **Nuxt 3**: 最新のNuxtフレームワーク
- 💎 **TypeScript**: 型安全性の確保
- 🎨 **Tailwind CSS**: ユーティリティファーストのCSS
- 🔧 **ESLint & Prettier**: コード品質の維持
- 📦 **すぐに使える設定**: 開発に必要な設定がすべて含まれています

## プロジェクト構成

このプロジェクトはAtomicデザインの原則に基づいて構成されています：

```text
components/
├── atoms/          # 最小単位のコンポーネント（Button, Input, Headingなど）
├── molecules/      # Atomsを組み合わせたコンポーネント（SearchForm, Cardなど）
├── organisms/      # 複雑なコンポーネント（Header, Footerなど）
└── templates/      # ページレイアウト（DefaultLayoutなど）

pages/              # 実際のページコンポーネント
assets/              # 静的アセット（CSS、画像など）
```

## クイックスタート

### 1. リポジトリのクローン

```bash
git clone <repository-url>
cd study-nuxt
```

または、このテンプレートを新しいプロジェクトとして使用する場合：

```bash
# 新しいディレクトリを作成
mkdir my-project
cd my-project

# このテンプレートをコピー
git clone <repository-url> .
# または、GitHubのテンプレート機能を使用
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 環境変数の設定

`env.example`をコピーして`.env`ファイルを作成し、必要に応じて値を設定してください：

```bash
cp env.example .env
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## 利用可能なスクリプト

```bash
# 開発サーバーの起動
npm run dev

# プロダクションビルド
npm run build

# 静的サイトの生成
npm run generate

# ビルド後のプレビュー
npm run preview

# コードのリント
npm run lint

# コードのリントと自動修正
npm run lint:fix

# コードのフォーマット
npm run format

# TypeScriptの型チェック
npm run typecheck
```

## カスタマイズ方法

### サイト情報の変更

`nuxt.config.ts`の`app.head`セクションでサイトのタイトルやメタ情報を変更できます。また、環境変数を使用することも可能です。

```typescript
app: {
  head: {
    title: 'あなたのサイト名',
    meta: [
      { name: 'description', content: 'サイトの説明' },
    ],
  },
}
```

### ブランドカラーの変更

`tailwind.config.js`の`theme.extend.colors`セクションでブランドカラーをカスタマイズできます。

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // あなたのブランドカラーを設定
      },
    },
  },
}
```

### 環境変数の設定

`.env`ファイルで環境変数を設定できます。`env.example`を参考にしてください。

- `SITE_NAME`: サイト名
- `SITE_URL`: サイトのURL

## Atomicデザインのレベル

### Atoms（原子）

最小単位のコンポーネント。これ以上分割できない基本的なUI要素。

- `Button`: ボタンコンポーネント（primary/secondary/danger、サイズ指定可能）
- `Input`: 入力フィールドコンポーネント（ラベル、エラー表示対応）
- `Heading`: 見出しコンポーネント（h1-h6対応）

### Molecules（分子）

Atomsを組み合わせた、より複雑なコンポーネント。

- `SearchForm`: 検索フォーム（Input + Button）
- `Card`: カードコンポーネント（header/body/footerスロット）

### Organisms（有機体）

MoleculesやAtomsを組み合わせた、ページの一部を構成する大きなコンポーネント。

- `Header`: ヘッダーコンポーネント（ロゴ + ナビゲーション）
- `Footer`: フッターコンポーネント

### Templates（テンプレート）

Organismsを配置したページレイアウト。

- `DefaultLayout`: デフォルトレイアウト（Header + Main + Footer）

### Pages（ページ）

Templatesに実際のコンテンツを入れた、最終的なページ。

- `index.vue`: ホームページ
- `about.vue`: Aboutページ

## 技術スタック

- **Vue 3**: プログレッシブなJavaScriptフレームワーク
- **Nuxt 3**: Vue.jsのメタフレームワーク
- **TypeScript**: 型安全性を提供するJavaScriptのスーパーセット
- **Tailwind CSS**: ユーティリティファーストのCSSフレームワーク
- **ESLint**: コードの品質を保つためのリンター
- **Prettier**: コードフォーマッター

## スタイリング

このプロジェクトはTailwind CSSを使用してスタイリングされています。すべてのコンポーネントはTailwindのユーティリティクラスを使用して実装されており、カスタムCSSは最小限に抑えられています。

### Tailwindのカスタマイズ

`tailwind.config.js`でTailwindの設定をカスタマイズできます。ブランドカラーやフォント、スペーシングなどを設定してください。

## 開発ガイド

### コーディングルール

このプロジェクトには厳格なコーディングルールが設定されています：

- **TypeScript必須**: すべてのコードはTypeScriptで記述
- **Composition API**: `<script setup>`のみ使用
- **Tailwind CSS**: カスタムCSSは使用しない
- **Atomic Design**: コンポーネントは適切なレベルに配置

詳細は以下のファイルを参照してください：
- `.claude.md` - Claude AI用のプロジェクトルール
- `.cursorrules` - Cursor/Agent用のコーディングルール

### 新しいコンポーネントの追加

1. **Atoms**: `components/atoms/`に追加
   - 最小単位のコンポーネント（Button, Input, Headingなど）
   - 他のコンポーネントに依存しない

2. **Molecules**: `components/molecules/`に追加
   - Atomsを組み合わせたコンポーネント（SearchForm, Cardなど）
   - Atomsのみをインポート

3. **Organisms**: `components/organisms/`に追加
   - 複雑なコンポーネント（Header, Footerなど）
   - MoleculesやAtomsをインポート

4. **Templates**: `components/templates/`に追加
   - ページレイアウト
   - Organismsを配置

### 新しいページの追加

`pages/`ディレクトリに`.vue`ファイルを追加すると、自動的にルーティングが生成されます。

### TypeScriptの型定義

型定義は各コンポーネント内で定義されています。共通の型定義が必要な場合は、`types/`ディレクトリを作成して管理できます。

### コード品質チェック

コミット前に以下を実行してください：

```bash
# リントチェック
npm run lint

# 自動修正
npm run lint:fix

# コードフォーマット
npm run format

# 型チェック
npm run typecheck
```

## Git管理

### 初期セットアップ

```bash
# Gitリポジトリの初期化（まだの場合）
git init

# リモートリポジトリの追加
git remote add origin <your-repository-url>

# 初回コミット
git add .
git commit -m "Initial commit: Nuxt Atomic Design Template"

# メインブランチにプッシュ
git branch -M main
git push -u origin main
```

### ブランチ戦略

- `main`: 本番環境用の安定したブランチ
- `develop`: 開発用のブランチ
- `feature/*`: 新機能開発用のブランチ
- `fix/*`: バグ修正用のブランチ

### コミットメッセージの規約

明確で簡潔なコミットメッセージを心がけてください：

```
feat: 新機能の追加
fix: バグ修正
docs: ドキュメントの更新
style: コードスタイルの変更（フォーマットなど）
refactor: リファクタリング
test: テストの追加・修正
chore: ビルドプロセスやツールの変更
```

### コミット前のチェック

```bash
# コードのリント
npm run lint

# 自動修正
npm run lint:fix

# コードフォーマット
npm run format

# 型チェック
npm run typecheck
```

## デプロイ

### 静的サイトとしてデプロイ

```bash
npm run generate
```

生成された`.output/public`ディレクトリを静的ホスティングサービスにデプロイできます。

### Node.jsサーバーとしてデプロイ

```bash
npm run build
npm run preview
```

## ライセンス

MIT License - 詳細は[LICENSE](LICENSE)ファイルを参照してください。

## 貢献

プルリクエストやイシューの報告を歓迎します！

1. このリポジトリをフォーク
2. フィーチャーブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'feat: Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを開く
