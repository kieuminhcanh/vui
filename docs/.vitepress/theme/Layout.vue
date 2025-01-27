<template>
  <div v-if="frontmatter.home">
    <h1>{{ site.title }}</h1>
    <p>{{ site.description }}</p>
    <Content />
  </div>

  <div v-else>
    <Sidebar />
    <Main />
  </div>
</template>

<script setup lang="ts">
import { useData } from 'vitepress'

const { site, frontmatter } = useData()
</script>
