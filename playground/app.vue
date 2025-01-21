<template>
  <KContainer class="space-y-4">
    <KCard :ui="{ body: 'flex gap-4' }">
      <KButton to="/" icon="i-mdi-home">
        Home
      </KButton>
      <KButton to="/button">
        Button
      </KButton>
      <KButton to="/accordion">
        Accordion
      </KButton>
      <KButton to="/checkbox">
        Checkbox
      </KButton>
      <KButton to="/chip">
        Chip
      </KButton>
      <KButton to="/test">
        Test
      </KButton>
      <KButton to="https://google.com">
        Google
      </KButton>
    </KCard>
    <NuxtPage />
  </KContainer>
</template>

<script setup lang="ts">

</script>
