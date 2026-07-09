<script setup>
import { ref } from 'vue'
import ProductCatalog from './ProductCatalog.vue'
import { CATEGORIES } from './mock/products'

// Le sélecteur de catégorie permet de déclencher le `watch(props.category)`
// du composant — utile pour observer le rechargement (et la race condition
// si on change vite de catégorie).
const category = ref(CATEGORIES[0])
</script>

<template>
  <div class="app">
    <header class="app__head">
      <h1>Catalogue produits — exercice</h1>
      <label>
        Catégorie
        <select v-model="category">
          <option v-for="c in CATEGORIES" :key="c" :value="c">{{ c }}</option>
        </select>
      </label>
    </header>

    <!-- Composant à auditer / refactorer -->
    <ProductCatalog :category="category" />
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #1a1d23;
}
.app__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 20px;
  border-bottom: 1px solid #e5e7eb;
}
.app__head h1 {
  font-size: 1.1rem;
  margin: 0;
}
.app__head select {
  margin-left: 8px;
  padding: 4px 8px;
}
</style>
