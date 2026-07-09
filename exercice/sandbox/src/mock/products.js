// Données de démonstration pour l'exercice — aucune connexion réseau requise.
export const CATEGORIES = ['audio', 'peripheriques', 'ecrans']

const NAMES = {
  audio: ['Casque sans fil', 'Écouteurs intra', 'Enceinte Bluetooth', 'Micro USB', 'Barre de son', 'Casque studio'],
  peripheriques: ['Clavier mécanique', 'Souris ergonomique', 'Tapis XL', 'Webcam HD', 'Hub USB-C', 'Manette'],
  ecrans: ['Écran 24"', 'Écran 27" 4K', 'Écran ultrawide', 'Écran portable', 'Dalle IPS', 'Écran incurvé'],
}

// Volontairement volumineux (60 par catégorie) : le problème d'absence de
// pagination / virtualisation devient observable dans le composant à auditer.
export function generateProducts(perCategory = 60) {
  const products = []
  let id = 1
  for (const category of CATEGORIES) {
    const pool = NAMES[category]
    for (let i = 0; i < perCategory; i++) {
      products.push({
        id,
        name: `${pool[i % pool.length]} — modèle ${i + 1}`,
        price: Math.round((((id * 37) % 480) + 19.99) * 100) / 100,
        image: `https://picsum.photos/seed/cat-${id}/300/300`,
        category,
      })
      id++
    }
  }
  return products
}
