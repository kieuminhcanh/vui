<template>
  <KCard rounded="xl" divider>
    <template #header>
      <span class="title">
        This is title
      </span>
      <span class="subtitle">
        this is subtitle
      </span>
    </template>
    <div class="h-48 flex gap-2">
      <KAvatar size="xs" src="https://avatars.githubusercontent.com/u/4723114?v=4" alt="KAvatar" />
      <KAvatar size="sm" src="https://avatars.githubusercontent.com/u/4723114?v=4" alt="KAvatar" />
      <KAvatar size="md" src="https://avatars.githubusercontent.com/u/4723114?v=4" alt="KAvatar" />
      <KAvatar size="lg" src="https://avatars.githubusercontent.com/u/4723114?v=4" alt="KAvatar" />
      <KAvatar size="xl" src="https://avatars.githubusercontent.com/u/4723114?v=4" alt="KAvatar" />
      <KAvatar size="2xl" src="https://avatars.githubusercontent.com/u/4723114?v=4" alt="KAvatar" />
      <KAvatar size="3xl" src="https://avatars.githubusercontent.com/u/4723114?v=4" alt="KAvatar" />
    </div>
    <div class="space-x-4">
      <KButton size="xs">
        Button Text
      </KButton>
      <KButton
        size="sm"
        rounded="full"
        color="primary"
      >
        Button Text
      </KButton>
      <KButton size="md">
        Button Text
      </KButton>
      <KButton size="lg">
        Button Text
      </KButton>
      <KButton size="xl">
        Button Text
      </KButton>
      <KButton size="2xl">
        Button Text
      </KButton>
      <KButton size="3xl">
        Button Text
      </KButton>
    </div>
  </KCard>
</template>

<script lang="ts" setup>

</script>

<style lang="scss">

</style>
