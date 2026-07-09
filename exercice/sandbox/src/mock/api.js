// API mockée : intercepte window.fetch pour répondre aux appels vers
// `https://api.shop.dev/products?category=…` sans réseau réel.
// Une latence est simulée pour rendre visibles l'état de chargement et la
// « race condition » lors d'un changement rapide de catégorie (un des points
// de l'exercice).
import { generateProducts } from './products'

const ALL = generateProducts()
const realFetch = window.fetch.bind(window)

window.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url
  if (url.includes('api.shop.dev/products')) {
    const category = new URL(url).searchParams.get('category')
    const data = category ? ALL.filter((p) => p.category === category) : ALL
    await new Promise((r) => setTimeout(r, 350)) // latence simulée
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }
  return realFetch(input, init)
}
