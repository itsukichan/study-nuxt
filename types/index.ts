// グローバルな型定義をここに追加できます

// 例: APIレスポンスの型定義
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

// 例: ユーザーの型定義
export interface User {
  id: string;
  name: string;
  email: string;
}

// Nuxtのランタイム設定の型定義
declare module '#app' {
  interface RuntimeConfig {
    // プライベートキー（サーバーサイドのみ）
    // apiSecret: string;
  }

  interface PublicRuntimeConfig {
    siteName: string;
    siteUrl: string;
    // apiBase?: string;
  }
}

