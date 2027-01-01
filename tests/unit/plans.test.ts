import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { choisirPlan, lirePlans, lireTaxe, totalSejour, type PlanSite } from '../../lib/site/plans.ts'
import { encoreGratuite, phrasesPlan } from '../../lib/site/moteur-mots.ts'

const prix = (total: number) => ({ baseNights: 1, basePrice: 700, weekendNights: 1, weekendPrice: 700, subtotal: 1400, serviceFee: 140, tax: 42, total })
const brut = (id: string, total: number, annulation: unknown = null) => ({ id: id.repeat(24), empreinte: id.repeat(64), nom: `Tarif ${id}`, description: null, annulation, prix: prix(total) })
const rep = (plans: unknown[], configures = true) => ({ success: true, data: { configures, plans } })

describe('plans tarifaires du site', () => {
  it('aucun plan coché ou service pas encore à jour : prix unique ; panne : rien à vendre', () => {
    assert.deepEqual(lirePlans(200, rep([], false), 2), { etat: 'aucun' })
    assert.deepEqual(lirePlans(404, null, 2), { etat: 'aucun' })
    for (const [s, c] of [[503, { success: false }], [0, null], [200, { success: true, data: {} }]] as const) assert.deepEqual(lirePlans(s, c, 2), { etat: 'illisible' })
  })
  it('plans cochés mais aucun vendable : liste vide, jamais « prix unique »', () => {
    assert.deepEqual(lirePlans(200, rep([]), 2), { etat: 'plans', plans: [] })
  })
  it('un plan incomplet (nuit sans prix, conditions illisibles, identifiant faux) n’est pas montré', () => {
    const l = lirePlans(200, rep([brut('a', 1582), { ...brut('b', 1), id: 'x' }, brut('c', 1, { retenue: 'x' }), { ...brut('d', 1), prix: { ...prix(1), baseNights: 0 } }]), 2)
    assert.deepEqual(l.etat === 'plans' && l.plans.map((p) => p.nom), ['Tarif a'])
  })
  it('le prix montré est celui du plan choisi, sinon le moins cher ; un plan disparu n’est pas « choisi »', () => {
    const l = lirePlans(200, rep([brut('a', 1582), brut('b', 1424)]), 2) as { plans: PlanSite[] }
    assert.equal(choisirPlan(l.plans, 'a'.repeat(24)).choisi?.prix.total, 1582)
    assert.equal(choisirPlan(l.plans).montre?.prix.total, 1424)
    assert.equal(choisirPlan(l.plans, 'f'.repeat(24)).choisi, undefined)
    assert.equal(choisirPlan([]).montre, undefined)
  })
  it('conditions dites au voyageur : gratuite puis retenue, délai passé, non remboursable', () => {
    const p = (n: number) => `${n} MAD`
    const a = { gratuiteJusqua: '2027-05-27T14:00:00.000Z', retenue: 630, totale: false, fuseau: 'Africa/Casablanca' }
    const avant = Date.parse('2027-05-01T00:00:00Z')
    const apres = Date.parse('2027-05-28T00:00:00Z')
    assert.equal(encoreGratuite(a, avant), true)
    const dites = phrasesPlan(a, 'fr', p, avant)
    assert.match(dites[0], /gratuite jusqu’au 27 mai 2027/)
    assert.match(dites[1], /630 MAD/)
    assert.deepEqual(phrasesPlan(a, 'fr', p, apres), ['En cas d’annulation, 630 MAD sont retenus, hors taxes et frais.'])
    assert.deepEqual(phrasesPlan({ ...a, gratuiteJusqua: null, totale: true }, 'fr', p), ['Ce séjour n’est pas remboursable.'])
  })
  it('taxe de séjour : ajoutée au total quand elle se règle à l’hôtel, jamais inventée', () => {
    const t = lireTaxe({ statut: 'sur_place', montantMad: 104 })
    assert.equal(totalSejour(1424, t), 1528)
    assert.equal(totalSejour(1424, lireTaxe({ statut: 'comprise' })), 1424)
    assert.equal(totalSejour(1424, lireTaxe({ statut: 'sur_place', montantMad: null })), 1424)
    for (const v of [undefined, null, {}, 'x']) assert.equal(lireTaxe(v), undefined)
  })
})
