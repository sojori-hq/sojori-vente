import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { AnnonceAAccepterError, avecAnnonce, erreurAnnonce, lireAnnonces } from '../../lib/services/annonceHotel.ts'

// sojori-production#5003 (25/12/2026), ancien tunnel `/checkout/[id]` : l'annonce de l'hôtel avant de réserver.
const montree = { code: 'club', version: 'v2', langue: 'fr', texte: 'Le club voisin joue de la musique jusqu’à 3 h.' }
const corps = { listingId: 'ab'.repeat(12), checkIn: '2026-12-23', checkOut: '2026-12-25', payment: { method: 'card' as const } }

describe('ancien tunnel : annonce de l’hôtel', () => {
  it('sans annonce due : le corps d’avant, plus la langue ; jamais d’accord inventé', () => {
    const c = avecAnnonce(corps, 'fr', [], true)
    assert.deepEqual(c, { ...corps, langue: 'fr' })
  })
  it('annonce montrée, case pas cochée : aucun accord ; cochée : chacune dans sa version', () => {
    assert.equal('annonces' in avecAnnonce(corps, 'fr', [montree], false), false)
    assert.deepEqual(avecAnnonce(corps, 'fr', [montree], true).annonces, [{ code: 'club', version: 'v2', accepte: true }])
  })
  it('409 `annonce_a_accepter` : une erreur qui porte les textes ; entrées incomplètes écartées', () => {
    const e = erreurAnnonce(409, { code: 'annonce_a_accepter', annonces: [montree] })
    assert.ok(e instanceof AnnonceAAccepterError)
    assert.deepEqual((e as AnnonceAAccepterError).annonces, [montree])
  })
  it('sans texte lisible, `annonce_sans_texte` : pas en ligne ; réglage illisible : réessayer ; autre code : rien', () => {
    for (const r of [{ code: 'annonce_a_accepter', annonces: [] }, { code: 'annonce_sans_texte' }]) {
      const e = erreurAnnonce(409, r)
      assert.ok(e && !(e instanceof AnnonceAAccepterError))
      assert.match(e.message, /en ligne/)
    }
    assert.match(erreurAnnonce(503, { code: 'annonce_reglage_illisible' })?.message ?? '', /Réessayez/)
    assert.equal(erreurAnnonce(409, { code: 'UNPAID_RESERVATION_EXISTS' }), null)
    assert.equal(erreurAnnonce(500, null), null)
  })
  it('lireAnnonces : borné, texte coupé, jamais une autre forme', () => {
    assert.deepEqual(lireAnnonces('non'), [])
    // Toutes ou aucune : jamais une liste incomplète (409 sans fin).
    assert.deepEqual(lireAnnonces(Array.from({ length: 11 }, () => montree)), [])
    for (const mauvaise of [{ code: 'x', version: 'v1', texte: '  ' }, { code: 'y' }, { ...montree, version: 'v\u0001' }])
      assert.deepEqual(lireAnnonces([montree, mauvaise]), [], JSON.stringify(mauvaise))
    const incomplete = erreurAnnonce(409, { code: 'annonce_a_accepter', annonces: [montree, { code: 'y' }] })
    assert.ok(incomplete && !(incomplete instanceof AnnonceAAccepterError))
    assert.equal(lireAnnonces([{ ...montree, texte: 'a'.repeat(5000) }])[0]!.texte.length, 4000)
    assert.equal(lireAnnonces([{ ...montree, code: 'c'.repeat(41) }]).length, 0)
  })
})
