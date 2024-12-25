<template>
  <div class="container mx-auto space-y-6">
    <KCard
      width="1/2"
      :ui="{
        footer: 'flex',
      }"
    >
      <template #header="{ expand, isExpand }">
        <h3 class="title">
          Title {{ isExpand }} {{ state.expand }}
        </h3>
        <p class="subtitle">
          This is subtitle
        </p>
        <KButton @click="expand">
          Button
        </KButton>
      </template>
      <template #default>
        <div>
          <label for="email" class="">Your email</label>
          <input
            id="email"
            type="email"
            name="email"
            class=""
            placeholder="name@company.com"
            required
          >
        </div>
        <div>
          <label for="password" class="">Your password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="••••••••"
            class=""
            required
          >
        </div>
        <div class="flex items-start">
          <div class="flex items-start">
            <div class="flex items-center h-5">
              <input
                id="remember"
                type="checkbox"
                value=""
                class=""
                required
              >
            </div>
            <label for="remember" class="">Remember me</label>
          </div>
          <a href="#" class="">Lost Password?</a>
        </div>
      </template>
      <template #footer>
        <KButton @click="state.expand = !state.expand">
          Button
        </KButton>
        <KButton>Button</KButton>
        <KButton>Button</KButton>
        <pre>
          {{ $refs }}
        </pre>
      </template>
    </KCard>
    <KCard
      width="1/2"
      :ui="{
        footer: 'flex',
      }"
    >
      <template #header="{ expand, isExpand }">
        <h3 class="title">
          Title {{ isExpand }} {{ state.expand }}
        </h3>
        <p class="subtitle">
          This is subtitle
        </p>
        <KButton @click="expand">
          Button
        </KButton>
      </template>
      <template #default>
        <div>
          <label for="email" class="">Your email</label>
          <input
            id="email"
            type="email"
            name="email"
            class=""
            placeholder="name@company.com"
            required
          >
        </div>
        <div>
          <label for="password" class="">Your password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="••••••••"
            class=""
            required
          >
        </div>
        <div class="flex items-start">
          <div class="flex items-start">
            <div class="flex items-center h-5">
              <input
                id="remember"
                type="checkbox"
                value=""
                class=""
                required
              >
            </div>
            <label for="remember" class="">Remember me</label>
          </div>
          <a href="#" class="">Lost Password?</a>
        </div>
      </template>
      <template #footer>
        <KButton @click="state.expand = !state.expand">
          Button
        </KButton>
        <KButton>Button</KButton>
        <KButton>Button</KButton>
        <pre>
          {{ $refs }}
        </pre>
      </template>
    </KCard>
    <KCard
      width="1/2"
      :ui="{
        footer: 'flex',
      }"
    >
      <template #header="{ expand, isExpand }">
        <h3 class="title">
          Title {{ isExpand }} {{ state.expand }}
        </h3>
        <p class="subtitle">
          This is subtitle
        </p>
        <KButton @click="expand">
          Button
        </KButton>
      </template>
      <template #default>
        <div>
          <label for="email" class="">Your email</label>
          <input
            id="email"
            type="email"
            name="email"
            class=""
            placeholder="name@company.com"
            required
          >
        </div>
        <div>
          <label for="password" class="">Your password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="••••••••"
            class=""
            required
          >
        </div>
        <div class="flex items-start">
          <div class="flex items-start">
            <div class="flex items-center h-5">
              <input
                id="remember"
                type="checkbox"
                value=""
                class=""
                required
              >
            </div>
            <label for="remember" class="">Remember me</label>
          </div>
          <a href="#" class="">Lost Password?</a>
        </div>
      </template>
      <template #footer>
        <KButton @click="state.expand = !state.expand">
          Button
        </KButton>
        <KButton>Button</KButton>
        <KButton>Button</KButton>
        <pre>
          {{ $refs }}
        </pre>
      </template>
    </KCard>
  </div>
</template>

<script setup lang="ts">
const state = reactive({
  expand: true,
})
</script>
