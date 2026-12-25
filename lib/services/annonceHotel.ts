/**
 * L'annonce de l'hôtel avant de réserver (sojori-production#5003) pour l'ancien tunnel `/checkout/[id]` (CheckoutFlow).
 * srv-reservations exige, pour un motif `annonceObligatoire` du logement, l'accord du voyageur dans SA version :
 * 409 `annonce_a_accepter` avec les textes, puis le même corps avec `annonces[{code, version, accepte: true}]`.
 * Sans motif dû (tous les hôtels tant que le réglage n'est pas posé), rien ne change. Sans import : testé par `node --test`.
 */

/** Une annonce à montrer, telle que srv-reservations la rend. */
export type AnnonceAMontrer = { code: string; version: string; langue: string; texte: string }
/** Un accord du voyageur. */
export type AnnonceAcceptee = { code: string; version: string; accepte: true }

const ANNONCES_MAX = 10
const TEXTE_MAX = 4000
/** Code et version : renvoyés tels quels, comparés exactement par srv-reservations (même borne que son schéma : 40). */
const CODE = /^[^\u0000-\u001f]{1,40}$/

/** L'accord du voyageur est demandé : les textes à montrer viennent avec. */
export class AnnonceAAccepterError extends Error {
  readonly code = 'ANNONCE_A_ACCEPTER' as const
  readonly annonces: AnnonceAMontrer[]
  constructor(annonces: AnnonceAMontrer[], message?: string) {
    super(message || 'Avant de réserver, lisez l’information de l’hôtel, cochez la case, puis confirmez.')
    this.name = 'AnnonceAAccepterError'
    this.annonces = annonces
  }
}

/**
 * Les annonces rendues, TOUTES ou aucune : une seule entrée hors forme (code ou version trop longs, caractère de contrôle,
 * texte vide) ou plus de 10 donne `[]`, jamais une liste incomplète que le serveur refuserait encore (409 sans fin ;
 * relecture du Chef, 25/12/2026). Le texte reste du texte (React l'échappe).
 */
export function lireAnnonces(v: unknown): AnnonceAMontrer[] {
  if (!Array.isArray(v) || v.length > ANNONCES_MAX) return []
  const lues = v.map((a) => (a ?? {}) as Record<string, unknown>)
  const completes = lues.filter((o) => typeof o.code === 'string' && CODE.test(o.code) && typeof o.version === 'string' && CODE.test(o.version) && typeof o.texte === 'string' && o.texte.trim().length > 0)
  if (completes.length !== lues.length) return []
  return completes.map((o) => ({ code: String(o.code), version: String(o.version), langue: typeof o.langue === 'string' ? o.langue.slice(0, 8) : 'fr', texte: String(o.texte).slice(0, TEXTE_MAX) }))
}

/**
 * L'erreur à lever pour une réponse refusée de `POST /guest/reservations`, ou `null` si ce n'est pas l'annonce :
 *  - 409 `annonce_a_accepter` avec au moins un texte lisible → `AnnonceAAccepterError` ;
 *  - `annonce_a_accepter` sans texte, `annonce_sans_texte` → réservation impossible en ligne ;
 *  - 503 `annonce_reglage_illisible` → réessayer.
 */
export function erreurAnnonce(statut: number, r: { code?: unknown; annonces?: unknown; error?: unknown } | null): Error | null {
  const code = r?.code
  if (code === 'annonce_a_accepter') {
    const annonces = lireAnnonces(r?.annonces)
    return annonces.length ? new AnnonceAAccepterError(annonces) : new Error('Cette réservation ne peut pas se faire en ligne. Contactez l’hôtel.')
  }
  if (code === 'annonce_sans_texte') return new Error('Cette réservation ne peut pas se faire en ligne. Contactez l’hôtel.')
  if (code === 'annonce_reglage_illisible' || (statut === 503 && typeof code === 'string' && code.startsWith('annonce_')))
    return new Error('Réservation momentanément indisponible. Réessayez dans un instant.')
  return null
}

/**
 * Le corps avec l'annonce : `langue` toujours (le texte revient dans la langue du voyageur ; srv-reservations ignore un
 * champ inconnu), les accords seulement si des annonces ont été montrées ET la case cochée.
 */
export function avecAnnonce<T extends object>(corps: T, langue: string, montrees: ReadonlyArray<AnnonceAMontrer>, coche: boolean): T & { langue: string; annonces?: AnnonceAcceptee[] } {
  return {
    ...corps,
    langue,
    ...(montrees.length && coche ? { annonces: montrees.map((a) => ({ code: a.code, version: a.version, accepte: true as const })) } : {}),
  }
}
