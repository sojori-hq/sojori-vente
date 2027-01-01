/**
 * Les plans tarifaires qu'un hôtel vend sur son site (« Flexible », « Non remboursable »…) pour un séjour.
 *
 * Prix et conditions viennent de srv-listing (`/listings/:id/plans`), jamais du navigateur. Un hôtel sans plan coché garde son prix unique.
 * Dès qu'il en a coché un, le site ne vend QUE ses plans : le prix du calendrier contournerait leurs règles (séjour minimum, fermetures).
 * Sans import (testé par `node --test`).
 */
export type AnnulationPlan = {
  /** Gratuite jusqu'à cet instant ; `null` : jamais gratuite. */
  gratuiteJusqua: string | null
  /** Retenu ensuite, hors taxes et frais. */
  retenue: number
  totale: boolean
  fuseau: string
}

export type PrixPlan = {
  baseNights: number
  basePrice: number
  weekendNights: number
  weekendPrice: number
  subtotal: number
  serviceFee: number
  tax: number
  total: number
}

export type PlanSite = {
  id: string
  /** Signe le prix ET les conditions montrés : srv-reservations refuse s'ils ont changé. */
  empreinte: string
  nom: string
  description: string | null
  /** `null` : pas de règle à lui, celle du logement s'applique. */
  annulation: AnnulationPlan | null
  prix: PrixPlan
}

/** `aucun` : prix unique. `illisible` : ne rien vendre. `plans` : les seuls prix du site (liste vide = rien à vendre à ces dates). */
export type LecturePlans = { etat: 'aucun' } | { etat: 'illisible' } | { etat: 'plans'; plans: PlanSite[] }

const nombreOk = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0
const CLES_PRIX = ['baseNights', 'basePrice', 'weekendNights', 'weekendPrice', 'subtotal', 'serviceFee', 'tax', 'total'] as const

function lirePlan(brut: unknown, nuits: number): PlanSite | null {
  if (!brut || typeof brut !== 'object') return null
  const p = brut as Record<string, unknown>
  const prix = p.prix as Record<string, unknown> | undefined
  if (typeof p.id !== 'string' || !/^[a-f0-9]{24}$/i.test(p.id) || typeof p.empreinte !== 'string' || !/^[a-f0-9]{64}$/i.test(p.empreinte)) return null
  if (typeof p.nom !== 'string' || !p.nom.trim() || !prix || !CLES_PRIX.every((c) => nombreOk(prix[c]))) return null
  const lu = Object.fromEntries(CLES_PRIX.map((c) => [c, prix[c]])) as PrixPlan
  if (!(lu.total > 0) || lu.baseNights + lu.weekendNights !== nuits) return null
  const a = p.annulation as Record<string, unknown> | null | undefined
  let annulation: AnnulationPlan | null = null
  if (a) {
    // Des conditions illisibles ne se devinent pas : ce plan n'est pas montré.
    if (typeof a !== 'object' || !nombreOk(a.retenue) || typeof a.totale !== 'boolean') return null
    if (a.gratuiteJusqua !== null && (typeof a.gratuiteJusqua !== 'string' || Number.isNaN(Date.parse(a.gratuiteJusqua)))) return null
    annulation = { gratuiteJusqua: a.gratuiteJusqua, retenue: a.retenue, totale: a.totale, fuseau: typeof a.fuseau === 'string' ? a.fuseau : 'Africa/Casablanca' }
  }
  return { id: p.id, empreinte: p.empreinte, nom: p.nom.trim(), description: typeof p.description === 'string' && p.description.trim() ? p.description.trim() : null, annulation, prix: lu }
}

/** La réponse de srv-listing. 404 : un service pas encore à jour, le site garde son prix unique. */
export function lirePlans(statut: number, corps: unknown, nuits: number): LecturePlans {
  if (statut === 404) return { etat: 'aucun' }
  const c = corps as { success?: unknown; data?: { configures?: unknown; plans?: unknown } } | null
  if (statut !== 200 || c?.success !== true || !Array.isArray(c.data?.plans)) return { etat: 'illisible' }
  if (c.data.configures !== true) return { etat: 'aucun' }
  return { etat: 'plans', plans: c.data.plans.flatMap((p) => lirePlan(p, nuits) ?? []) }
}

/** Le plan demandé, s'il est encore en vente ; et celui dont on montre le prix : le demandé, sinon le moins cher. */
export function choisirPlan(plans: PlanSite[], demande?: string): { choisi?: PlanSite; montre?: PlanSite } {
  const choisi = demande ? plans.find((p) => p.id === demande) : undefined
  return { ...(choisi ? { choisi } : {}), montre: choisi ?? [...plans].sort((a, b) => a.prix.total - b.prix.total)[0] }
}

/** La taxe de séjour de l'hôtel : en plus de ce que la carte paie (`montant` null : réglée, montant inconnu), ou comprise dans le prix. */
export type TaxeSejour = { statut: 'sur_place'; montant: number | null } | { statut: 'comprise' }

export function lireTaxe(brut: unknown): TaxeSejour | undefined {
  const t = brut as { statut?: unknown; montantMad?: unknown } | null | undefined
  if (t?.statut === 'comprise') return { statut: 'comprise' }
  if (t?.statut !== 'sur_place') return undefined
  return { statut: 'sur_place', montant: nombreOk(t.montantMad) && t.montantMad > 0 ? t.montantMad : null }
}

/** Ce que le séjour coûte en tout : payé en ligne + taxe de séjour réglée à l'hôtel. */
export const totalSejour = (paye: number, taxe: TaxeSejour | undefined): number => paye + (taxe?.statut === 'sur_place' ? (taxe.montant ?? 0) : 0)
