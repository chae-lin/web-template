<script setup lang="ts"></script>

<template>
  <div>
    <header class="border-b p-4">Global Header</header>
    <main>
      <slot></slot>
    </main>
    <footer class="border-t p-4">Global Footer</footer>
  </div>
</template>
