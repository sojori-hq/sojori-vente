/** Les mots fixes du moteur de réservation du site d'un PM (FR, EN, AR). Ceux du PM sont dans sa fiche. */
import type { AnnulationPlan } from './plans'
import type { Langue } from './types'

const M = {
  titre: { fr: 'Votre séjour', en: 'Your stay', ar: 'إقامتك' },
  sousTitre: {
    fr: 'Choisissez vos dates : nous vous montrons ce qui est libre, au prix exact du séjour.',
    en: 'Choose your dates: we show what is free, at the exact price of your stay.',
    ar: 'اختر تواريخك: نعرض لك المتاح بالسعر الدقيق لإقامتك.',
  },
  choisirDates: { fr: 'Choisissez vos dates', en: 'Choose your dates', ar: 'اختر تواريخك' },
  arriveeDepart: { fr: 'Arrivée, puis départ', en: 'Check-in, then check-out', ar: 'الوصول ثم المغادرة' },
  effacer: { fr: 'Effacer les dates', en: 'Clear dates', ar: 'مسح التواريخ' },
  moisPrecedent: { fr: 'Mois précédent', en: 'Previous month', ar: 'الشهر السابق' },
  moisSuivant: { fr: 'Mois suivant', en: 'Next month', ar: 'الشهر التالي' },
  jourLibre: { fr: 'Libre', en: 'Available', ar: 'متاح' },
  jourOccupe: { fr: 'Occupé', en: 'Booked', ar: 'محجوز' },
  sejourMinimum: { fr: 'Séjour minimum : {n} nuits', en: 'Minimum stay: {n} nights', ar: 'الحد الأدنى للإقامة: {n} ليالٍ' },
  voyageurs: { fr: 'Voyageurs', en: 'Guests', ar: 'الضيوف' },
  voirDispo: { fr: 'Voir les disponibilités', en: 'Check availability', ar: 'تحقق من التوفر' },
  nuit: { fr: 'nuit', en: 'night', ar: 'ليلة' },
  nuits: { fr: 'nuits', en: 'nights', ar: 'ليالٍ' },
  pourNuits: { fr: 'Pour {n} nuits', en: 'For {n} nights', ar: 'لـ {n} ليالٍ' },
  pourUneNuit: { fr: 'Pour 1 nuit', en: 'For 1 night', ar: 'لليلة واحدة' },
  parNuitMoyen: { fr: '{p} par nuit en moyenne', en: '{p} per night on average', ar: '{p} لليلة في المتوسط' },
  taxesFrais: { fr: 'Taxes et frais', en: 'Taxes and fees', ar: 'الضرائب والرسوم' },
  sejour: { fr: 'Séjour', en: 'Stay', ar: 'الإقامة' },
  total: { fr: 'Total', en: 'Total', ar: 'المجموع' },
  dontTaxes: { fr: 'dont {p} de taxes et frais', en: 'incl. {p} of taxes and fees', ar: 'منها {p} ضرائب ورسوم' },
  choisir: { fr: 'Choisir', en: 'Select', ar: 'اختر' },
  continuer: { fr: 'Continuer', en: 'Continue', ar: 'متابعة' },
  voirDetails: { fr: 'Voir le détail', en: 'View details', ar: 'عرض التفاصيل' },
  aPartirDe: { fr: 'à partir de', en: 'from', ar: 'ابتداءً من' },
  parNuit: { fr: '/ nuit', en: '/ night', ar: '/ ليلة' },
  indisponible: { fr: 'Indisponible à ces dates', en: 'Not available on these dates', ar: 'غير متاح في هذه التواريخ' },
  capacite: { fr: 'Capacité insuffisante pour {n} voyageurs', en: 'Not enough room for {n} guests', ar: 'السعة غير كافية لـ {n} ضيوف' },
  duree: { fr: 'Durée de séjour non proposée', en: 'This length of stay is not offered', ar: 'مدة الإقامة غير متاحة' },
  prix: { fr: 'Prix à confirmer pour ces dates', en: 'Price to be confirmed for these dates', ar: 'السعر قيد التأكيد لهذه التواريخ' },
  erreur: { fr: 'Disponibilité momentanément illisible', en: 'Availability temporarily unavailable', ar: 'التوفر غير متاح مؤقتًا' },
  autresDates: { fr: 'Essayez d’autres dates, ou écrivez-nous.', en: 'Try other dates, or write to us.', ar: 'جرّب تواريخ أخرى أو راسلنا.' },
  ecrire: { fr: 'Nous écrire sur WhatsApp', en: 'Message us on WhatsApp', ar: 'راسلنا عبر واتساب' },
  aucunType: { fr: 'Les hébergements arrivent bientôt.', en: 'Our accommodations are coming soon.', ar: 'الإقامات ستتوفر قريبًا.' },
  datesInvalides: { fr: 'Ces dates ne conviennent pas : l’arrivée doit être aujourd’hui ou plus tard, le départ après l’arrivée.', en: 'These dates do not work: arrival must be today or later, and departure after arrival.', ar: 'هذه التواريخ غير صالحة: يجب أن يكون الوصول اليوم أو بعده والمغادرة بعد الوصول.' },
  chambre: { fr: 'chambre', en: 'bedroom', ar: 'غرفة' },
  chambres: { fr: 'chambres', en: 'bedrooms', ar: 'غرف' },
  salleDeBain: { fr: 'salle de bain', en: 'bathroom', ar: 'حمام' },
  sallesDeBain: { fr: 'salles de bain', en: 'bathrooms', ar: 'حمامات' },
  jusqua: { fr: 'jusqu’à {n} voyageurs', en: 'up to {n} guests', ar: 'حتى {n} ضيوف' },
  plusPhotos: { fr: '{n} photos', en: '{n} photos', ar: '{n} صور' },
  // Fiche
  votreSejour: { fr: 'Votre séjour', en: 'Your stay', ar: 'إقامتك' },
  modifier: { fr: 'Modifier', en: 'Update', ar: 'تعديل' },
  recalculer: { fr: 'Calculer le prix', en: 'Calculate price', ar: 'احسب السعر' },
  deMoinsDe: { fr: 'Choisissez vos dates pour voir le prix exact.', en: 'Choose your dates to see the exact price.', ar: 'اختر تواريخك لرؤية السعر الدقيق.' },
  prixConfirme: { fr: 'Le prix affiché est celui du séjour, taxes et frais compris.', en: 'The price shown is for your whole stay, taxes and fees included.', ar: 'السعر المعروض هو سعر الإقامة كاملة شاملًا الضرائب والرسوم.' },
  annulationTitre: { fr: 'Conditions d’annulation', en: 'Cancellation policy', ar: 'شروط الإلغاء' },
  annulationGratuite: { fr: 'Annulation gratuite jusqu’à {n} jour(s) avant l’arrivée.', en: 'Free cancellation up to {n} day(s) before arrival.', ar: 'إلغاء مجاني حتى {n} يوم قبل الوصول.' },
  annulationApres: { fr: 'Ensuite, {v} % du séjour est retenu.', en: 'After that, {v}% of the stay is charged.', ar: 'بعد ذلك، يُحتجز {v}٪ من قيمة الإقامة.' },
  nonRemboursable: { fr: 'Ce séjour n’est pas remboursable.', en: 'This stay is non-refundable.', ar: 'هذه الإقامة غير قابلة للاسترداد.' },
  taxeSejour: { fr: 'Taxe de séjour', en: 'City tax', ar: 'ضريبة الإقامة' },
  taxeComprise: { fr: 'comprise', en: 'included', ar: 'مشمولة' },
  taxeEnPlus: { fr: 'en plus, à l’hôtel', en: 'extra, at the hotel', ar: 'إضافية، في الفندق' },
  aPayerEnLigne: { fr: 'À payer en ligne', en: 'To pay online', ar: 'يُدفع عبر الإنترنت' },
  aPayerHotel: { fr: 'À régler à l’hôtel (taxe de séjour)', en: 'To pay at the hotel (city tax)', ar: 'يُدفع في الفندق (ضريبة الإقامة)' },
  tarifsTitre: { fr: 'Choisissez votre tarif', en: 'Choose your rate', ar: 'اختر السعر المناسب' },
  tarif: { fr: 'Tarif', en: 'Rate', ar: 'السعر' },
  tarifPerdu: { fr: 'Ce tarif n’est plus proposé pour ces dates. Choisissez-en un autre.', en: 'This rate is no longer offered for these dates. Please choose another one.', ar: 'لم يعد هذا السعر متاحًا لهذه التواريخ. اختر سعرًا آخر.' },
  gratuiteJusqua: { fr: 'Annulation gratuite jusqu’au {d}.', en: 'Free cancellation until {d}.', ar: 'إلغاء مجاني حتى {d}.' },
  ensuiteRetenu: { fr: 'Ensuite, {p} sont retenus, hors taxes et frais.', en: 'After that, {p} is charged, excluding taxes and fees.', ar: 'بعد ذلك، يُحتجز {p} دون الضرائب والرسوم.' },
  ensuiteTotal: { fr: 'Ensuite, le séjour n’est pas remboursé.', en: 'After that, the stay is not refunded.', ar: 'بعد ذلك، لا تُسترد قيمة الإقامة.' },
  annulationRetenu: { fr: 'En cas d’annulation, {p} sont retenus, hors taxes et frais.', en: 'If you cancel, {p} is charged, excluding taxes and fees.', ar: 'عند الإلغاء، يُحتجز {p} دون الضرائب والرسوم.' },
  // Paiement
  paiementTitre: { fr: 'Vos coordonnées et le paiement', en: 'Your details and payment', ar: 'بياناتك والدفع' },
  coordonnees: { fr: 'Vos coordonnées', en: 'Your details', ar: 'بياناتك' },
  prenom: { fr: 'Prénom', en: 'First name', ar: 'الاسم الأول' },
  nom: { fr: 'Nom', en: 'Last name', ar: 'اسم العائلة' },
  email: { fr: 'E-mail', en: 'Email', ar: 'البريد الإلكتروني' },
  telephone: { fr: 'Téléphone', en: 'Phone', ar: 'الهاتف' },
  heureArrivee: { fr: 'Heure d’arrivée prévue (facultatif)', en: 'Expected arrival time (optional)', ar: 'وقت الوصول المتوقع (اختياري)' },
  paiement: { fr: 'Paiement', en: 'Payment', ar: 'الدفع' },
  carte: { fr: 'Carte bancaire', en: 'Bank card', ar: 'بطاقة بنكية' },
  demoCarte: { fr: 'Démonstration : aucune carte n’est demandée et rien n’est débité.', en: 'Demonstration: no card is requested and nothing is charged.', ar: 'عرض تجريبي: لا تُطلب أي بطاقة ولا يُخصم أي مبلغ.' },
  confirmerPayer: { fr: 'Confirmer et payer {p}', en: 'Confirm and pay {p}', ar: 'تأكيد ودفع {p}' },
  confirmerDemo: { fr: 'Confirmer (démonstration)', en: 'Confirm (demonstration)', ar: 'تأكيد (عرض تجريبي)' },
  payerCarte: { fr: 'Payer par carte', en: 'Pay by card', ar: 'الدفع بالبطاقة' },
  carteRedirection: { fr: 'Vous serez redirigé vers la page de paiement sécurisée de la banque. Aucune donnée de carte ne passe par ce site.', en: 'You will be redirected to the bank’s secure payment page. No card data goes through this site.', ar: 'ستتم إعادة توجيهك إلى صفحة الدفع الآمنة للبنك. لا تمر أي بيانات بطاقة عبر هذا الموقع.' },
  enCours: { fr: 'Un instant…', en: 'One moment…', ar: 'لحظة…' },
  erreur_MOTEUR_FERME: { fr: 'La réservation en ligne n’est pas encore ouverte. Écrivez-nous sur WhatsApp.', en: 'Online booking is not open yet. Write to us on WhatsApp.', ar: 'الحجز عبر الإنترنت غير مفتوح بعد. راسلنا عبر واتساب.' },
  erreur_UNPAID_RESERVATION_EXISTS: { fr: 'Votre réservation est en attente de paiement (jusqu’à 4 h). Si vous avez quitté la page de paiement, écrivez-nous sur WhatsApp : nous vous renvoyons le lien.', en: 'Your booking is waiting for payment (up to 4 h). If you left the payment page, write to us on WhatsApp and we will send the link again.', ar: 'حجزك في انتظار الدفع (حتى 4 ساعات). إذا غادرت صفحة الدفع، راسلنا عبر واتساب لنعيد إرسال الرابط.' },
  erreur_PRIX_CHANGE: { fr: 'Le prix de ce séjour a changé. Rechargez la page pour voir le prix à jour.', en: 'The price of this stay has changed. Reload the page to see the current price.', ar: 'تغيّر سعر هذه الإقامة. أعد تحميل الصفحة لرؤية السعر الحالي.' },
  erreur_PRICING_UNAVAILABLE: { fr: 'Le prix n’a pas pu être confirmé pour le moment. Réessayez dans un instant.', en: 'The price could not be confirmed right now. Try again shortly.', ar: 'تعذر تأكيد السعر حاليًا. أعد المحاولة بعد قليل.' },
  erreur_TROP_DE_DEMANDES: { fr: 'Trop de demandes. Réessayez dans une minute.', en: 'Too many requests. Try again in a minute.', ar: 'طلبات كثيرة. أعد المحاولة بعد دقيقة.' },
  erreur_INDISPONIBLE: { fr: 'Ces dates ne sont plus disponibles.', en: 'These dates are no longer available.', ar: 'هذه التواريخ لم تعد متاحة.' },
  erreur_VALIDATION: { fr: 'Vérifiez vos coordonnées (e-mail et téléphone valides).', en: 'Please check your details (valid email and phone).', ar: 'تحقق من بياناتك (بريد إلكتروني وهاتف صالحان).' },
  erreur_autre: { fr: 'Le paiement n’a pas pu démarrer. Réessayez dans un instant ou écrivez-nous sur WhatsApp.', en: 'Payment could not start. Try again shortly or write to us on WhatsApp.', ar: 'تعذر بدء الدفع. أعد المحاولة بعد قليل أو راسلنا عبر واتساب.' },
  envoyerDemande: { fr: 'Envoyer ma demande sur WhatsApp', en: 'Send my request on WhatsApp', ar: 'إرسال طلبي عبر واتساب' },
  fermeNote: {
    fr: 'La réservation en ligne ouvre bientôt. Votre demande part par WhatsApp : l’équipe vous répond avec la confirmation.',
    en: 'Online booking opens soon. Your request goes through WhatsApp: the team replies with the confirmation.',
    ar: 'الحجز عبر الإنترنت سيفتح قريبًا. يُرسل طلبك عبر واتساب ويردّ الفريق بالتأكيد.',
  },
  conditions: {
    fr: 'En confirmant, vous acceptez les conditions de réservation de l’établissement.',
    en: 'By confirming, you accept the property’s booking conditions.',
    ar: 'بتأكيدك، فإنك توافق على شروط الحجز لدى المؤسسة.',
  },
  recapitulatif: { fr: 'Récapitulatif', en: 'Summary', ar: 'الملخص' },
  arrivee: { fr: 'Arrivée', en: 'Check-in', ar: 'الوصول' },
  depart: { fr: 'Départ', en: 'Check-out', ar: 'المغادرة' },
  retour: { fr: 'Retour', en: 'Back', ar: 'رجوع' },
  champObligatoire: { fr: 'Champ obligatoire', en: 'Required field', ar: 'حقل مطلوب' },
  // Confirmation
  confirmeTitre: { fr: 'Merci, {p}', en: 'Thank you, {p}', ar: 'شكرًا، {p}' },
  confirmeSousTitre: { fr: 'Votre séjour est confirmé.', en: 'Your stay is confirmed.', ar: 'تم تأكيد إقامتك.' },
  reference: { fr: 'Référence', en: 'Reference', ar: 'المرجع' },
  confirmeMail: { fr: 'Un e-mail de confirmation est envoyé à {e}.', en: 'A confirmation email is sent to {e}.', ar: 'تم إرسال رسالة تأكيد إلى {e}.' },
  confirmeMailDemo: {
    fr: 'À la vraie réservation, un e-mail de confirmation serait envoyé à {e}.',
    en: 'On a real booking, a confirmation email would be sent to {e}.',
    ar: 'عند الحجز الفعلي، سيُرسل بريد تأكيد إلى {e}.',
  },
  confirmeSousTitreDemo: { fr: 'Voici votre séjour, tel qu’il serait confirmé.', en: 'Here is your stay, as it would be confirmed.', ar: 'هذه إقامتك كما سيتم تأكيدها.' },
  demoNote: {
    fr: 'Démonstration — aucune réservation n’est enregistrée, aucun paiement n’est pris et aucun e-mail n’est envoyé.',
    en: 'Demonstration — no booking is saved, no payment is taken and no email is sent.',
    ar: 'عرض تجريبي — لا يُسجَّل أي حجز ولا يُؤخذ أي دفع ولا يُرسل أي بريد.',
  },
  retourAccueil: { fr: 'Retour au site', en: 'Back to the site', ar: 'العودة إلى الموقع' },
  rienARetrouver: { fr: 'Aucune réservation à afficher. Recommencez depuis la page de réservation.', en: 'No booking to display. Start again from the booking page.', ar: 'لا يوجد حجز للعرض. ابدأ من جديد من صفحة الحجز.' },
} as const

export type CleMot = keyof typeof M

/** « 2 chambres » / « 1 chambre » : le mot au singulier ou au pluriel selon n. */
export function nb(n: number, un: CleMot, plusieurs: CleMot, langue: Langue): string {
  return `${n} ${mm(n > 1 ? plusieurs : un, langue)}`
}

/** Un mot du moteur ; `{n}`, `{p}`, `{e}` sont remplacés par `vars`. */
export function mm(cle: CleMot, langue: Langue, vars: Record<string, string | number> = {}): string {
  const mot = M[cle] as Record<Langue, string>
  let s = mot[langue] ?? mot.fr
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v))
  return s
}

/** La politique d'annulation en phrases, à partir des paliers de la fiche (jamais inventée : sans palier, aucune phrase). */
export function phrasesAnnulation(paliers: Array<{ from: number; to: number; value: number }> | undefined, langue: Langue): string[] {
  if (!paliers?.length) return []
  const gratuit = paliers.filter((p) => p.value === 0).sort((a, b) => b.from - a.from)[0]
  const retenu = paliers.filter((p) => p.value > 0).sort((a, b) => b.from - a.from)[0]
  if (!gratuit) return retenu && retenu.value >= 100 ? [mm('nonRemboursable', langue)] : []
  const phrases = [mm('annulationGratuite', langue, { n: gratuit.from })]
  if (retenu) phrases.push(mm('annulationApres', langue, { v: retenu.value }))
  return phrases
}

/** L'annulation est-elle encore gratuite à cet instant ? */
export const encoreGratuite = (a: AnnulationPlan, maintenant = Date.now()): boolean => a.gratuiteJusqua !== null && Date.parse(a.gratuiteJusqua) > maintenant

/** Les conditions d'annulation d'un plan tarifaire, à l'heure de l'hôtel. */
export function phrasesPlan(a: AnnulationPlan, langue: Langue, prix: (n: number) => string, maintenant = Date.now()): string[] {
  if (!encoreGratuite(a, maintenant)) {
    if (a.totale) return [mm('nonRemboursable', langue)]
    return a.retenue > 0 ? [mm('annulationRetenu', langue, { p: prix(a.retenue) })] : []
  }
  const d = new Intl.DateTimeFormat(langue === 'ar' ? 'ar-MA' : langue === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: a.fuseau }).format(new Date(a.gratuiteJusqua as string))
  return [mm('gratuiteJusqua', langue, { d }), ...(a.totale ? [mm('ensuiteTotal', langue)] : a.retenue > 0 ? [mm('ensuiteRetenu', langue, { p: prix(a.retenue) })] : [])]
}
