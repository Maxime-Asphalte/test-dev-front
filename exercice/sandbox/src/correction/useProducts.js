import { ref, watch, onUnmounted } from 'vue'

/**
 * Encapsule le chargement des produits d'une catégorie.
 * - Logique réseau sortie du composant (séparation des responsabilités).
 * - Une seule source de vérité pour fetch (plus de duplication onMounted/watch).
 * - Annulation des requêtes en vol => plus de race condition à la volée.
 * - Gestion d'erreur explicite.
 *
 * @param {import('vue').Ref<string>} category - ref réactive de la catégorie
 */
export function useProducts(category) {
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  let controller = null

  async function load(cat) {
    // Annule la requête précédente encore en vol
    controller?.abort()
    controller = new AbortController()

    loading.value = true
    error.value = null
    try {
      const res = await fetch(
        `https://api.shop.dev/products?category=${encodeURIComponent(cat)}`,
        { signal: controller.signal },
      )
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      products.value = await res.json()
    } catch (err) {
      if (err.name !== 'AbortError') error.value = err
    } finally {
      loading.value = false
    }
  }

  // `immediate: true` couvre le chargement initial ET les changements ultérieurs
  watch(category, load, { immediate: true })

  onUnmounted(() => controller?.abort())

  return { products, loading, error }
}
