<template>
  <NuxtRouteAnnouncer>
    <template #default="{ message }">
      <p>Rerouted to {{ message }}.</p>
    </template>
  </NuxtRouteAnnouncer>

  <NuxtLoadingIndicator />

  <UApp :toaster="{ expand: false }">
    <NuxtLoadingIndicator />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
