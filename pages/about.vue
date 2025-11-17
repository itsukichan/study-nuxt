<template>
  <TemplatesDefaultLayout>
    <div class="max-w-7xl mx-auto px-5">
      <AtomsHeading :level="1">About</AtomsHeading>

      <MoleculesCard>
        <template #header>
          <AtomsHeading :level="2">Atomicデザインについて</AtomsHeading>
        </template>
        <div class="leading-loose">
          <p>
            Atomicデザインは、UIコンポーネントを5つのレベルに分類するデザイン手法です。
          </p>
          <ul class="mt-5 pl-6 list-disc">
            <li class="mb-3">
              <strong class="text-blue-600">Atoms（原子）:</strong>
              最小単位のコンポーネント（ボタン、入力フィールドなど）
            </li>
            <li class="mb-3">
              <strong class="text-blue-600">Molecules（分子）:</strong>
              Atomsを組み合わせたコンポーネント（検索フォームなど）
            </li>
            <li class="mb-3">
              <strong class="text-blue-600">Organisms（有機体）:</strong>
              MoleculesやAtomsを組み合わせた複雑なコンポーネント（ヘッダー、フッターなど）
            </li>
            <li class="mb-3">
              <strong class="text-blue-600">Templates（テンプレート）:</strong>
              Organismsを配置したページレイアウト
            </li>
            <li class="mb-3">
              <strong class="text-blue-600">Pages（ページ）:</strong>
              Templatesに実際のコンテンツを入れたもの
            </li>
          </ul>
        </div>
      </MoleculesCard>
    </div>
  </TemplatesDefaultLayout>
</template>

<script setup lang="ts">
// About page
</script>
