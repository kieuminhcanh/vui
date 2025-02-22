<template>
  <table class="w-full text-left" ui-size="lg">
    <slot name="header">
      <thead>
        <tr>
          <th>
            Name
          </th>
          <th>Age</th>
          <th>Gender</th>
        </tr>
      </thead>
    </slot>
    <slot name="body">
      <tbody class="divide-y divide-gray-200">
        <tr>
          <td>John</td>
          <td>25</td>
          <td>Male</td>
        </tr>
        <tr>
          <td>Jane</td>
          <td>23</td>
          <td>Female</td>
        </tr>
      </tbody>
    </slot>
    <slot name="footer">
      <tfoot>
        <tr>
          <td>Total</td>
          <td>48</td>
          <td>2</td>
        </tr>
      </tfoot>
    </slot>
  </table>
</template>

<script lang="ts" setup>

</script>

<style>
  @reference "../../styles/index.css";

  @layer base {

    [data-ui~="size:lg"] {
      th,
      td {
        @apply px-6 py-4;
      }
    }
  }
</style>
