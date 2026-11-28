<script setup lang="ts">
import { LazyUPageHero, UButton, UContainer } from "#components";

const route = useRoute();
const fullPath: Ref<string> = computed(() => route.fullPath as string);
const { data: page, error } = await useFetch<TypedDocument>(`/api/content${fullPath.value}`);
if (error.value) {
  throw error.value;
}

let frontmatter: Partial<Frontmatter> = {};
if (page.value != null) {
  frontmatter = page.value.frontmatter;
}

if (frontmatter.head) {
  useHead(frontmatter.head);
}

const components = {
  hero: LazyUPageHero,
  button: UButton,
  container: UContainer,
};
</script>

<template>
  <LazyMarkdownDocument :value="page" :components="components" />
</template>
