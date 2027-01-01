/**
 * Le choix du tarif sur la fiche d'un type : un tarif par ligne, ses conditions d'annulation et le total du séjour. Chaque ligne est un
 * lien (sans script) : l'adresse porte le tarif choisi, la page se recalcule côté serveur.
 */
import { formaterPrix } from '@/lib/site/moteur'
import { mm, phrasesPlan } from '@/lib/site/moteur-mots'
import { totalSejour, type PlanSite, type TaxeSejour } from '@/lib/site/plans'
import type { Langue } from '@/lib/site/types'

export function ChoixTarif({
  plans,
  choisi,
  taxe,
  langue,
  annulationLogement,
  lienPlan,
}: {
  plans: PlanSite[]
  choisi: string
  /** La même pour tous les tarifs : chaque ligne montre le total du séjour, comme le détail dessous. */
  taxe?: TaxeSejour
  langue: Langue
  /** Les conditions du logement, pour un tarif sans règle à lui. */
  annulationLogement: string[]
  lienPlan: (id: string) => string
}) {
  return (
    <div className="moteur-tarifs">
      <h3>{mm('tarifsTitre', langue)}</h3>
      <ul>
        {plans.map((p) => {
          const conditions = p.annulation ? phrasesPlan(p.annulation, langue, (n) => formaterPrix(n, 'MAD', langue)) : annulationLogement
          return (
            <li key={p.id}>
              <a className="moteur-tarif" href={lienPlan(p.id)} aria-current={p.id === choisi ? 'true' : undefined}>
                <span className="moteur-tarif__tete">
                  <strong>{p.nom}</strong>
                  <b>{formaterPrix(totalSejour(p.prix.total, taxe), 'MAD', langue)}</b>
                </span>
                {p.description && <span className="moteur-tarif__note">{p.description}</span>}
                {conditions.map((c) => (
                  <span key={c} className="moteur-tarif__note">
                    {c}
                  </span>
                ))}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
