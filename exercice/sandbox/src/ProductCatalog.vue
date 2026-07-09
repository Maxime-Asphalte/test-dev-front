<script setup>
import { ref, reactive, watch, onMounted } from 'vue'

const props = defineProps(['category'])

let products = ref([])
let search = ref('')
let loading = ref(false)
const state = reactive({ favorites: [] })

// Chargement initial
onMounted(async () => {
  loading.value = true
  const res = await fetch('https://api.shop.dev/products?category=' + props.category)
  products.value = await res.json()
  loading.value = false
})

// Rechargement quand la catégorie change
watch(() => props.category, async () => {
  loading.value = true
  const res = await fetch('https://api.shop.dev/products?category=' + props.category)
  products.value = await res.json()
  loading.value = false
})

// Filtrage + tri
function filteredProducts() {
  return products.value
    .filter((p) => p.name.toLowerCase().indexOf(search.value.toLowerCase()) != -1)
    .sort((a, b) => a.price - b.price)
}

function addFavorite(product) {
  state.favorites.push(product.id)
  product.isFavorite = true
}

function formatPrice(price) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price)
}

// Ajuste la mise en page au redimensionnement
window.addEventListener('resize', () => {
  document.querySelector('.catalog').style.minHeight = window.innerHeight + 'px'
})
</script>

<template>
  <div class="catalog">
    <input v-model="search" placeholder="Rechercher..." class="search" />

    <div v-if="loading">Chargement...</div>

    <ul class="list">
      <li v-for="(product, index) in filteredProducts()" :key="index" class="card">
        <img :src="product.image" width="200" />
        <h3>{{ product.name }}</h3>
        <p class="price">{{ formatPrice(product.price) }}</p>
        <button
          @click="addFavorite(product)"
          :style="'color:' + (product.isFavorite ? 'red' : 'gray')"
        >
          ♥
        </button>
      </li>
    </ul>
  </div>
</template>

<style>
.catalog {
  padding: 20px;
}
.list {
  display: flex;
  flex-wrap: wrap;
}
.card {
  width: 250px;
  margin: 10px;
}
.card img {
  width: 200px;
}
h3 {
  font-size: 18px !important;
}
.price {
  color: green;
}
</style>
