// Présentateur d'entretien — serveur minimal, zéro dépendance (lib standard Node).
// Deux vues synchronisées via Server-Sent Events :
//   /control  → cockpit examinateur (ordi) : navigation + notes
//   /display  → écran candidat / salle (téléphone) : question courante en grand
const http = require('http')
const fs = require('fs')
const path = require('path')
const os = require('os')
const questions = require('./questions')

const PORT = process.env.PORT || 3000
const PUBLIC = path.join(__dirname, 'public')
const RESULTS_DIR = path.join(__dirname, 'results') // un fichier JSON par candidat
fs.mkdirSync(RESULTS_DIR, { recursive: true })

function slugify(name) {
  const s = (name || '')
    .toString()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // retire les accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return s || 'sans-nom'
}

let state = { index: 0 } // source de vérité : quelle slide est affichée
const clients = new Set() // connexions SSE ouvertes

function broadcast() {
  const payload = `data: ${JSON.stringify(state)}\n\n`
  for (const res of clients) res.write(payload)
}

function send(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type })
  res.end(body)
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  const { pathname } = url

  if (pathname === '/') {
    res.writeHead(302, { Location: '/control' })
    return res.end()
  }

  if (pathname === '/control' || pathname === '/display') {
    return fs.readFile(path.join(PUBLIC, pathname.slice(1) + '.html'), (err, data) => {
      if (err) return send(res, 404, 'text/plain', 'Not found')
      send(res, 200, 'text/html; charset=utf-8', data)
    })
  }

  if (pathname === '/api/questions') {
    // L'écran d'affichage ne reçoit jamais les réponses attendues.
    const withAnswers = url.searchParams.get('withAnswers') === '1'
    const list = questions.map((q) => (withAnswers ? q : { ...q, answer: undefined }))
    return send(res, 200, 'application/json; charset=utf-8', JSON.stringify(list))
  }

  if (pathname === '/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    })
    res.write(`data: ${JSON.stringify(state)}\n\n`)
    clients.add(res)
    const keepAlive = setInterval(() => res.write(': ping\n\n'), 25000)
    req.on('close', () => {
      clearInterval(keepAlive)
      clients.delete(res)
    })
    return
  }

  if (pathname === '/api/state' && req.method === 'POST') {
    let body = ''
    req.on('data', (c) => (body += c))
    req.on('end', () => {
      try {
        const { index } = JSON.parse(body || '{}')
        if (Number.isInteger(index) && index >= 0 && index < questions.length) {
          state = { index }
          broadcast()
        }
      } catch {
        /* corps invalide : on ignore */
      }
      send(res, 200, 'application/json', JSON.stringify(state))
    })
    return
  }

  // ── Dossiers candidats : un fichier JSON par candidat ──────────
  if (pathname === '/api/results' && req.method === 'GET') {
    const slug = url.searchParams.get('slug')
    if (slug) {
      // Un dossier précis (null si inexistant)
      return fs.readFile(path.join(RESULTS_DIR, slugify(slug) + '.json'), 'utf8', (err, data) => {
        send(res, err ? 404 : 200, 'application/json; charset=utf-8', err ? 'null' : data)
      })
    }
    // Liste des candidats (métadonnées seulement)
    return fs.readdir(RESULTS_DIR, (err, files) => {
      if (err) return send(res, 200, 'application/json', '[]')
      const list = files
        .filter((f) => f.endsWith('.json'))
        .map((f) => {
          try {
            const d = JSON.parse(fs.readFileSync(path.join(RESULTS_DIR, f), 'utf8'))
            return { slug: d.slug, candidate: d.candidate, date: d.date, updatedAt: d.updatedAt }
          } catch {
            return null
          }
        })
        .filter(Boolean)
        .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      send(res, 200, 'application/json; charset=utf-8', JSON.stringify(list))
    })
  }

  if (pathname === '/api/results' && req.method === 'POST') {
    let body = ''
    req.on('data', (c) => (body += c))
    req.on('end', () => {
      try {
        const d = JSON.parse(body || '{}')
        const slug = slugify(d.candidate)
        const file = path.join(RESULTS_DIR, slug + '.json')
        // Conserve la date de création si le dossier existe déjà (ou vient d'un renommage)
        let createdAt = Date.now()
        for (const s of [slug, d.renameFrom && slugify(d.renameFrom)].filter(Boolean)) {
          try {
            createdAt = JSON.parse(fs.readFileSync(path.join(RESULTS_DIR, s + '.json'), 'utf8')).createdAt
            break
          } catch {}
        }
        const record = {
          candidate: d.candidate || '',
          slug,
          date: d.date || '',
          createdAt,
          updatedAt: Date.now(),
          ratings: d.ratings || {},
          notes: d.notes || {},
        }
        fs.writeFileSync(file, JSON.stringify(record, null, 2))
        // Renommage : supprime l'ancien fichier
        if (d.renameFrom && slugify(d.renameFrom) !== slug) {
          try {
            fs.unlinkSync(path.join(RESULTS_DIR, slugify(d.renameFrom) + '.json'))
          } catch {}
        }
        send(res, 200, 'application/json', JSON.stringify({ ok: true, slug }))
      } catch {
        send(res, 400, 'application/json', JSON.stringify({ ok: false }))
      }
    })
    return
  }

  send(res, 404, 'text/plain', 'Not found')
})

server.listen(PORT, () => {
  const ip = getLanIp()
  console.log('\n  🎛️  Présentateur démarré\n')
  console.log(`  ▸ Contrôleur (ordi)  http://localhost:${PORT}/control`)
  console.log(`  ▸ Affichage (tél.)   http://${ip}:${PORT}/display`)
  console.log('\n  Le téléphone doit être sur le même réseau Wi-Fi.  (Ctrl+C pour quitter)\n')
})

function getLanIp() {
  for (const iface of Object.values(os.networkInterfaces())) {
    for (const net of iface) {
      const isV4 = net.family === 'IPv4' || net.family === 4
      if (isV4 && !net.internal) return net.address
    }
  }
  return 'localhost'
}
