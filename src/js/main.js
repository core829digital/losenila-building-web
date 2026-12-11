/**
 * Losenila Building — interactions & motion design
 * Lenis (smooth scroll) + GSAP ScrollTrigger, Three.js chargé à la demande.
 */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONFIG } from './config.js';
import { getLang, initI18n, onLangChange, t } from './i18n.js';

gsap.registerPlugin(ScrollTrigger);

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ------------------------------------------------------------------ */
/* Coordonnées (source unique : config.js)                             */
/* ------------------------------------------------------------------ */
function applyContacts() {
  const map = {
    phone: `tel:${CONFIG.phoneE164}`,
    email: `mailto:${CONFIG.email}`,
    whatsapp: `https://wa.me/${CONFIG.whatsappE164}`,
    facebook: CONFIG.facebook,
    'facebook-reviews': `${CONFIG.facebook.replace(/\/$/, '')}/reviews`,
  };
  $$('[data-contact]').forEach((el) => {
    const href = map[el.dataset.contact];
    if (href) el.setAttribute('href', href);
  });
  const text = { phone: CONFIG.phoneDisplay, email: CONFIG.email };
  $$('[data-contact-text]').forEach((el) => {
    el.textContent = text[el.dataset.contactText] ?? el.textContent;
  });
  $$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
}

/* ------------------------------------------------------------------ */
/* Smooth scroll                                                        */
/* ------------------------------------------------------------------ */
let lenis = null;
function initSmoothScroll() {
  if (!reduceMotion) {
    lenis = new Lenis({ duration: 1.15, easing: (x) => 1 - Math.pow(1 - x, 4), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add('lenis');
  }

  const headerOffset = () => -($('.nav__bar')?.offsetHeight ?? 64) - 28;
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = id === '#top' ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      closeMenu();
      if (lenis) {
        // Resynchronise Lenis sur la position réelle (un scroll natif tactile juste avant le tap
        // peut ne pas encore être pris en compte) : sans cela la cible calculée est décalée.
        lenis.reset();
        lenis.scrollTo(target, { offset: target === 0 ? 0 : headerOffset(), duration: 1.4 });
      } else {
        const y = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY + headerOffset();
        window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
      if (target !== 0) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      history.replaceState(null, '', id === '#top' ? location.pathname + location.search : id);
    }),
  );
}

/* ------------------------------------------------------------------ */
/* Header flottant                                                      */
/* ------------------------------------------------------------------ */
const nav = $('[data-nav]');
const burger = $('.nav__burger');
const sheet = $('#mobile-menu');

function openMenu() {
  sheet.hidden = false;
  requestAnimationFrame(() => nav.classList.add('is-open'));
  burger.setAttribute('aria-expanded', 'true');
  burger.setAttribute('aria-label', t('a11y.menuClose'));
  lenis?.stop();
}
function closeMenu() {
  if (!nav.classList.contains('is-open')) return;
  nav.classList.remove('is-open');
  burger.setAttribute('aria-expanded', 'false');
  burger.setAttribute('aria-label', t('a11y.menu'));
  lenis?.start();
  setTimeout(() => {
    if (!nav.classList.contains('is-open')) sheet.hidden = true;
  }, 350);
}

function initNav() {
  burger.addEventListener('click', () => (nav.classList.contains('is-open') ? closeMenu() : openMenu()));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu());
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => e.matches && closeMenu());

  const update = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
    // WhatsApp flottant : visible une fois le hero dépassé (ne masque jamais les CTA du hero)
    document.body.classList.toggle('show-fab', window.scrollY > window.innerHeight * 0.75);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });

  // Pastille active glissante
  const links = $$('.nav__links a');
  const pill = $('.nav__pill');
  let active = null;
  const movePill = (el) => {
    if (!el) {
      pill.style.opacity = '0';
      return;
    }
    pill.style.opacity = '1';
    pill.style.width = `${el.offsetWidth}px`;
    pill.style.transform = `translateX(${el.offsetLeft}px)`;
  };
  links.forEach((a) => {
    a.addEventListener('mouseenter', () => movePill(a));
    a.addEventListener('focus', () => movePill(a));
  });
  $('.nav__links').addEventListener('mouseleave', () => movePill(active));

  links.forEach((a) => {
    const section = $(a.getAttribute('href'));
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: ({ isActive }) => {
        if (isActive) active = a;
        else if (active === a) active = null;
        links.forEach((l) => l.classList.toggle('is-active', l === active));
        if (active) a.setAttribute('aria-current', 'true');
        links.filter((l) => l !== active).forEach((l) => l.removeAttribute('aria-current'));
        movePill(active);
      },
    });
  });
  onLangChange(() => requestAnimationFrame(() => movePill(active)));
  window.addEventListener('resize', () => movePill(active));
}

/* ------------------------------------------------------------------ */
/* Découpage en mots (préserve <em>, <br>…)                             */
/* ------------------------------------------------------------------ */
function splitWords(el, cls = 'w') {
  const walk = (node) => {
    const frag = document.createDocumentFragment();
    node.childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else {
            const outer = document.createElement('span');
            outer.className = cls;
            const inner = document.createElement('span');
            inner.className = `${cls}__i`;
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
          }
        });
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        const clone = child.cloneNode(false);
        clone.appendChild(walk(child));
        frag.appendChild(clone);
      }
    });
    return frag;
  };
  const label = el.textContent.replace(/\s+/g, ' ').trim();
  const frag = walk(el);
  el.textContent = '';
  el.appendChild(frag);
  el.setAttribute('aria-label', label);
  $$(`.${cls}`, el).forEach((w) => w.setAttribute('aria-hidden', 'true'));
  return $$(`.${cls}__i`, el);
}

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */
let heroPlayed = false;
function animateHero() {
  const title = $('[data-split]');
  const words = splitWords(title);
  if (reduceMotion) return;
  if (heroPlayed) {
    gsap.fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.03 });
    return;
  }
  heroPlayed = true;
  gsap.set(title, { autoAlpha: 1 });
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.fromTo(nav, { y: -40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1 }, 0)
    .fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.055 }, 0.15)
    .fromTo('[data-hero-fade]', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.09 }, 0.35)
    .fromTo('[data-hero-visual]', { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 1.6 }, 0.2)
    .fromTo('.scroll-cue', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1.1);

  // Parallaxe douce du hero à la sortie
  gsap.to('.hero__copy', {
    yPercent: -12,
    autoAlpha: 0.25,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('[data-hero-visual]', {
    yPercent: 10,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
}

function initHero3DLazy() {
  const host = $('[data-hero-canvas]');
  const hudIndex = $('[data-hud-index]');
  const hudLabel = $('[data-hud-label]');
  const hudFill = $('[data-hud-fill]');
  if (!host) return;

  let currentShape = 0;
  let total = 4;
  const updateHud = (i) => {
    currentShape = i;
    hudIndex.textContent = `${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    hudLabel.textContent = t(`hero.shape.${i}`);
    if (!reduceMotion) {
      hudFill.style.transition = 'none';
      hudFill.style.transform = 'scaleX(0)';
      void hudFill.offsetWidth;
      hudFill.style.transition = 'transform 5.4s linear';
      hudFill.style.transform = 'scaleX(1)';
    } else hudFill.style.transform = 'scaleX(1)';
  };
  updateHud(0);
  onLangChange(() => (hudLabel.textContent = t(`hero.shape.${currentShape}`)));

  const supportsWebGL = (() => {
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      return false;
    }
  })();
  if (!supportsWebGL) return;

  const load = () =>
    import('./hero3d.js')
      .then(({ initHero3D }) => {
        const api = initHero3D(host, { onShape: updateHud, reducedMotion: reduceMotion });
        total = api.count;
      })
      .catch((err) => console.warn('[hero3d]', err));

  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 600 });
  else setTimeout(load, 120);
}

/* ------------------------------------------------------------------ */
/* Apparitions au scroll                                                */
/* ------------------------------------------------------------------ */
function initReveals() {
  if (reduceMotion) return;
  gsap.set('[data-reveal]', { autoAlpha: 0, y: 32 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.05, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });

  // Barres du mock de suivi de chantier + étiquette énergétique
  $$('.mock__bar i').forEach((bar) =>
    gsap.from(bar, {
      scaleX: 0,
      duration: 1.6,
      ease: 'expo.out',
      scrollTrigger: { trigger: bar, start: 'top 90%', once: true },
    }),
  );
  const marker = $('.epc__marker');
  if (marker)
    gsap.fromTo(
      marker,
      { '--y': 4 },
      { '--y': 1, duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: marker, start: 'top 85%', once: true } },
    );
}

/* Manifeste : chaque mot s'allume au rythme du scroll */
let statementST = null;
function initStatement() {
  const el = $('[data-scrub-words]');
  if (!el) return;
  const words = splitWords(el, 'sw');
  statementST?.scrollTrigger?.kill();
  statementST?.kill();
  if (reduceMotion) return;
  statementST = gsap.fromTo(
    words,
    { opacity: 0.14 },
    {
      opacity: 1,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
    },
  );
}

/* Méthode : rail de progression + étapes actives */
function initSteps() {
  const progress = $('[data-steps-progress]');
  const steps = $$('[data-step]');
  if (!progress) return;
  if (reduceMotion) {
    steps.forEach((s) => s.classList.add('is-active'));
    progress.style.transform = 'scaleY(1)';
    return;
  }
  gsap.fromTo(
    progress,
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: '[data-steps]', start: 'top 65%', end: 'bottom 65%', scrub: 0.5 },
    },
  );
  steps.forEach((step) =>
    ScrollTrigger.create({
      trigger: step,
      start: 'top 66%',
      onEnter: () => step.classList.add('is-active'),
      onLeaveBack: () => step.classList.remove('is-active'),
    }),
  );
}

/* ------------------------------------------------------------------ */
/* Micro-interactions                                                   */
/* ------------------------------------------------------------------ */
function initSpotlight() {
  if (!finePointer) return;
  $$('[data-spotlight]').forEach((card) =>
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }),
  );
}

function initMagnetic() {
  if (!finePointer || reduceMotion) return;
  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
    });
    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

/* Marquees infinis : on duplique le contenu jusqu'à couvrir 2× l'écran */
function initMarquees() {
  $$('[data-marquee]').forEach((m) => {
    const track = $('.marquee__track', m);
    const originals = [...track.children];
    const fill = () => {
      // Retire les clones précédents
      $$('[data-clone]', track).forEach((c) => c.remove());
      const baseWidth = track.scrollWidth;
      if (!baseWidth) return;
      const copies = Math.max(1, Math.ceil((window.innerWidth * 2) / baseWidth));
      for (let i = 0; i < copies; i++)
        originals.forEach((node) => {
          const c = node.cloneNode(true);
          c.setAttribute('data-clone', '');
          c.setAttribute('aria-hidden', 'true');
          track.appendChild(c);
        });
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      track.style.setProperty('--loop', `${baseWidth + gap}px`);
      track.style.setProperty('--dur', `${Math.round(baseWidth / (m.classList.contains('marquee--reviews') ? 42 : 60))}s`);
    };
    fill();
    let rt;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(fill, 200);
    });
    onLangChange(() => requestAnimationFrame(fill));
  });
}

/* FAQ : ouverture/fermeture animée, accessible (details/summary natifs) */
function initFaq() {
  $$('.faq__item').forEach((d) => {
    const summary = $('summary', d);
    const body = $('.faq__a', d);
    summary.addEventListener('click', (e) => {
      if (reduceMotion) return;
      e.preventDefault();
      if (d.dataset.animating) return;
      d.dataset.animating = '1';
      if (!d.open) {
        d.open = true;
        const h = body.scrollHeight;
        body.animate([{ height: '0px', opacity: 0 }, { height: `${h}px`, opacity: 1 }], {
          duration: 420,
          easing: 'cubic-bezier(.16,1,.3,1)',
        }).onfinish = () => {
          delete d.dataset.animating;
          ScrollTrigger.refresh();
        };
      } else {
        const h = body.scrollHeight;
        body.animate([{ height: `${h}px`, opacity: 1 }, { height: '0px', opacity: 0 }], {
          duration: 320,
          easing: 'cubic-bezier(.7,0,.84,0)',
        }).onfinish = () => {
          d.open = false;
          delete d.dataset.animating;
          ScrollTrigger.refresh();
        };
      }
    });
  });
}

/* ------------------------------------------------------------------ */
/* Configurateur de châssis (OneSpec)                                   */
/* ------------------------------------------------------------------ */
/**
 * Widget tiers : le script n'est injecté qu'à l'approche de la section
 * (performance + aucune requête externe pour qui n'y arrive pas).
 * Changement de langue → le widget est remonté dans la nouvelle langue.
 * Sans signal « ready » après 12 s (domaine non autorisé, bloqueur…) → lien de secours.
 */
function initConfigurator() {
  const frame = $('[data-configurator]');
  const slot = $('[data-configurator-slot]');
  const link = $('[data-configurator-link]');
  if (!frame || !slot || !CONFIG.onespec?.id) return;

  const { src, id } = CONFIG.onespec;
  const directUrl = (lang) => `${new URL(src).origin}/w/${id}?lang=${lang}&theme=dark`;
  let mountedLang = null;
  let timeout = 0;

  const setState = (state) => {
    frame.dataset.state = state; // loading | ready | blocked
  };

  // Le bouton WhatsApp flottant ne doit pas masquer les champs du configurateur (mobile)
  new IntersectionObserver(([entry]) => document.body.classList.toggle('in-config', entry.isIntersecting), {
    rootMargin: '-20% 0px -20% 0px',
  }).observe(frame);

  const mount = () => {
    const lang = getLang();
    link.href = directUrl(lang);
    if (mountedLang === lang) return;
    mountedLang = lang;

    // Évite le saut de page pendant le remplacement du widget
    if (slot.offsetHeight) slot.style.minHeight = `${slot.offsetHeight}px`;
    slot.replaceChildren();
    $$('script[data-onespec]').forEach((el) => el.remove());

    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    Object.assign(script.dataset, {
      onespec: id,
      lang,
      theme: 'dark',
      accent: '#e2703a',
      mode: 'guided',
      minHeight: '640',
      target: '[data-configurator-slot]',
      title: t('config.frameTitle'),
    });
    script.addEventListener('error', () => setState('blocked'));
    frame.appendChild(script);

    setState('loading');
    clearTimeout(timeout);
    timeout = setTimeout(() => frame.dataset.state === 'loading' && setState('blocked'), 12000);
  };

  window.addEventListener('onespec:ready', () => {
    clearTimeout(timeout);
    setState('ready');
    slot.style.minHeight = '';
  });

  // L'iframe adapte sa hauteur au contenu → recalcul des déclencheurs de scroll
  let rt = 0;
  new ResizeObserver(() => {
    clearTimeout(rt);
    rt = setTimeout(() => ScrollTrigger.refresh(), 150);
  }).observe(slot);

  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      mount();
      onLangChange(mount);
    },
    { rootMargin: '800px 0px' },
  );
  io.observe(frame);
  onLangChange((lang) => (link.href = directUrl(lang)));
}

/* ------------------------------------------------------------------ */
/* Formulaire de devis                                                  */
/* ------------------------------------------------------------------ */
function initForm() {
  const form = $('[data-form]');
  if (!form) return;
  const status = $('[data-form-status]', form);
  const setStatus = (msg, type = '') => {
    status.textContent = msg;
    status.dataset.type = type;
  };

  form.addEventListener('input', (e) => e.target.closest('.field, .check')?.classList.remove('is-invalid'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    let firstInvalid = null;
    let error = 'form.err.required';
    $$('input, select, textarea', form).forEach((field) => {
      const wrap = field.closest('.field, .check');
      const valid = field.checkValidity();
      wrap?.classList.toggle('is-invalid', !valid);
      field.setAttribute('aria-invalid', String(!valid));
      if (!valid && !firstInvalid) {
        firstInvalid = field;
        if (field.type === 'email' && field.value) error = 'form.err.email';
        if (field.type === 'checkbox') error = 'form.err.consent';
      }
    });
    if (firstInvalid) {
      setStatus(t(error), 'error');
      firstInvalid.focus();
      return;
    }

    const payload = Object.fromEntries(data.entries());
    payload.language = document.documentElement.lang;
    const button = $('button[type="submit"]', form);
    button.disabled = true;
    setStatus(t('form.sending'));

    try {
      if (CONFIG.formEndpoint) {
        const res = await fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus(t('form.ok'), 'success');
      } else {
        const lines = [
          `${t('form.name')}: ${payload.name}`,
          `${t('form.phone')}: ${payload.phone}`,
          `${t('form.email')}: ${payload.email}`,
          `${t('form.city')}: ${payload.city || '—'}`,
          `${t('form.type')}: ${payload.type}`,
          '',
          payload.message,
        ];
        const href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`${t('form.mailSubject')} — ${payload.type}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
        window.location.href = href;
        setStatus(t('form.okMail'), 'success');
      }
    } catch (err) {
      console.warn('[form]', err);
      setStatus(t('form.fail'), 'error');
    } finally {
      button.disabled = false;
    }
  });
}

/* ------------------------------------------------------------------ */
/* Boot                                                                 */
/* ------------------------------------------------------------------ */
function boot() {
  window.__lbReady = true;
  applyContacts();
  initI18n();
  initSmoothScroll();
  initNav();
  initMarquees();
  animateHero();
  initHero3DLazy();
  initReveals();
  initStatement();
  initSteps();
  initSpotlight();
  initMagnetic();
  initFaq();
  initForm();
  initConfigurator();

  onLangChange(() => {
    animateHero();
    initStatement();
    ScrollTrigger.refresh();
  });

  // Les polices modifient la mise en page → recalcul des déclencheurs
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

boot();
