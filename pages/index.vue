<template>
  <TemplatesDefaultLayout>
    <div class="max-w-7xl mx-auto px-5">
      <AtomsHeading :level="1">ホームページ</AtomsHeading>
      <p class="text-lg text-gray-600 mb-10">
        Atomicデザインで構築されたNuxtプロジェクトのサンプルページです。
      </p>

      <div class="mt-10">
        <AtomsHeading :level="2">コンポーネント例</AtomsHeading>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          <MoleculesCard>
            <template #header>
              <AtomsHeading :level="3">Atoms - ボタン</AtomsHeading>
            </template>
            <div class="flex gap-3 flex-wrap">
              <AtomsButton variant="primary">Primary</AtomsButton>
              <AtomsButton variant="secondary">Secondary</AtomsButton>
              <AtomsButton variant="danger">Danger</AtomsButton>
            </div>
          </MoleculesCard>

          <MoleculesCard>
            <template #header>
              <AtomsHeading :level="3">Molecules - 検索フォーム</AtomsHeading>
            </template>
            <MoleculesSearchForm @search="handleSearch" />
            <p
              v-if="searchResult"
              class="mt-4 p-3 bg-blue-50 rounded text-blue-800">
              検索結果: {{ searchResult }}
            </p>
          </MoleculesCard>

          <MoleculesCard>
            <template #header>
              <AtomsHeading :level="3">Atoms - 入力フィールド</AtomsHeading>
            </template>
            <AtomsInput
              v-model="inputValue"
              label="名前"
              placeholder="名前を入力してください" />
            <p
              v-if="inputValue"
              class="mt-4 p-3 bg-blue-50 rounded text-blue-800">
              入力値: {{ inputValue }}
            </p>
          </MoleculesCard>
        </div>
      </div>
    </div>
  </TemplatesDefaultLayout>
</template>

<script setup lang="ts">
const inputValue = ref("");
const searchResult = ref("");

const handleSearch = (query: string) => {
  searchResult.value = query;
};
</script>
