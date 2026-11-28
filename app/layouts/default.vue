<template>
  <UTheme
    :props="{
      button: { variant: 'subtle' },
    }"
  >
    <NavigationBar class="select-none" />

    <UMain>
      <slot />
    </UMain>

    <Footer />
  </UTheme>
</template>
