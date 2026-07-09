<script setup>
import { ref, computed, toRef } from 'vue'
import { useProducts } from './useProducts'

const props = defineProps({
  category: { type: String, required: true },
})

// Logique réseau déléguée au composable
const { products, loading, error } = useProducts(toRef(props, 'category'))

const search = ref('')
const favorites = ref(new Set())

// Filtrage/tri en `computed` : mis en cache, recalculé seulement si une
// dépendance change (products / search), pas à chaque rendu.
const filteredProducts = computed(() => {
  const term = search.value.trim().toLowerCase()
  return products.value
    .filter((p) => p.name.toLowerCase().includes(term))
    .sort((a, b) => a.price - b.price)
})

function toggleFavorite(id) {
  // Source de vérité unique : on ne mute pas l'objet produit reçu de l'API
  favorites.value.has(id) ? favorites.value.delete(id) : favorites.value.add(id)
}

const priceFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
})
const formatPrice = (price) => priceFormatter.format(price)
</script>

<template>
  <div class="catalog">
    <input v-model="search" placeholder="Rechercher..." class="search" />

    <p v-if="loading">Chargement...</p>
    <p v-else-if="error" role="alert">Une erreur est survenue.</p>

    <ul v-else class="list">
      <li v-for="product in filteredProducts" :key="product.id" class="card">
        <img
          :src="product.image"
          :alt="product.name"
          width="200"
          height="200"
          loading="lazy"
        />
        <h3 class="card__title">{{ product.name }}</h3>
        <p class="price">{{ formatPrice(product.price) }}</p>
        <button
          class="fav"
          :class="{ 'fav--active': favorites.has(product.id) }"
          :aria-pressed="favorites.has(product.id)"
          @click="toggleFavorite(product.id)"
        >
          ♥
        </button>
      </li>
    </ul>
  </div>
</template>

<!-- `scoped` : plus de fuite de styles vers le reste de l'app -->
<style scoped>
.catalog {
  padding: 1.25rem;
}

/* Grid responsive : les cartes se réagencent selon la largeur dispo */
.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.card__title {
  font-size: 1.125rem; /* plus de !important */
}

.card img {
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.price {
  color: #157347;
}

.fav {
  color: gray;
  cursor: pointer;
}
.fav--active {
  color: red;
}
</style>

<!--
  Notes de refacto (pour l'entretien) :
  - Pistes non traitées ici mais à mentionner : extraire <ProductCard> en
    composant dédié ; debounce du champ recherche ; virtualisation de la liste
    (vue-virtual-scroller) si plusieurs centaines/milliers d'items ; pagination
    ou chargement incrémental côté API.
-->
