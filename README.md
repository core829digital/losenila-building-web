# Losenila Building — Landing page

Landing page di presentazione per **Losenila Building SRL** (rénovation & restauration, Belgio).
Progetto CORE829 — dark mode, stile SaaS 2026, hero 3D animato, trilingue FR / NL / EN.

## Dati aziendali verificati (registri pubblici belgi)

| Dato | Valore |
| --- | --- |
| Ragione sociale | Losenila Building SRL / BV |
| N° impresa (BCE/KBO) | 0733.556.362 — IVA BE0733556362 |
| Fondazione | 30/08/2019 |
| Sede legale | Da Vincilaan 1, 1930 Zaventem |
| Attività registrate (NACE) | muratura, isolamento, impianti elettrici, sanitari, finiture, pittura, strutture metalliche, preparazione cantiere, pulizia edifici, sistemazioni esterne, commercio immobiliare |
| Facebook | https://www.facebook.com/100064145521014 |

La pagina Facebook non è leggibile da strumenti automatici (richiede login): telefono, e-mail,
orari e recensioni reali **non sono stati recuperati** → vedi checklist sotto.

## ⚠️ Checklist obbligatoria prima della messa online

1. **Contatti reali** → `src/js/config.js` (`phoneDisplay`, `phoneE164`, `email`, `whatsappE164`),
   poi `npm run build`. Aggiornare anche i valori di fallback in `index.html` (cercare `+32 000` e `info@losenila-building.be`).
2. **Recensioni**: le 6 recensioni in `index.html` (sezione `#avis`, marcate `PLACEHOLDER`) sono **esempi**.
   Sostituirle con recensioni reali (Facebook / Google) con il consenso degli autori. Pubblicare recensioni inventate
   è una pratica commerciale ingannevole (Codice di diritto economico belga, libro VI).
3. **Affermazioni da confermare con il cliente**: "Visite & devis gratuits", zone d'intervento
   (Bruxelles · Brabant flamand · Brabant wallon), assistenza per i premi alla ristrutturazione, lavori per syndics/investitori.
4. **Form**: impostare `formEndpoint` in `src/js/config.js` (Formspree, Web3Forms, API propria).
   Senza endpoint il form apre il client e-mail con la richiesta precompilata.
5. **Dominio**: inserire l'URL definitivo e aggiungere `<link rel="canonical">`, `og:url` e `url` nel JSON-LD
   (le immagini OG devono avere URL assoluto per Facebook/WhatsApp).
6. **Privacy / cookie**: aggiungere una pagina "Politique de confidentialité" (GDPR) collegata al checkbox del form.
   Il sito non usa cookie né servizi terzi (font e librerie sono self-hosted).
7. **Configuratore infissi OneSpec** (sezione `#menuiserie`, ID in `src/js/config.js`):
   - il widget appare solo sui domini elencati in *Siti autorizzati* del pannello OneSpec
     (oggi: `losenila-building-web.vercel.app`). Aggiungere il dominio definitivo prima di collegarlo;
   - correggere nel pannello OneSpec i contenuti non adatti al Belgio: IVA 22% (in Belgio è 21%,
     o 6% per la ristrutturazione di abitazioni con più di 10 anni), norma di posa italiana UNI 11673,
     nomi dei materiali in italiano ("Legno", "Alluminio"), listino prezzi;
   - è un servizio di terze parti (iframe): citarlo nella privacy policy.
8. **Foto dei cantieri**: appena disponibili, aggiungere una sezione "Réalisations" (prima/dopo) — è il contenuto
   che converte di più nel settore edilizio.

## Struttura

```
index.html                 Pagina (FR = lingua sorgente, SEO + JSON-LD GeneralContractor)
assets/css/styles.css      Design system completo (token, componenti, responsive, reduced-motion)
assets/js/                 Bundle di produzione generato (NON modificare a mano)
assets/fonts/              Inter Tight + Instrument Serif (self-hosted, GDPR)
assets/img/                Logo, favicon, og-image.jpg, apple-touch-icon.png
src/js/main.js             Smooth scroll (Lenis), GSAP ScrollTrigger, header, motion, form
src/js/hero3d.js           Hero Three.js: voxel che si assemblano in 4 strutture
src/js/i18n.js             Traduzioni NL / EN (il FR è letto dall'HTML)
src/js/config.js           Contatti e endpoint form (fonte unica)
scripts/build.mjs          Build esbuild (minify + code-splitting)
scripts/assets.mjs         Rigenera og-image.jpg e apple-touch-icon.png
```

## Sviluppo

```bash
npm install
npm run dev      # server locale su http://localhost:5173
npm run watch    # rebuild automatico di src/js → assets/js
npm run build    # build di produzione
npm run assets   # rigenera immagine social (con `npm run dev` attivo)
```

Il sito è **100% statico**: basta caricare `index.html` + `assets/` su qualsiasi hosting
(Netlify, Vercel, Cloudflare Pages, OVH, Combell…). `src/`, `scripts/` e `node_modules/` non servono in produzione.

### Deploy su Vercel

Già configurato in `vercel.json`: nessuna installazione npm, il build (`node scripts/dist.mjs`) copia solo
`index.html` + `assets/` in `dist/`, cache lunga su font/chunk e header di sicurezza.
In Vercel: *Import Project* → questo repo → Framework Preset **Other** → nessun'altra impostazione.
Dopo ogni modifica a `src/js/`, eseguire `npm run build` e committare anche `assets/js/`.

> Il repository GitHub deve essere in formato SHA-1 (quello predefinito): Vercel non riesce a clonare i repository SHA-256.

## Scelte tecniche

- **Hero 3D**: un solo `InstancedMesh` (1 draw call). I blocchi si assemblano dal basso verso l'alto come un cantiere:
  casa → pignone a gradoni fiammingo → arco classico → edificio contemporaneo. Three.js è caricato in lazy
  (chunk separato) dopo il primo render; il rendering si sospende fuori schermo o con tab inattiva.
- **Performance**: JS principale ~60 KB gzip, Three.js ~140 KB gzip caricato a parte; nessuna richiesta a CDN esterni.
- **Accessibilità**: HTML semantico, skip-link, focus visibili, `aria-*` su menu/lingue/FAQ,
  `prefers-reduced-motion` rispettato (niente smooth scroll, 3D statico, contenuti subito visibili),
  pagina leggibile anche senza JavaScript.
- **Lingue**: rilevamento automatico (browser → FR/NL/EN), scelta salvata, forzabile con `?lang=nl`.
