import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { accordsDe, codeDit, corpsPage, corpsReservation, creer, lireAccords, lireAnnonces, lireDemande, traiter, type Deps } from '../../lib/site/reservation.ts'

// #5003 (25/12/2026) : srv-reservations exige l'annonce de l'hôtel (motif `annonceObligatoire`) avant toute création.
// 409 `annonce_a_accepter` avec les textes ; la page les montre, case « J'ai lu et j'accepte », puis renvoie les accords.
const L = 'ab'.repeat(12)
const R = 'cd'.repeat(12)
const bon = { typeId: `${L}:${R}`, checkIn: '2026-12-23', checkOut: '2026-12-25', adults: 2, prenom: 'Test', nom: 'Essai', email: 'test@exemple.ma', telephone: '+212 600 000 000' }
const detail = { baseNights: 2, basePrice: 4000, weekendNights: 0, weekendPrice: 0, subtotal: 8000, serviceFee: 800, tax: 240, total: 9040 }
const montree = { code: 'club', version: 'v2', langue: 'en', texte: 'The club next door plays music until 3 am.' }
const reponse = (statut: number, j: unknown) => (async () => new Response(JSON.stringify(j), { status: statut, headers: { 'content-type': 'application/json' } })) as unknown as typeof fetch

describe('annonce de l’hôtel : la page', () => {
  it('sans annonce due : le corps d’avant, plus la langue ; jamais d’accord inventé', () => {
    const c = corpsPage({ ...bon, arrivee: '' }, 'en', [], true)
    assert.equal(c.langue, 'en')
    assert.equal('annonces' in c, false)
    assert.equal('arrivee' in c, false)
  })
  it('annonce montrée mais case pas cochée : aucun accord ; cochée : chacune dans sa version', () => {
    assert.equal('annonces' in corpsPage(bon, 'fr', [montree], false), false)
    assert.deepEqual(corpsPage(bon, 'fr', [montree], true).annonces, [{ code: 'club', version: 'v2', accepte: true }])
    assert.deepEqual(accordsDe([]), [])
  })
})

describe('annonce de l’hôtel : la route du site', () => {
  it('lit la langue et les accords du navigateur ; hors forme = refus net', () => {
    const d = lireDemande(JSON.stringify({ ...bon, langue: 'ar', annonces: [{ code: 'club', version: 'v2', accepte: true }] }))
    assert.equal(d?.langue, 'ar')
    assert.deepEqual(d?.annonces, [{ code: 'club', version: 'v2', accepte: true }])
    for (const mauvais of [{ langue: 'de' }, { annonces: 'oui' }, { annonces: [{ code: 'club', version: 'v2', accepte: false }] }, { annonces: [{ code: 'x'.repeat(41), version: 'v2', accepte: true }] }, { annonces: Array.from({ length: 11 }, () => ({ code: 'c', version: 'v', accepte: true })) }])
      assert.equal(lireDemande(JSON.stringify({ ...bon, ...mauvais })), null, JSON.stringify(mauvais))
    assert.deepEqual(lireAccords(undefined), [])
  })
  it('le corps de srv-reservations porte la langue et les accords ; sans eux, celui d’avant', () => {
    const avec = corpsReservation(lireDemande(JSON.stringify({ ...bon, langue: 'en', annonces: [{ code: 'club', version: 'v2', accepte: true }] }))!, { listingId: L }, detail, 'site-555', 'https://x.sojori.com')
    assert.equal(avec.langue, 'en')
    assert.deepEqual(avec.annonces, [{ code: 'club', version: 'v2', accepte: true }])
    const sans = corpsReservation(lireDemande(JSON.stringify(bon))!, { listingId: L }, detail, 'nommos', 'https://x.sojori.com')
    assert.equal('annonces' in sans || 'langue' in sans, false)
  })
  it('409 `annonce_a_accepter` : les textes reviennent à la page ; une entrée hors forme : refus net, jamais une liste incomplète', async () => {
    const c = corpsReservation(lireDemande(JSON.stringify(bon))!, { listingId: L }, detail, 'site-555', 'https://x.sojori.com')
    const r = await creer(c, 'https://api.test', reponse(409, { success: false, code: 'annonce_a_accepter', annonces: [montree] }))
    assert.deepEqual(r, { ok: false, statut: 409, code: 'ANNONCE_A_ACCEPTER', annonces: [montree] })
    // Une annonce écartée (texte vide, code trop long, caractère de contrôle) ou aucune : « pas en ligne », pas un 409 sans fin.
    for (const annonces of [[], [montree, { code: 'vide', version: 'v1', texte: '' }], [montree, { ...montree, code: 'c'.repeat(41) }], [montree, { ...montree, version: 'v\u0001' }]])
      assert.deepEqual(await creer(c, 'https://api.test', reponse(409, { success: false, code: 'annonce_a_accepter', annonces })), { ok: false, statut: 409, code: 'ANNONCE_SANS_TEXTE' }, JSON.stringify(annonces))
    assert.deepEqual(lireAnnonces(Array.from({ length: 11 }, () => montree)), [])
  })
  it('`annonce_sans_texte` : pas en ligne ; réglage illisible (503) : réessayer', async () => {
    const c = corpsReservation(lireDemande(JSON.stringify(bon))!, { listingId: L }, detail, 'site-555', 'https://x.sojori.com')
    assert.deepEqual(await creer(c, 'https://api.test', reponse(409, { success: false, code: 'annonce_sans_texte' })), { ok: false, statut: 409, code: 'ANNONCE_SANS_TEXTE' })
    assert.deepEqual(await creer(c, 'https://api.test', reponse(503, { success: false, code: 'annonce_reglage_illisible' })), { ok: false, statut: 503, code: 'PRICING_UNAVAILABLE' })
    assert.equal(codeDit('annonce_a_accepter'), 'ANNONCE_A_ACCEPTER')
  })
  it('traiter : le 409 et ses textes passent jusqu’à la page ; le second envoi coché crée la réservation', async () => {
    const corps: string[] = []
    const deps: Deps = {
      env: { SITE_RESERVATION_LIGNE_SLUGS: 'site-555', SITE_RESERVATION_LIGNE_TYPES: bon.typeId },
      limite: () => false,
      sejour: () => ({ arrivee: bon.checkIn, depart: bon.checkOut, voyageurs: 2, nuits: 2 }),
      ids: (id) => ({ listingId: id.split(':')[0] }),
      type: async () => ({ etat: 'libre', devis: { detail } }),
      creer: async (c) => {
        corps.push(JSON.stringify(c))
        return 'annonces' in c && c.annonces?.length
          ? { ok: true, paymentUrl: 'https://app.sojori.com/pay/X', reservationNumber: 'R1' }
          : { ok: false, statut: 409, code: 'ANNONCE_A_ACCEPTER', annonces: lireAnnonces([montree]) }
      },
    }
    const e = (brut: unknown) => ({ slug: 'site-555', brut: JSON.stringify(brut), ip: '1.2.3.4', hote: 'site-555.sites.sojori.com' })
    const premier = await traiter(e(corpsPage(bon, 'en', [], false)), deps)
    assert.deepEqual(premier, { statut: 409, corps: { success: false, code: 'ANNONCE_A_ACCEPTER', annonces: [montree] } })
    const second = await traiter(e(corpsPage(bon, 'en', [montree], true)), deps)
    assert.equal(second.statut, 200)
    assert.match(corps[1]!, /"annonces":\[\{"code":"club","version":"v2","accepte":true\}\]/)
    assert.match(corps[0]!, /"langue":"en"/)
  })
})
