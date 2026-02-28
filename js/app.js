/**
 * Quint:Essence Capital S.A.
 * Main Application Script
 * Handles: i18n (DE/FR/EN), navigation, scroll animations, form
 */

'use strict';

/* ═══════════════════════════════════════════════════════════
   TRANSLATIONS (i18n)
   ═══════════════════════════════════════════════════════════ */
const TRANSLATIONS = {

  /* ─── GERMAN (default) ─────────────────────────────────── */
  de: {
    'nav.about':       'Über uns',
    'nav.funds':       'Fonds',
    'nav.philosophy':  'Philosophie',
    'nav.recognition': 'Auszeichnungen',
    'nav.contact':     'Kontakt',

    'hero.badge':    'Gegründet 1995 · Luxemburg · CSSF beaufsichtigt',
    'hero.line1':    'Qualität als',
    'hero.line2':    'oberstes Gebot.',
    'hero.subtitle': 'Bankenunabhängige Vermögensverwaltung für Investoren, die Substanz über Spekulation stellen. Luxemburg seit 1995.',
    'hero.cta1':     'Unsere Fonds',
    'hero.cta2':     'Mehr erfahren',

    'trust.years':    'Jahre Erfahrung',
    'trust.funds':    'Öffentliche Fonds',
    'trust.award':    'Stiftung Warentest',
    'trust.regulated':'Reguliert',

    'about.eyebrow':      'Über uns',
    'about.title':        'Unabhängig. Qualitätsorientiert. Beständig.',
    'about.subtitle':     'Eine Philosophie, die sich seit 1995 bewährt hat.',
    'about.p1':           'Quint:Essence Capital S.A. wurde 1995 in Luxemburg gegründet und ist eine vollständig bankenunabhängige Vermögensverwaltungsgesellschaft. Seit 2008 verwalten wir die Ersparnisse und Vermögenswerte unserer Kunden nach einer klar definierten, qualitätsorientierten Anlagephilosophie.',
    'about.p2':           'Unser Gründer Franz Schulz bringt über 40 Jahre Berufserfahrung im Finanzsektor mit. Mit einem Team von Experten verwalten wir konzentrierte, aktiv gemanagte Portfolios, die ausschließlich in Qualitätswertpapiere investieren – um langfristige Renditen für unsere Kunden zu erzielen.',
    'about.p3':           'Als bankenunabhängige Gesellschaft haben wir keine Verpflichtung gegenüber Produktanbietern oder Vertriebsinteressen. Unser einziges Ziel ist der langfristige Erfolg Ihrer Anlage.',
    'about.quote':        '"Wir setzen auf kompromisslose Qualität statt auf kurzfristige Trends – denn Qualität setzt sich langfristig durch."',
    'about.quote_title':  ', Gründer & Geschäftsführer',
    'about.v1_title':     'Qualität',
    'about.v1_desc':      'Qualität ist das entscheidende Kriterium unserer Anlageauswahl. Wir investieren nur in substanzstarke, markenstarke und technologisch führende Unternehmen.',
    'about.v2_title':     'Risikominimierung',
    'about.v2_desc':      'Kapitalerhalt hat Priorität. Risikominimierung ist die Grundlage für nachhaltigen Vermögensaufbau – nicht Gewinnmaximierung um jeden Preis.',
    'about.v3_title':     'Unabhängigkeit',
    'about.v3_desc':      'Keine Bankanbindung, keine Vertriebsinteressen. Vollständige Transparenz und ausschließliche Ausrichtung am Interesse unserer Anleger.',

    'fact.founded_label':  'Gegründet',
    'fact.founded':        '1995, Luxemburg',
    'fact.reg_label':      'Registrierung',
    'fact.reg_auth':       'Aufsicht',
    'fact.managing_label': 'Verwaltend seit',
    'fact.managing':       '2008',

    'funds.eyebrow':  'Unsere Fonds',
    'funds.title':    'Vier Strategien. Eine Philosophie.',
    'funds.subtitle': 'Wählen Sie die Strategie, die Ihrem Risikoprofil und Ihren Renditezielen entspricht.',

    'fund.risk_low':    'Geringes Risiko',
    'fund.risk_medium': 'Ausgewogenes Risiko',
    'fund.risk_high':   'Höheres Risiko',

    'fund.defensive_desc': 'Kapitalerhalt mit angemessener Rendite. Aktiv gemanagter Mischfonds mit bis zu 35% Aktienanteil. Ausgezeichnet als bester Mischfonds mit geringem Risiko.',
    'fund.def_f1': 'Aktienquote 0–35% je nach Marktlage',
    'fund.def_f2': 'Fokus auf Kapitalerhalt',
    'fund.def_f3': '#1 Stiftung Warentest / Finanztest',

    'fund.dynamic_desc': 'Kapitalwachstum durch Investitionen in markenstarke, dividendenstarke Qualitätsunternehmen. Maximal 30 konzentrierte Positionen – ohne Banken und Versicherungen.',
    'fund.dyn_f1': 'Sektoren: Konsum, Gesundheit, Technologie, Energie',
    'fund.dyn_f2': 'Max. 30 Positionen (konzentriert)',
    'fund.dyn_f3': 'Keine Banken- oder Versicherungstitel',

    'fund.select_desc': 'Globales Wachstum mit aktivem Risikomanagement. Investiert weltweit in ETFs, Aktien, Anleihen, Geldmarktinstrumente, Zertifikate und Derivate.',
    'fund.sel_f1': 'Globale Diversifikation',
    'fund.sel_f2': 'Multi-Asset-Ansatz',
    'fund.sel_f3': 'Aktives Risikomanagement',

    'fund.smat_desc': 'Aggressiver, aktiver Mischfonds mit Fokus auf globale digitale Marktführer in Social Media und Technologie. 60% Aktien, investiert in führende Unternehmen der digitalen Wirtschaft.',
    'fund.smat_f1': 'KI- und Technologiefokus',
    'fund.smat_f2': 'Globale Digital-Champions',
    'fund.smat_f3': '60% Aktien / 40% Anleihen',

    'fund.details':    'Details',
    'fund.inst_title': 'Institutionelle Anleger & Family Offices',
    'fund.inst_desc':  'Quint:Essence Capital bietet auch maßgeschneiderte Fondslösungen für institutionelle Investoren und Family Offices. Kontaktieren Sie uns für weitere Informationen.',
    'fund.inst_cta':   'Anfrage stellen',

    'phil.eyebrow':   'Anlagephilosophie',
    'phil.title':     'Die Quintessenz unseres Ansatzes',
    'phil.subtitle':  'Drei Prinzipien, die seit über drei Jahrzehnten unsere Anlageentscheidungen leiten.',
    'phil.p1_title':  'Qualität vor Quantität',
    'phil.p1_desc':   'Wir investieren ausschließlich in Unternehmen mit nachgewiesener Qualität: starke Marken, technologische Führerschaft, solide Bilanzen und beständige Cashflows. Kein Bankensektor, keine kurzfristigen Spekulationen.',
    'phil.p1_detail': 'Maximal 30 Positionen pro Portfolio',
    'phil.p2_title':  'Risikominimierung als Fundament',
    'phil.p2_desc':   'Kapitalschutz kommt vor Gewinnmaximierung. Durch antizyklisches Investieren, strenge Positionslimits und aktives Risikomanagement schützen wir das Vermögen unserer Kunden auch in turbulenten Märkten.',
    'phil.p2_detail': 'Antizyklischer Investmentstil',
    'phil.p3_title':  'Langfristige Perspektive',
    'phil.p3_desc':   'Nachhaltiger Vermögensaufbau erfordert Geduld und Disziplin. Wir ignorieren Marktlärm und kurzfristige Trends, um auf die wesentlichen Treiber langfristiger Wertschöpfung zu fokussieren.',
    'phil.p3_detail': 'Seit 1995 konsequent umgesetzt',

    'phil.sectors_label': 'Fokus-Sektoren:',
    'sector.consumer':    'Konsumgüter',
    'sector.health':      'Gesundheit',
    'sector.tech':        'Technologie',
    'sector.energy':      'Energie',
    'sector.infra':       'Infrastruktur',
    'sector.commodities': 'Rohstoffe',

    'rec.eyebrow':        'Auszeichnungen & Referenzen',
    'rec.title':          'Anerkannte Qualität',
    'rec.subtitle':       'Externe Anerkennung durch unabhängige, renommierte Institutionen bestätigt unsere Anlagephilosophie.',
    'rec.finanztest_rank':'Platz',
    'rec.finanztest_desc':'Die Quint:Essence Strategy Defensive wurde von Stiftung Warentest mit dem ersten Platz unter den besten Mischfonds mit geringem Risiko ausgezeichnet – mehrfach und als bester Mischfonds über alle sechs Kategorien.',
    'rec.bloomberg_desc': 'Alle Quint:Essence-Fonds sind auf Bloomberg gelistet und regelmäßig zitiert. Professionelle Investoren können unsere Fondsperformance über Bloomberg Terminal analysieren.',
    'rec.cssf_title':     'CSSF – Reguliert & Beaufsichtigt',
    'rec.cssf_desc':      'Quint:Essence Capital S.A. ist bei der Commission de Surveillance du Secteur Financier (CSSF) in Luxemburg registriert und unterliegt deren laufender Aufsicht. Registrierung: RC Luxembourg B.53.021.',
    'rec.onvista_desc':   'Unsere Fondsdaten sind auf onvista.de verfügbar und werden regelmäßig aktualisiert. Privatanleger können dort Fondskurse, Charts und Kennzahlen einsehen.',
    'rec.disclaimer':     'Die frühere Wertentwicklung ist kein verlässlicher Indikator für künftige Ergebnisse. Alle Angaben zu Auszeichnungen beziehen sich auf historische Zeiträume. Anleger können weniger als den investierten Betrag zurückerhalten. Bitte lesen Sie den aktuellen Prospekt und die wesentlichen Anlegerinformationen (KID/KIID) vor einer Anlageentscheidung.',

    'contact.eyebrow':    'Kontakt',
    'contact.title':      'Sprechen wir über Ihre Ziele',
    'contact.subtitle':   'Wir beraten Sie gerne zu unseren Anlagestrategien und wie diese zu Ihren individuellen Zielen und Ihrem Risikoprofil passen.',
    'contact.via_website':'Kontakt über unsere Website',
    'contact.f_name':     'Name',
    'contact.f_name_ph':  'Ihr vollständiger Name',
    'contact.f_email':    'E-Mail',
    'contact.f_email_ph': 'ihre.email@beispiel.com',
    'contact.f_interest': 'Interesse',
    'contact.f_int_default':  'Bitte wählen...',
    'contact.f_int_defensive': 'Strategy Defensive',
    'contact.f_int_dynamic':   'Strategy Dynamic',
    'contact.f_int_select':    'Strategy Select',
    'contact.f_int_smat':      'Social Media & Technology',
    'contact.f_int_inst':      'Institutionelle Lösung',
    'contact.f_int_other':     'Sonstiges',
    'contact.f_message':  'Nachricht',
    'contact.f_msg_ph':   'Wie können wir Ihnen helfen?',
    'contact.f_gdpr':     'Ich bin einverstanden, dass meine Daten zur Bearbeitung meiner Anfrage verwendet werden.',
    'contact.f_submit':   'Anfrage senden',
    'contact.f_note':     'Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben. Wir melden uns in der Regel innerhalb von 1–2 Werktagen.',

    'footer.tagline':          'Qualitätsorientierte Vermögensverwaltung. Bankenunabhängig seit 1995.',
    'footer.cssf_short':       'CSSF beaufsichtigt · B.53.021',
    'footer.nav_title':        'Navigation',
    'footer.funds_title':      'Fonds',
    'footer.legal_title':      'Rechtliches',
    'footer.imprint':          'Impressum',
    'footer.privacy':          'Datenschutz',
    'footer.sfdr':             'SFDR-Angaben',
    'footer.reg_title':        'Regulatorische Angaben',
    'footer.reg_text':         'Quint:Essence Capital S.A. ist bei der Commission de Surveillance du Secteur Financier (CSSF), 110 route d\'Arlon, L-2991 Luxembourg, registriert und beaufsichtigt. Registernummer: RC Luxembourg B.53.021. TVA: LU25379354.',
    'footer.reg_risk_label':   'Risikohinweis:',
    'footer.reg_risk_text':    'Die frühere Wertentwicklung ist kein verlässlicher Indikator für künftige Ergebnisse. Anlagen in Fonds sind mit Risiken verbunden, darunter dem möglichen Verlust des investierten Kapitals. Anleger sollten den vollständigen Prospekt und das Basisinformationsblatt (KID/KIID) lesen, bevor sie eine Anlageentscheidung treffen. Diese Website richtet sich ausschließlich an professionelle und sachkundige Anleger und stellt kein öffentliches Angebot dar.',
    'footer.reg_sfdr':         'SFDR:',
    'footer.reg_sfdr_text':    'Informationen zu Nachhaltigkeitsrisiken und zu den wichtigsten nachteiligen Auswirkungen gemäß Verordnung (EU) 2019/2088 (SFDR) sind auf Anfrage oder über die CSSF-Datenbank erhältlich.',
    'footer.rights':           'Alle Rechte vorbehalten.',
  },

  /* ─── FRENCH ────────────────────────────────────────────── */
  fr: {
    'nav.about':       'À propos',
    'nav.funds':       'Fonds',
    'nav.philosophy':  'Philosophie',
    'nav.recognition': 'Distinctions',
    'nav.contact':     'Contact',

    'hero.badge':    'Fondé en 1995 · Luxembourg · Supervisé par la CSSF',
    'hero.line1':    'La qualité comme',
    'hero.line2':    'principe suprême.',
    'hero.subtitle': 'Gestion d\'actifs indépendante des banques pour les investisseurs qui placent la substance au-dessus de la spéculation. Luxembourg depuis 1995.',
    'hero.cta1':     'Nos fonds',
    'hero.cta2':     'En savoir plus',

    'trust.years':    "Ans d'expérience",
    'trust.funds':    'Fonds publics',
    'trust.award':    'Stiftung Warentest',
    'trust.regulated':'Réglementé',

    'about.eyebrow':     'À propos',
    'about.title':       'Indépendant. Axé sur la qualité. Durable.',
    'about.subtitle':    'Une philosophie qui a fait ses preuves depuis 1995.',
    'about.p1':          'Quint:Essence Capital S.A. a été fondée en 1995 au Luxembourg et est une société de gestion d\'actifs totalement indépendante des banques. Depuis 2008, nous gérons les économies et les actifs de nos clients selon une philosophie d\'investissement clairement définie et axée sur la qualité.',
    'about.p2':          'Notre fondateur Franz Schulz apporte plus de 40 ans d\'expérience professionnelle dans le secteur financier. Avec une équipe d\'experts, nous gérons des portefeuilles concentrés et activement gérés qui investissent exclusivement dans des titres de qualité – pour générer des rendements à long terme pour nos clients.',
    'about.p3':          'En tant que société indépendante des banques, nous n\'avons aucune obligation envers les fournisseurs de produits ou les intérêts de distribution. Notre seul objectif est le succès à long terme de votre investissement.',
    'about.quote':       '"Nous misons sur la qualité sans compromis plutôt que sur les tendances à court terme – car la qualité s\'impose sur le long terme."',
    'about.quote_title': ', Fondateur & Directeur Général',
    'about.v1_title':    'Qualité',
    'about.v1_desc':     'La qualité est le critère décisif de notre sélection de placements. Nous n\'investissons que dans des entreprises solides, à forte marque et technologiquement leaders.',
    'about.v2_title':    'Minimisation des risques',
    'about.v2_desc':     'La préservation du capital est prioritaire. La minimisation des risques est la base d\'une création de patrimoine durable – pas la maximisation des profits à tout prix.',
    'about.v3_title':    'Indépendance',
    'about.v3_desc':     'Aucune affiliation bancaire, aucun intérêt de distribution. Transparence totale et alignement exclusif sur l\'intérêt de nos investisseurs.',

    'fact.founded_label':  'Fondé',
    'fact.founded':        '1995, Luxembourg',
    'fact.reg_label':      'Enregistrement',
    'fact.reg_auth':       'Supervision',
    'fact.managing_label': 'En gestion depuis',
    'fact.managing':       '2008',

    'funds.eyebrow':  'Nos fonds',
    'funds.title':    'Quatre stratégies. Une philosophie.',
    'funds.subtitle': 'Choisissez la stratégie qui correspond à votre profil de risque et à vos objectifs de rendement.',

    'fund.risk_low':    'Faible risque',
    'fund.risk_medium': 'Risque équilibré',
    'fund.risk_high':   'Risque élevé',

    'fund.defensive_desc': 'Préservation du capital avec un rendement approprié. Fonds mixte activement géré avec jusqu\'à 35% d\'actions. Primé comme meilleur fonds mixte à faible risque.',
    'fund.def_f1': 'Quote-part actions 0–35% selon les conditions de marché',
    'fund.def_f2': 'Priorité à la préservation du capital',
    'fund.def_f3': '#1 Stiftung Warentest / Finanztest',

    'fund.dynamic_desc': 'Croissance du capital par des investissements dans des entreprises de qualité à forte marque et dividendes élevés. Maximum 30 positions concentrées – sans banques ni assurances.',
    'fund.dyn_f1': 'Secteurs: consommation, santé, technologie, énergie',
    'fund.dyn_f2': 'Max. 30 positions (concentré)',
    'fund.dyn_f3': 'Pas de valeurs bancaires ou d\'assurance',

    'fund.select_desc': 'Croissance mondiale avec gestion active des risques. Investit mondialement dans des ETF, actions, obligations, instruments du marché monétaire, certificats et dérivés.',
    'fund.sel_f1': 'Diversification mondiale',
    'fund.sel_f2': 'Approche multi-actifs',
    'fund.sel_f3': 'Gestion active des risques',

    'fund.smat_desc': 'Fonds mixte agressif et actif axé sur les leaders mondiaux du numérique dans les médias sociaux et la technologie. 60% actions, investit dans les principales entreprises de l\'économie numérique.',
    'fund.smat_f1': 'Focus IA et technologie',
    'fund.smat_f2': 'Champions numériques mondiaux',
    'fund.smat_f3': '60% actions / 40% obligations',

    'fund.details':    'Détails',
    'fund.inst_title': 'Investisseurs institutionnels & Family Offices',
    'fund.inst_desc':  'Quint:Essence Capital propose également des solutions de fonds sur mesure pour les investisseurs institutionnels et les family offices. Contactez-nous pour plus d\'informations.',
    'fund.inst_cta':   'Faire une demande',

    'phil.eyebrow':   'Philosophie d\'investissement',
    'phil.title':     'La quintessence de notre approche',
    'phil.subtitle':  'Trois principes qui guident nos décisions d\'investissement depuis plus de trois décennies.',
    'phil.p1_title':  'La qualité avant la quantité',
    'phil.p1_desc':   'Nous investissons exclusivement dans des entreprises de qualité avérée : marques fortes, leadership technologique, bilans solides et flux de trésorerie constants. Pas de secteur bancaire, pas de spéculations à court terme.',
    'phil.p1_detail': 'Maximum 30 positions par portefeuille',
    'phil.p2_title':  'La minimisation des risques comme fondement',
    'phil.p2_desc':   'La protection du capital prime sur la maximisation des profits. Par un investissement contra-cyclique, des limites de position strictes et une gestion active des risques, nous protégeons le patrimoine de nos clients même dans des marchés turbulents.',
    'phil.p2_detail': 'Style d\'investissement contra-cyclique',
    'phil.p3_title':  'Perspective à long terme',
    'phil.p3_desc':   'La création de patrimoine durable nécessite patience et discipline. Nous ignorons le bruit des marchés et les tendances à court terme pour nous concentrer sur les moteurs essentiels de la création de valeur à long terme.',
    'phil.p3_detail': 'Appliqué de manière cohérente depuis 1995',

    'phil.sectors_label': 'Secteurs ciblés :',
    'sector.consumer':    'Biens de consommation',
    'sector.health':      'Santé',
    'sector.tech':        'Technologie',
    'sector.energy':      'Énergie',
    'sector.infra':       'Infrastructure',
    'sector.commodities': 'Matières premières',

    'rec.eyebrow':        'Distinctions & Références',
    'rec.title':          'Qualité reconnue',
    'rec.subtitle':       'La reconnaissance externe par des institutions indépendantes et réputées confirme notre philosophie d\'investissement.',
    'rec.finanztest_rank':'Place',
    'rec.finanztest_desc':'Le Quint:Essence Strategy Defensive a reçu la première place de Stiftung Warentest parmi les meilleurs fonds mixtes à faible risque – à plusieurs reprises et comme meilleur fonds mixte dans toutes les six catégories.',
    'rec.bloomberg_desc': 'Tous les fonds Quint:Essence sont cotés sur Bloomberg et régulièrement cités. Les investisseurs professionnels peuvent analyser la performance de nos fonds via Bloomberg Terminal.',
    'rec.cssf_title':     'CSSF – Réglementé & Supervisé',
    'rec.cssf_desc':      'Quint:Essence Capital S.A. est enregistrée auprès de la Commission de Surveillance du Secteur Financier (CSSF) au Luxembourg et soumise à sa surveillance continue. Immatriculation : RC Luxembourg B.53.021.',
    'rec.onvista_desc':   'Nos données de fonds sont disponibles sur onvista.de et mises à jour régulièrement. Les investisseurs particuliers peuvent y consulter les cours des fonds, les graphiques et les indicateurs clés.',
    'rec.disclaimer':     'Les performances passées ne sont pas un indicateur fiable des performances futures. Toutes les informations relatives aux distinctions se réfèrent à des périodes historiques. Les investisseurs peuvent récupérer moins que le montant investi. Veuillez lire le prospectus actuel et les informations clés pour l\'investisseur (KID/KIID) avant toute décision d\'investissement.',

    'contact.eyebrow':    'Contact',
    'contact.title':      'Parlons de vos objectifs',
    'contact.subtitle':   'Nous serons heureux de vous conseiller sur nos stratégies d\'investissement et sur la façon dont elles correspondent à vos objectifs individuels et à votre profil de risque.',
    'contact.via_website':'Contact via notre site web',
    'contact.f_name':     'Nom',
    'contact.f_name_ph':  'Votre nom complet',
    'contact.f_email':    'E-mail',
    'contact.f_email_ph': 'votre.email@exemple.com',
    'contact.f_interest': 'Intérêt',
    'contact.f_int_default':   'Veuillez sélectionner...',
    'contact.f_int_defensive': 'Strategy Defensive',
    'contact.f_int_dynamic':   'Strategy Dynamic',
    'contact.f_int_select':    'Strategy Select',
    'contact.f_int_smat':      'Social Media & Technology',
    'contact.f_int_inst':      'Solution institutionnelle',
    'contact.f_int_other':     'Autre',
    'contact.f_message':  'Message',
    'contact.f_msg_ph':   'Comment pouvons-nous vous aider ?',
    'contact.f_gdpr':     'J\'accepte que mes données soient utilisées pour traiter ma demande.',
    'contact.f_submit':   'Envoyer la demande',
    'contact.f_note':     'Vos données sont traitées de manière confidentielle et ne sont pas transmises à des tiers. Nous vous répondons généralement dans un délai de 1 à 2 jours ouvrables.',

    'footer.tagline':        'Gestion d\'actifs axée sur la qualité. Indépendant des banques depuis 1995.',
    'footer.cssf_short':     'Supervisé par la CSSF · B.53.021',
    'footer.nav_title':      'Navigation',
    'footer.funds_title':    'Fonds',
    'footer.legal_title':    'Mentions légales',
    'footer.imprint':        'Mentions légales',
    'footer.privacy':        'Protection des données',
    'footer.sfdr':           'Informations SFDR',
    'footer.reg_title':      'Informations réglementaires',
    'footer.reg_text':       'Quint:Essence Capital S.A. est enregistrée auprès de la Commission de Surveillance du Secteur Financier (CSSF), 110 route d\'Arlon, L-2991 Luxembourg, et soumise à sa surveillance. Numéro d\'immatriculation : RC Luxembourg B.53.021. TVA : LU25379354.',
    'footer.reg_risk_label': 'Avertissement sur les risques :',
    'footer.reg_risk_text':  'Les performances passées ne sont pas un indicateur fiable des performances futures. Les investissements dans des fonds comportent des risques, notamment la possible perte du capital investi. Les investisseurs doivent lire le prospectus complet et la fiche d\'information clé (KID/KIID) avant de prendre une décision d\'investissement. Ce site s\'adresse exclusivement aux investisseurs professionnels et avertis et ne constitue pas une offre publique.',
    'footer.reg_sfdr':       'SFDR :',
    'footer.reg_sfdr_text':  'Les informations sur les risques en matière de durabilité et les principales incidences négatives conformément au Règlement (UE) 2019/2088 (SFDR) sont disponibles sur demande ou via la base de données de la CSSF.',
    'footer.rights':         'Tous droits réservés.',
  },

  /* ─── ENGLISH ───────────────────────────────────────────── */
  en: {
    'nav.about':       'About',
    'nav.funds':       'Funds',
    'nav.philosophy':  'Philosophy',
    'nav.recognition': 'Recognition',
    'nav.contact':     'Contact',

    'hero.badge':    'Founded 1995 · Luxembourg · CSSF Regulated',
    'hero.line1':    'Quality as the',
    'hero.line2':    'supreme principle.',
    'hero.subtitle': 'Bank-independent asset management for investors who place substance above speculation. Luxembourg since 1995.',
    'hero.cta1':     'Our Funds',
    'hero.cta2':     'Learn more',

    'trust.years':    'Years of experience',
    'trust.funds':    'Public funds',
    'trust.award':    'Stiftung Warentest',
    'trust.regulated':'Regulated',

    'about.eyebrow':     'About us',
    'about.title':       'Independent. Quality-driven. Enduring.',
    'about.subtitle':    'A philosophy proven since 1995.',
    'about.p1':          'Quint:Essence Capital S.A. was founded in 1995 in Luxembourg and is a fully bank-independent asset management company. Since 2008, we have been managing our clients\' savings and assets according to a clearly defined, quality-oriented investment philosophy.',
    'about.p2':          'Our founder Franz Schulz brings over 40 years of professional experience in the financial sector. With a team of experts, we manage concentrated, actively managed portfolios that invest exclusively in quality securities – to generate long-term returns for our clients.',
    'about.p3':          'As a bank-independent company, we have no obligation to product providers or distribution interests. Our sole goal is the long-term success of your investment.',
    'about.quote':       '"We rely on uncompromising quality rather than short-term trends – because quality prevails in the long run."',
    'about.quote_title': ', Founder & Managing Director',
    'about.v1_title':    'Quality',
    'about.v1_desc':     'Quality is the decisive criterion of our investment selection. We invest only in companies with strong substance, strong brands, and technological leadership.',
    'about.v2_title':    'Risk minimisation',
    'about.v2_desc':     'Capital preservation is the priority. Risk minimisation is the foundation for sustainable wealth creation – not profit maximisation at any price.',
    'about.v3_title':    'Independence',
    'about.v3_desc':     'No bank affiliation, no distribution interests. Complete transparency and exclusive alignment with the interests of our investors.',

    'fact.founded_label':  'Founded',
    'fact.founded':        '1995, Luxembourg',
    'fact.reg_label':      'Registration',
    'fact.reg_auth':       'Regulator',
    'fact.managing_label': 'Managing assets since',
    'fact.managing':       '2008',

    'funds.eyebrow':  'Our Funds',
    'funds.title':    'Four Strategies. One Philosophy.',
    'funds.subtitle': 'Choose the strategy that matches your risk profile and return objectives.',

    'fund.risk_low':    'Low risk',
    'fund.risk_medium': 'Balanced risk',
    'fund.risk_high':   'Higher risk',

    'fund.defensive_desc': 'Capital preservation with appropriate return. Actively managed mixed fund with up to 35% equity allocation. Awarded best mixed fund with low risk.',
    'fund.def_f1': 'Equity quota 0–35% depending on market conditions',
    'fund.def_f2': 'Focus on capital preservation',
    'fund.def_f3': '#1 Stiftung Warentest / Finanztest',

    'fund.dynamic_desc': 'Capital growth through investments in brand-strong, high-dividend quality companies. Maximum 30 concentrated positions – without banks or insurance.',
    'fund.dyn_f1': 'Sectors: consumer, healthcare, technology, energy',
    'fund.dyn_f2': 'Max. 30 positions (concentrated)',
    'fund.dyn_f3': 'No banking or insurance stocks',

    'fund.select_desc': 'Global growth with active risk management. Invests globally in ETFs, equities, bonds, money market instruments, certificates, and derivatives.',
    'fund.sel_f1': 'Global diversification',
    'fund.sel_f2': 'Multi-asset approach',
    'fund.sel_f3': 'Active risk management',

    'fund.smat_desc': 'Aggressive, active mixed fund focused on global digital leaders in social media and technology. 60% equities, investing in leading companies of the digital economy.',
    'fund.smat_f1': 'AI and technology focus',
    'fund.smat_f2': 'Global digital champions',
    'fund.smat_f3': '60% equities / 40% bonds',

    'fund.details':    'Details',
    'fund.inst_title': 'Institutional Investors & Family Offices',
    'fund.inst_desc':  'Quint:Essence Capital also offers customised fund solutions for institutional investors and family offices. Contact us for more information.',
    'fund.inst_cta':   'Make an enquiry',

    'phil.eyebrow':   'Investment Philosophy',
    'phil.title':     'The Quintessence of Our Approach',
    'phil.subtitle':  'Three principles that have guided our investment decisions for over three decades.',
    'phil.p1_title':  'Quality over quantity',
    'phil.p1_desc':   'We invest exclusively in companies with proven quality: strong brands, technological leadership, solid balance sheets, and consistent cash flows. No banking sector, no short-term speculation.',
    'phil.p1_detail': 'Maximum 30 positions per portfolio',
    'phil.p2_title':  'Risk minimisation as the foundation',
    'phil.p2_desc':   'Capital protection comes before profit maximisation. Through contra-cyclical investing, strict position limits, and active risk management, we protect our clients\' assets even in turbulent markets.',
    'phil.p2_detail': 'Contra-cyclical investment style',
    'phil.p3_title':  'Long-term perspective',
    'phil.p3_desc':   'Sustainable wealth creation requires patience and discipline. We ignore market noise and short-term trends in order to focus on the essential drivers of long-term value creation.',
    'phil.p3_detail': 'Consistently applied since 1995',

    'phil.sectors_label': 'Focus sectors:',
    'sector.consumer':    'Consumer goods',
    'sector.health':      'Healthcare',
    'sector.tech':        'Technology',
    'sector.energy':      'Energy',
    'sector.infra':       'Infrastructure',
    'sector.commodities': 'Commodities',

    'rec.eyebrow':        'Awards & References',
    'rec.title':          'Recognised quality',
    'rec.subtitle':       'External recognition from independent, renowned institutions confirms our investment philosophy.',
    'rec.finanztest_rank':'Place',
    'rec.finanztest_desc':'The Quint:Essence Strategy Defensive was awarded first place by Stiftung Warentest among the best mixed funds with low risk – multiple times and as the best mixed fund across all six categories.',
    'rec.bloomberg_desc': 'All Quint:Essence funds are listed on Bloomberg and regularly cited. Professional investors can analyse our fund performance via Bloomberg Terminal.',
    'rec.cssf_title':     'CSSF – Regulated & Supervised',
    'rec.cssf_desc':      'Quint:Essence Capital S.A. is registered with and subject to ongoing supervision by the Commission de Surveillance du Secteur Financier (CSSF) in Luxembourg. Registration: RC Luxembourg B.53.021.',
    'rec.onvista_desc':   'Our fund data is available on onvista.de and updated regularly. Retail investors can view fund prices, charts, and key figures there.',
    'rec.disclaimer':     'Past performance is not a reliable indicator of future results. All information on awards refers to historical periods. Investors may receive back less than the amount invested. Please read the current prospectus and key investor information document (KID/KIID) before making an investment decision.',

    'contact.eyebrow':    'Contact',
    'contact.title':      "Let's talk about your goals",
    'contact.subtitle':   'We will be happy to advise you on our investment strategies and how they fit your individual goals and risk profile.',
    'contact.via_website':'Contact via our website',
    'contact.f_name':     'Name',
    'contact.f_name_ph':  'Your full name',
    'contact.f_email':    'Email',
    'contact.f_email_ph': 'your.email@example.com',
    'contact.f_interest': 'Interest',
    'contact.f_int_default':   'Please select...',
    'contact.f_int_defensive': 'Strategy Defensive',
    'contact.f_int_dynamic':   'Strategy Dynamic',
    'contact.f_int_select':    'Strategy Select',
    'contact.f_int_smat':      'Social Media & Technology',
    'contact.f_int_inst':      'Institutional solution',
    'contact.f_int_other':     'Other',
    'contact.f_message':  'Message',
    'contact.f_msg_ph':   'How can we help you?',
    'contact.f_gdpr':     'I consent to my data being used to process my enquiry.',
    'contact.f_submit':   'Send enquiry',
    'contact.f_note':     'Your data is treated confidentially and not shared with third parties. We usually respond within 1–2 business days.',

    'footer.tagline':        'Quality-driven asset management. Bank-independent since 1995.',
    'footer.cssf_short':     'CSSF supervised · B.53.021',
    'footer.nav_title':      'Navigation',
    'footer.funds_title':    'Funds',
    'footer.legal_title':    'Legal',
    'footer.imprint':        'Legal notice',
    'footer.privacy':        'Privacy policy',
    'footer.sfdr':           'SFDR disclosures',
    'footer.reg_title':      'Regulatory Information',
    'footer.reg_text':       'Quint:Essence Capital S.A. is registered with and supervised by the Commission de Surveillance du Secteur Financier (CSSF), 110 route d\'Arlon, L-2991 Luxembourg. Registration number: RC Luxembourg B.53.021. VAT: LU25379354.',
    'footer.reg_risk_label': 'Risk warning:',
    'footer.reg_risk_text':  'Past performance is not a reliable indicator of future results. Investments in funds involve risks, including the possible loss of invested capital. Investors should read the full prospectus and the Key Information Document (KID/KIID) before making an investment decision. This website is directed exclusively at professional and knowledgeable investors and does not constitute a public offer.',
    'footer.reg_sfdr':       'SFDR:',
    'footer.reg_sfdr_text':  'Information on sustainability risks and principal adverse impacts pursuant to Regulation (EU) 2019/2088 (SFDR) is available upon request or via the CSSF database.',
    'footer.rights':         'All rights reserved.',
  }
};

/* ═══════════════════════════════════════════════════════════
   STATE
   ═══════════════════════════════════════════════════════════ */
let currentLang = 'de';

/* ═══════════════════════════════════════════════════════════
   i18n ENGINE
   ═══════════════════════════════════════════════════════════ */
function t(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS['de'][key] || key;
}

function applyTranslations() {
  const lang = currentLang;
  const dict = TRANSLATIONS[lang];

  // Update <html lang>
  document.documentElement.lang = lang;

  // data-i18n elements (text content)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = dict[key] || TRANSLATIONS['de'][key];
    if (val !== undefined) el.textContent = val;
  });

  // data-i18n-ph elements (placeholders)
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    const val = dict[key] || TRANSLATIONS['de'][key];
    if (val !== undefined) el.setAttribute('placeholder', val);
  });

  // Update page title
  const titles = {
    de: 'Quint:Essence Capital S.A. | Qualität. Unabhängigkeit. Beständigkeit.',
    fr: 'Quint:Essence Capital S.A. | Qualité. Indépendance. Durabilité.',
    en: 'Quint:Essence Capital S.A. | Quality. Independence. Durability.',
  };
  document.title = titles[lang] || titles.de;

  // Update meta description
  const descs = {
    de: 'Quint:Essence Capital S.A. – Bankenunabhängige Vermögensverwaltung in Luxemburg. Qualitätsorientierte Anlagestrategie, beaufsichtigt durch die CSSF.',
    fr: 'Quint:Essence Capital S.A. – Gestion d\'actifs indépendante des banques au Luxembourg. Stratégie d\'investissement axée sur la qualité, supervisée par la CSSF.',
    en: 'Quint:Essence Capital S.A. – Bank-independent asset management in Luxembourg. Quality-oriented investment strategy, supervised by the CSSF.',
  };
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', descs[lang] || descs.de);
}

/* ═══════════════════════════════════════════════════════════
   LANGUAGE SWITCHER
   ═══════════════════════════════════════════════════════════ */
function initLangSwitcher() {
  const allBtns = document.querySelectorAll('[data-lang]');

  allBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang === currentLang) return;

      currentLang = lang;

      // Update active state on all lang buttons
      allBtns.forEach(b => {
        const isActive = b.getAttribute('data-lang') === lang;
        b.classList.toggle('active', isActive);
        if (b.hasAttribute('aria-pressed')) {
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        }
      });

      applyTranslations();

      // Persist language choice
      try { localStorage.setItem('qe-lang', lang); } catch (_) {}
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════════════════ */
function initNav() {
  const navbar   = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu  = document.getElementById('nav-menu');

  // Scroll behaviour
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 24);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on nav link click
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (navMenu.classList.contains('open') &&
          !navMenu.contains(e.target) &&
          !hamburger.contains(e.target)) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => sectionObserver.observe(s));
}

/* ═══════════════════════════════════════════════════════════
   SCROLL REVEAL
   ═══════════════════════════════════════════════════════════ */
function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger sibling reveals
        const siblings = entry.target.parentElement
          ? Array.from(entry.target.parentElement.querySelectorAll('.reveal'))
          : [];
        const idx = siblings.indexOf(entry.target);
        const delay = idx * 100;

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  });

  elements.forEach(el => revealObserver.observe(el));
}

/* ═══════════════════════════════════════════════════════════
   CONTACT FORM
   ═══════════════════════════════════════════════════════════ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = form.querySelector('#contact-name')?.value.trim();
    const email   = form.querySelector('#contact-email')?.value.trim();
    const gdpr    = form.querySelector('#contact-gdpr')?.checked;
    const submitBtn = form.querySelector('[type="submit"]');

    // Simple validation
    if (!name || !email || !gdpr) {
      const msgs = {
        de: 'Bitte füllen Sie alle Pflichtfelder aus und stimmen Sie der Datenschutzerklärung zu.',
        fr: 'Veuillez remplir tous les champs obligatoires et accepter la politique de confidentialité.',
        en: 'Please fill in all required fields and agree to the privacy policy.',
      };
      alert(msgs[currentLang] || msgs.de);
      return;
    }

    // Redirect to existing contact page
    const contactUrl = 'https://q-capital.lu/kontakt/';
    window.open(contactUrl, '_blank', 'noopener,noreferrer');
  });
}

/* ═══════════════════════════════════════════════════════════
   SMOOTH SCROLL POLYFILL (for older Safari)
   ═══════════════════════════════════════════════════════════ */
function initSmoothScroll() {
  const navH = parseInt(getComputedStyle(document.documentElement)
    .getPropertyValue('--nav-h')) || 72;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   CURRENT YEAR
   ═══════════════════════════════════════════════════════════ */
function setYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ═══════════════════════════════════════════════════════════
   INIT
   ═══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Restore language preference
  try {
    const saved = localStorage.getItem('qe-lang');
    if (saved && TRANSLATIONS[saved]) currentLang = saved;
  } catch (_) {}

  // Also detect browser language on first visit
  try {
    if (!localStorage.getItem('qe-lang')) {
      const browserLang = (navigator.language || navigator.userLanguage || 'de').split('-')[0].toLowerCase();
      if (TRANSLATIONS[browserLang]) currentLang = browserLang;
    }
  } catch (_) {}

  // Bootstrap all modules
  applyTranslations();
  initLangSwitcher();
  initNav();
  initReveal();
  initContactForm();
  initSmoothScroll();
  setYear();
});
