// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },

  // サイトの基本情報（環境変数から読み込むことも可能）
  app: {
    head: {
      title: 'Nuxt Atomic Design Template',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'VueとNuxtを使用したAtomicデザインのテンプレートプロジェクト',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  // モジュール
  modules: ['@nuxtjs/tailwindcss'],

  // CSS
  css: ['~/assets/css/main.css'],

  // TypeScript設定
  typescript: {
    strict: true,
    // 開発時の型チェックは無効化（npm run typecheckで実行可能）
    // ビルド時のみ型チェックを実行する場合は true に設定
    typeCheck: false,
  },

  // ランタイム設定（環境変数）
  // 環境変数を使用する場合、.envファイルに設定し、ここで参照できます
  // 使用例: const config = useRuntimeConfig(); config.public.siteName
  runtimeConfig: {
    // プライベートキー（サーバーサイドのみ）
    // 環境変数から読み込む場合: process.env.API_SECRET
    // apiSecret: '',

    // パブリックキー（クライアントサイドでも利用可能）
    public: {
      // 環境変数から読み込む場合: process.env.API_BASE
      // apiBase: 'https://api.example.com',
      siteName: 'Nuxt Atomic Design Template', // 環境変数: SITE_NAME
      siteUrl: 'http://localhost:3000', // 環境変数: SITE_URL
    },
  },

  // ビルド設定
  build: {
    transpile: [],
  },

  // 開発サーバー設定
  devServer: {
    port: 3000,
    host: 'localhost',
  },
});
