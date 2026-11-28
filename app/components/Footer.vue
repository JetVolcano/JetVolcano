<template>
  <USeparator
    :avatar="{
      src: '/favicon.ico',
      class: 'rounded-md',
      loading: 'lazy',
    }"
  />

  <UFooter>
    <template #left> </template>

    <template #default> </template>

    <template #right>
      <ColorModeButton />

      <IconLink
        tooltip="Check out my Github!"
        link="https://github.com/JetVolcano"
        icon="simple-icons:github"
      />

      <IconLink
        tooltip="Go to my Modrinth profile!"
        link="https://modrinth.com/user/JetVolcano"
        icon="simple-icons:modrinth"
        class="hover:text-[#00af5c]"
      />
    </template>
  </UFooter>
</template>
