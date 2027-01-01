/**
 * Le détail du prix d'un séjour, le même sur la fiche, le paiement et la confirmation : séjour, taxes et frais, taxe de séjour de l'hôtel,
 * total ; puis, si la taxe se règle sur place, ce qui se paie en ligne et ce qui se règle à l'hôtel.
 */
import { formaterPrix, type Devis } from '@/lib/site/moteur'
import { mm } from '@/lib/site/moteur-mots'
import { totalSejour } from '@/lib/site/plans'
import type { Langue } from '@/lib/site/types'

export function LignesPrix({ devis, langue, classeTotal }: { devis: Devis; langue: Langue; classeTotal: string }) {
  const p = (n: number) => formaterPrix(n, devis.devise, langue)
  const taxe = devis.taxeSejour
  const surPlace = taxe?.statut === 'sur_place' ? taxe.montant : null
  return (
    <>
      <div>
        <dt>
          {mm('sejour', langue)} · {devis.nuits} {mm(devis.nuits > 1 ? 'nuits' : 'nuit', langue)}
        </dt>
        <dd style={{ whiteSpace: 'nowrap' }}>{p(devis.sousTotal)}</dd>
      </div>
      {devis.taxesEtFrais > 0 && (
        <div>
          <dt>{mm('taxesFrais', langue)}</dt>
          <dd style={{ whiteSpace: 'nowrap' }}>{p(devis.taxesEtFrais)}</dd>
        </div>
      )}
      {taxe && (
        <div>
          <dt>{mm('taxeSejour', langue)}</dt>
          <dd>{taxe.statut === 'comprise' ? mm('taxeComprise', langue) : surPlace !== null ? p(surPlace) : mm('taxeEnPlus', langue)}</dd>
        </div>
      )}
      <div className={classeTotal}>
        <dt>{mm('total', langue)}</dt>
        <dd style={{ whiteSpace: 'nowrap' }}>{p(totalSejour(devis.total, taxe))}</dd>
      </div>
      {surPlace !== null && (
        <>
          <div>
            <dt>{mm('aPayerEnLigne', langue)}</dt>
            <dd style={{ whiteSpace: 'nowrap' }}>{p(devis.total)}</dd>
          </div>
          <div>
            <dt>{mm('aPayerHotel', langue)}</dt>
            <dd style={{ whiteSpace: 'nowrap' }}>{p(surPlace)}</dd>
          </div>
        </>
      )}
    </>
  )
}
