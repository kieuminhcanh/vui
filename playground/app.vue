<template>
  <KContainer>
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
    </KCard>
    <NuxtPage />
  </KContainer>
</template>

<script setup lang="ts">

</script>
