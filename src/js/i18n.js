/**
 * Internationalisation FR / NL / EN
 * ------------------------------------------------------------------
 * Le français est la langue source : il est lu directement dans le HTML
 * (attributs [data-i18n]) au démarrage → aucune duplication.
 * Seules les chaînes générées en JavaScript ont une entrée FR ici.
 */

export const LANGS = ['fr', 'nl', 'en'];

const fr = {
  'meta.title': 'Losenila Building — Rénovation & restauration à Bruxelles et en Brabant',
  'meta.description':
    'Losenila Building : rénovation complète, restauration de façades, isolation, électricité, sanitaire et finitions. Un seul interlocuteur, tous les corps de métier. Devis gratuit.',
  'a11y.menuClose': 'Fermer le menu',
  'hero.shape.0': 'Maison familiale',
  'hero.shape.1': 'Pignon à gradins flamand',
  'hero.shape.2': 'Arche classique',
  'hero.shape.3': 'Immeuble contemporain',
  'form.err.required': 'Merci de compléter les champs obligatoires.',
  'form.err.email': 'Merci de vérifier votre adresse e-mail.',
  'form.err.consent': 'Merci d’accepter le traitement de vos données.',
  'form.sending': 'Envoi en cours…',
  'form.ok': 'Merci ! Votre demande a bien été envoyée. Nous vous recontactons très vite.',
  'form.okMail': 'Votre client e-mail s’ouvre avec la demande pré-remplie. Il ne reste qu’à l’envoyer.',
  'form.fail': 'Une erreur est survenue. Appelez-nous ou écrivez-nous directement par e-mail.',
  'form.mailSubject': 'Demande de devis',  'config.frameTitle': 'Configurateur de châssis Losenila Building',
};

const nl = {
  'meta.title': 'Losenila Building — Renovatie & restauratie in Brussel en Brabant',
  'meta.description':
    'Losenila Building: totaalrenovatie, gevelrestauratie, isolatie, elektriciteit, sanitair en afwerking. Eén aanspreekpunt voor alle vakgebieden. Gratis offerte.',
  'a11y.skip': 'Naar de inhoud',
  'a11y.nav': 'Hoofdnavigatie',
  'a11y.lang': 'Taal',
  'a11y.menu': 'Menu openen',
  'a11y.menuClose': 'Menu sluiten',
  'a11y.scroll': 'Scrollen',
  'nav.services': 'Diensten',
  'nav.method': 'Werkwijze',
  'nav.reviews': 'Reviews',
  'nav.faq': 'FAQ',
  'nav.config': 'Configurator',
  'nav.contact': 'Contact',
  'cta.quoteShort': 'Gratis offerte',
  'cta.quote': 'Gratis offerte aanvragen',
  'cta.services': 'Ontdek onze diensten',
  'cta.visit': 'Plaatsbezoek plannen',
  'hero.badge': 'Renovatie &amp; restauratie · Brussel &amp; Brabant',
  'hero.title': 'Renoveren met precisie. Restaureren met <em>karakter.</em>',
  'hero.lead':
    'Van het eerste bezoek tot de sleuteloverdracht: metselwerk, isolatie, elektriciteit, sanitair en afwerking. Eén aanspreekpunt, één standaard — kwaliteit.',
  'hero.trust1': 'Opgericht in 2019',
  'hero.trust2': 'Alle vakgebieden',
  'hero.trust3': 'Gratis bezoek &amp; offerte',
  'hero.shape.0': 'Eengezinswoning',
  'hero.shape.1': 'Vlaamse trapgevel',
  'hero.shape.2': 'Klassieke boog',
  'hero.shape.3': 'Hedendaags gebouw',
  'trades.aria': 'Onze vakgebieden',
  'trade.1': 'Metselwerk',
  'trade.2': 'Gevelrestauratie',
  'trade.3': 'Isolatie',
  'trade.4': 'Elektriciteit',
  'trade.5': 'Sanitair',
  'trade.6': 'Pleister- &amp; schilderwerk',
  'trade.7': 'Afwerking',
  'trade.8': 'Metaalconstructies',
  'trade.9': 'Buitenaanleg',
  'trade.10': 'Werfreiniging',
  'statement.aria': 'Onze visie',
  'statement.eyebrow': 'Onze visie',
  'statement.text':
    'Elk gebouw heeft een verhaal. Ons vak: het verlengen — met de juiste materialen, gerespecteerde termijnen en een werf die elke avond netjes wordt achtergelaten.',
  'services.eyebrow': 'Diensten',
  'services.title': 'Eén partner. <em>Alle</em> vakgebieden.',
  'services.lead':
    'Van ruwbouw tot afwerking coördineren onze teams de volledige werf voor een coherent, duurzaam en tijdig resultaat.',
  'svc.1.title': 'Totaalrenovatie',
  'svc.1.text':
    'Woningen, appartementen en handelspanden getransformeerd van ruwbouw tot afwerking. Duidelijke planning, beheerst budget, één werfleider.',
  'svc.1.tag1': 'Sleutel-op-de-deur',
  'svc.1.tag2': 'Coördinatie',
  'svc.1.tag3': 'Particulieren &amp; bedrijven',
  'svc.2.title': 'Gevels &amp; metselwerk',
  'svc.2.text': 'Bakstenen herstellen, voegwerk, natuursteen en gevelreiniging, met respect voor het oorspronkelijke gebouw.',
  'svc.3.title': 'Isolatie &amp; energie',
  'svc.3.text': 'Muren, daken en vloeren geïsoleerd voor meer comfort en een betere energieprestatie (EPB / EPC).',
  'svc.4.title': 'Elektriciteit &amp; sanitair',
  'svc.4.text': 'Conforme installaties, keuringen en volledig vernieuwde badkamers en keukens.',
  'svc.5.title': 'Pleister-, schilder- &amp; afwerking',
  'svc.5.text': 'Pleisterwerk, binnen- en buitenschilderwerk, bekledingen: het detail maakt het verschil.',
  'svc.6.title': 'Metaalconstructies',
  'svc.6.text': 'Productie en plaatsing van draagstructuren, versterkingen, balken en metalen elementen op maat voor openingen en uitbreidingen.',
  'svc.7.title': 'Buitenaanleg &amp; reiniging',
  'svc.7.text': 'Terreinvoorbereiding, buitenaanleg en volledige eindreiniging van de werf. U krijgt een ruimte terug die klaar is om in te leven.',
  'mock.title': 'Werfopvolging',
  'mock.status': 'Lopend',
  'mock.p1': 'Afbraak &amp; voorbereiding',
  'mock.p2': 'Ruwbouw &amp; metselwerk',
  'mock.p3': 'Elektriciteit &amp; sanitair',
  'mock.p4': 'Isolatie',
  'mock.p5': 'Afwerking &amp; schilderwerk',
  'pillars.title': 'Onze engagementen',
  'pillar.1.title': 'Eén aanspreekpunt',
  'pillar.1.text': 'Een vaste verantwoordelijke coördineert elk vakgebied.',
  'pillar.2.title': 'Transparante prijzen',
  'pillar.2.text': 'Een gedetailleerde offerte per post, zonder verrassingen.',
  'pillar.3.title': 'Respect voor het gebouw',
  'pillar.3.text': 'Technieken aangepast aan de leeftijd en het karakter van het pand.',
  'pillar.4.title': 'Nette werf',
  'pillar.4.text': 'Bescherming van de ruimtes en reiniging inbegrepen, van begin tot eind.',
  'method.eyebrow': 'Werkwijze',
  'method.title': 'Van plaatsbezoek tot <em>sleuteloverdracht.</em>',
  'method.lead': 'Een eenvoudig en nauwgezet proces, zodat u bij elke stap de controle behoudt.',
  'step.1.title': 'Bezoek &amp; diagnose',
  'step.1.text': 'We komen ter plaatse de staat van het gebouw beoordelen, luisteren naar uw wensen en bepalen de prioriteiten.',
  'step.2.title': 'Gedetailleerde offerte',
  'step.2.text': 'Een duidelijk voorstel, post per post. U weet precies wat er gebeurt, en tegen welke prijs.',
  'step.3.title': 'Gecoördineerde werf',
  'step.3.text': 'Eén team, één verantwoordelijke, één planning. U wordt bij elke belangrijke stap op de hoogte gehouden.',
  'step.4.title': 'Oplevering &amp; opvolging',
  'step.4.text': 'Kwaliteitscontrole, volledige reiniging en oplevering van de werken in uw aanwezigheid.',
  'reviews.eyebrow': 'Klantenreviews',
  'reviews.title': 'Zij vertrouwden ons <em>hun woning toe.</em>',
  'reviews.lead': 'Tevreden klanten zijn ons beste visitekaartje.',
  'reviews.cta': 'Bekijk onze Facebook-reviews',
  'ctaBand.eyebrow': 'Gratis bezoek &amp; offerte',
  'ctaBand.title': 'Uw project verdient een <em>onberispelijke uitvoering.</em>',
  'ctaBand.lead': 'Vertel ons over uw gebouw. We komen snel bij u terug met een duidelijk en vrijblijvend voorstel.',
  'faq.eyebrow': 'FAQ',
  'faq.title': 'Veelgestelde <em>vragen.</em>',
  'faq.lead': 'Vindt u uw antwoord niet? Schrijf ons, we beantwoorden elke aanvraag.',
  'faq.1.q': 'Is de offerte echt gratis?',
  'faq.1.a': 'Ja. Het plaatsbezoek en de gedetailleerde offerte zijn gratis en vrijblijvend.',
  'faq.2.q': 'In welke regio’s werken jullie?',
  'faq.2.a': 'Voornamelijk in Brussel, Vlaams-Brabant en Waals-Brabant. Neem contact op voor elk ander project in België.',
  'faq.3.q': 'Beheren jullie de volledige werken?',
  'faq.3.a': 'Ja. We coördineren alle vakgebieden — metselwerk, isolatie, elektriciteit, sanitair, afwerking en reiniging — met één werfleider.',
  'faq.4.q': 'Werken jullie ook voor professionals?',
  'faq.4.a': 'Ja: particulieren, handelszaken, syndici en vastgoedinvesteerders.',
  'faq.5.q': 'Kunnen jullie helpen met renovatiepremies?',
  'faq.5.a': 'We wijzen u de weg naar de beschikbare regionale premies (Brussel, Vlaanderen, Wallonië) en leveren de nodige technische documenten voor uw dossier.',
  'contact.eyebrow': 'Contact',
  'contact.title': 'Laten we praten over <em>uw project.</em>',
  'contact.lead': 'Beschrijf uw werken in enkele regels: we nemen contact op om een gratis plaatsbezoek in te plannen.',
  'contact.phone': 'Telefoon',
  'contact.email': 'E-mail',
  'contact.office': 'Maatschappelijke zetel',
  'contact.area': 'Werkgebied',
  'contact.areaValue': 'Brussel · Vlaams-Brabant · Waals-Brabant',
  'form.name': 'Volledige naam',
  'form.phone': 'Telefoon',
  'form.email': 'E-mail',
  'form.city': 'Gemeente',
  'form.type': 'Type werken',
  'form.type.0': 'Maak een keuze…',
  'form.type.other': 'Andere',
  'form.message': 'Uw project',
  'form.message.ph': 'Type pand, oppervlakte, gewenste werken, timing…',
  'form.consent': 'Ik ga ermee akkoord dat mijn gegevens uitsluitend gebruikt worden om mijn aanvraag te behandelen.',
  'form.submit': 'Aanvraag versturen',
  'form.err.required': 'Gelieve de verplichte velden in te vullen.',
  'form.err.email': 'Gelieve uw e-mailadres te controleren.',
  'form.err.consent': 'Gelieve akkoord te gaan met de verwerking van uw gegevens.',
  'form.sending': 'Bezig met verzenden…',
  'form.ok': 'Bedankt! Uw aanvraag is verzonden. We nemen snel contact met u op.',
  'form.okMail': 'Uw e-mailprogramma opent met de ingevulde aanvraag. U hoeft ze enkel nog te versturen.',
  'form.fail': 'Er ging iets mis. Bel of mail ons rechtstreeks.',
  'form.mailSubject': 'Offerteaanvraag',
  'footer.tagline': 'Renovatie, restauratie en afwerking — alle vakgebieden, één aanspreekpunt.',
  'footer.company': 'Bedrijf',
  'footer.follow': 'Volg ons',
  'footer.credit': 'Design &amp; ontwikkeling: CORE829',  'trade.11': 'Ramen &amp; schrijnwerk',
  'config.eyebrow': 'Ramen &amp; schrijnwerk',
  'config.title': 'Configureer uw ramen <em>in enkele klikken.</em>',
  'config.lead': 'Ramen en deuren op maat: kies het model, de afmetingen en de afwerking, en verstuur uw aanvraag. We komen bij u terug met een persoonlijke offerte.',
  'config.point1': 'Begeleide configuratie, stap voor stap',
  'config.point2': 'Realtime voorbeeld van uw raam',
  'config.point3': 'Gratis en vrijblijvende aanvraag',
  'config.bar': 'Ramenconfigurator',
  'config.live': 'Online',
  'config.loading': 'Configurator wordt geladen…',
  'config.blocked': 'De configurator kan hier niet worden weergegeven.',
  'config.open': 'Openen in een nieuw tabblad',
  'config.frameTitle': 'Ramenconfigurator Losenila Building',
};

const en = {
  'meta.title': 'Losenila Building — Renovation & restoration in Brussels and Brabant',
  'meta.description':
    'Losenila Building: full renovations, façade restoration, insulation, electrical, plumbing and finishing. One point of contact for every trade. Free quote.',
  'a11y.skip': 'Skip to content',
  'a11y.nav': 'Main navigation',
  'a11y.lang': 'Language',
  'a11y.menu': 'Open menu',
  'a11y.menuClose': 'Close menu',
  'a11y.scroll': 'Scroll',
  'nav.services': 'Services',
  'nav.method': 'Process',
  'nav.reviews': 'Reviews',
  'nav.faq': 'FAQ',
  'nav.config': 'Configurator',
  'nav.contact': 'Contact',
  'cta.quoteShort': 'Free quote',
  'cta.quote': 'Request a free quote',
  'cta.services': 'Explore our services',
  'cta.visit': 'Book a site visit',
  'hero.badge': 'Renovation &amp; restoration · Brussels &amp; Brabant',
  'hero.title': 'Renovate with precision. Restore with <em>character.</em>',
  'hero.lead':
    'From the first visit to the handover: masonry, insulation, electrical, plumbing and finishing. One point of contact, one standard — quality.',
  'hero.trust1': 'Founded in 2019',
  'hero.trust2': 'Every trade in-house',
  'hero.trust3': 'Free visit &amp; quote',
  'hero.shape.0': 'Family home',
  'hero.shape.1': 'Flemish stepped gable',
  'hero.shape.2': 'Classical arch',
  'hero.shape.3': 'Contemporary building',
  'trades.aria': 'Our trades',
  'trade.1': 'Masonry',
  'trade.2': 'Façade restoration',
  'trade.3': 'Insulation',
  'trade.4': 'Electrical',
  'trade.5': 'Plumbing',
  'trade.6': 'Plastering &amp; painting',
  'trade.7': 'Finishing',
  'trade.8': 'Steel structures',
  'trade.9': 'Landscaping',
  'trade.10': 'Site cleaning',
  'statement.aria': 'Our vision',
  'statement.eyebrow': 'Our vision',
  'statement.text':
    'Every building has a story. Our craft is to extend it — with the right materials, deadlines kept and a site left clean, every single evening.',
  'services.eyebrow': 'Services',
  'services.title': 'One partner. <em>Every</em> trade.',
  'services.lead':
    'From structure to finishing, our teams coordinate the entire project for a coherent, durable result — delivered on time.',
  'svc.1.title': 'Full renovation',
  'svc.1.text':
    'Houses, apartments and shops transformed from structural work to finishing. A clear schedule, a controlled budget, one site manager.',
  'svc.1.tag1': 'Turnkey',
  'svc.1.tag2': 'Coordination',
  'svc.1.tag3': 'Private &amp; business',
  'svc.2.title': 'Façades &amp; masonry',
  'svc.2.text': 'Brick restoration, repointing, stonework and façade cleaning, respecting the original building.',
  'svc.3.title': 'Insulation &amp; energy',
  'svc.3.text': 'Insulated walls, roofs and floors for more comfort and better energy performance (EPB / EPC).',
  'svc.4.title': 'Electrical &amp; plumbing',
  'svc.4.text': 'Compliant installations, upgrades to code, and bathrooms and kitchens renovated from A to Z.',
  'svc.5.title': 'Plastering, painting &amp; finishing',
  'svc.5.text': 'Plasterwork, interior and exterior painting, wall and floor coverings: details make the difference.',
  'svc.6.title': 'Steel structures',
  'svc.6.text': 'Fabrication and installation of frames, reinforcements, beams and custom steel elements for openings and extensions.',
  'svc.7.title': 'Exteriors &amp; cleaning',
  'svc.7.text': 'Site preparation, landscaping and a complete final clean. You get back a space that is ready to live in.',
  'mock.title': 'Project tracking',
  'mock.status': 'In progress',
  'mock.p1': 'Demolition &amp; preparation',
  'mock.p2': 'Structural work &amp; masonry',
  'mock.p3': 'Electrical &amp; plumbing',
  'mock.p4': 'Insulation',
  'mock.p5': 'Finishing &amp; painting',
  'pillars.title': 'Our commitments',
  'pillar.1.title': 'One point of contact',
  'pillar.1.text': 'A dedicated manager coordinates every trade.',
  'pillar.2.title': 'Transparent pricing',
  'pillar.2.text': 'A detailed, line-by-line quote. No surprises.',
  'pillar.3.title': 'Respect for the building',
  'pillar.3.text': 'Techniques suited to the age and character of each property.',
  'pillar.4.title': 'A clean site',
  'pillar.4.text': 'Protection and cleaning included, from start to finish.',
  'method.eyebrow': 'Process',
  'method.title': 'From site visit to <em>handover.</em>',
  'method.lead': 'A simple, rigorous process designed to keep you in control at every step.',
  'step.1.title': 'Visit &amp; assessment',
  'step.1.text': 'We come on site to assess the building, listen to your goals and set priorities.',
  'step.2.title': 'Detailed quote',
  'step.2.text': 'A clear, line-by-line proposal. You know exactly what will be done, and at what price.',
  'step.3.title': 'Coordinated works',
  'step.3.text': 'One team, one manager, one schedule. You are kept informed at every key milestone.',
  'step.4.title': 'Handover &amp; follow-up',
  'step.4.text': 'Quality control, a full clean and handover of the works with you on site.',
  'reviews.eyebrow': 'Client reviews',
  'reviews.title': 'They trusted us with <em>their home.</em>',
  'reviews.lead': 'Satisfied clients are our best business card.',
  'reviews.cta': 'See our Facebook reviews',
  'ctaBand.eyebrow': 'Free visit &amp; quote',
  'ctaBand.title': 'Your project deserves <em>flawless execution.</em>',
  'ctaBand.lead': 'Tell us about your building. We will get back to you quickly with a clear, no-obligation proposal.',
  'faq.eyebrow': 'FAQ',
  'faq.title': 'Frequently asked <em>questions.</em>',
  'faq.lead': 'Can’t find your answer? Write to us — we reply to every request.',
  'faq.1.q': 'Is the quote really free?',
  'faq.1.a': 'Yes. The site visit and detailed quote are free and without obligation.',
  'faq.2.q': 'Which areas do you cover?',
  'faq.2.a': 'Mainly Brussels, Flemish Brabant and Walloon Brabant. Contact us for any other project in Belgium.',
  'faq.3.q': 'Do you manage the entire project?',
  'faq.3.a': 'Yes. We coordinate every trade — masonry, insulation, electrical, plumbing, finishing and cleaning — with a single site manager.',
  'faq.4.q': 'Do you also work for businesses?',
  'faq.4.a': 'Yes: homeowners, shops, property managers and real-estate investors.',
  'faq.5.q': 'Can you help with renovation grants?',
  'faq.5.a': 'We point you to the available regional grants (Brussels, Flanders, Wallonia) and provide the technical documents your application needs.',
  'contact.eyebrow': 'Contact',
  'contact.title': 'Let’s talk about <em>your project.</em>',
  'contact.lead': 'Describe your works in a few lines: we will get back to you to arrange a free site visit.',
  'contact.phone': 'Phone',
  'contact.email': 'Email',
  'contact.office': 'Registered office',
  'contact.area': 'Service area',
  'contact.areaValue': 'Brussels · Flemish Brabant · Walloon Brabant',
  'form.name': 'Full name',
  'form.phone': 'Phone',
  'form.email': 'Email',
  'form.city': 'Town',
  'form.type': 'Type of works',
  'form.type.0': 'Select…',
  'form.type.other': 'Other',
  'form.message': 'Your project',
  'form.message.ph': 'Property type, surface area, works needed, timing…',
  'form.consent': 'I agree that my data will be used solely to process my request.',
  'form.submit': 'Send my request',
  'form.err.required': 'Please complete the required fields.',
  'form.err.email': 'Please check your email address.',
  'form.err.consent': 'Please accept the processing of your data.',
  'form.sending': 'Sending…',
  'form.ok': 'Thank you! Your request has been sent. We will be in touch shortly.',
  'form.okMail': 'Your email client is opening with the request pre-filled. Just press send.',
  'form.fail': 'Something went wrong. Please call or email us directly.',
  'form.mailSubject': 'Quote request',
  'footer.tagline': 'Renovation, restoration and finishing — every trade, one point of contact.',
  'footer.company': 'Company',
  'footer.follow': 'Follow us',
  'footer.credit': 'Design &amp; development: CORE829',  'trade.11': 'Windows &amp; joinery',
  'config.eyebrow': 'Windows &amp; joinery',
  'config.title': 'Configure your windows <em>in a few clicks.</em>',
  'config.lead': 'Made-to-measure windows and doors: choose the model, dimensions and finishes, then send your request. We will get back to you with a tailored quote.',
  'config.point1': 'Guided, step-by-step configuration',
  'config.point2': 'Real-time preview of your window',
  'config.point3': 'Free, no-obligation request',
  'config.bar': 'Window configurator',
  'config.live': 'Online',
  'config.loading': 'Loading the configurator…',
  'config.blocked': 'The configurator cannot be displayed here.',
  'config.open': 'Open in a new tab',
  'config.frameTitle': 'Losenila Building window configurator',
};

const dict = { fr, nl, en };
const STORAGE_KEY = 'lb-lang';
let current = 'fr';
const listeners = new Set();

/** Capture les textes FR du DOM (source de vérité) une seule fois. */
function captureSource() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (!(k in fr)) fr[k] = el.innerHTML.trim();
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    parseAttr(el).forEach(([attr, k]) => {
      if (!(k in fr) && el.hasAttribute(attr)) fr[k] = el.getAttribute(attr);
    });
  });
}

function parseAttr(el) {
  return el.dataset.i18nAttr.split(';').map((pair) => pair.split(':').map((s) => s.trim()));
}

export function t(key) {
  return dict[current][key] ?? fr[key] ?? key;
}

export function getLang() {
  return current;
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setLang(lang, { persist = true } = {}) {
  if (!LANGS.includes(lang)) lang = 'fr';
  current = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = t(el.dataset.i18n);
    if (el.innerHTML.trim() !== value) el.innerHTML = value;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    parseAttr(el).forEach(([attr, k]) => el.setAttribute(attr, t(k)));
  });
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* stockage indisponible (mode privé) */
    }
  }
  listeners.forEach((fn) => fn(lang));
}

export function initI18n() {
  captureSource();
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    /* noop */
  }
  const fromUrl = new URLSearchParams(location.search).get('lang');
  const browser = (navigator.language || 'fr').slice(0, 2).toLowerCase();
  const initial = [fromUrl, saved, browser].find((l) => LANGS.includes(l)) || 'fr';
  setLang(initial, { persist: false });
  document.querySelectorAll('[data-lang]').forEach((btn) =>
    btn.addEventListener('click', () => setLang(btn.dataset.lang)),
  );
}
