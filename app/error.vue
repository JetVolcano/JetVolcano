<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
</script>

<template>
  <NuxtRouteAnnouncer>
    <template #default="{ message }">
      <p>Rerouted to {{ message }}.</p>
    </template>
  </NuxtRouteAnnouncer>

  <UApp :toaster="{ expand: false }">
    <NavigationBar class="select-none" />

    <UMain>
      <UError
        :error="error"
        :clear="{
          variant: 'ghost',
        }"
      />
    </UMain>

    <Footer />
  </UApp>
</template>
