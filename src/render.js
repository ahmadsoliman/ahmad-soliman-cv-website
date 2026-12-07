/**
 * Build-time renderer: turns src/content.js into static HTML.
 * Runs in Node (via the Vite plugin in vite.config.js), so the
 * shipped page is plain HTML with zero client-side rendering.
 * You normally don't need to edit this file to change content.
 */

const esc = (s = '') =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ],
  );

// Bullets/descriptions may contain trusted inline HTML from content.js.
const rich = (s = '') => s;

const icon = {
  download:
    '<svg aria-hidden="true" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14"/></svg>',
  mail: '<svg aria-hidden="true" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  arrow:
    '<svg aria-hidden="true" viewBox="0 0 24 24" class="size-3.5 arrow" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  pin: '<svg aria-hidden="true" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  sun: '<svg aria-hidden="true" viewBox="0 0 24 24" class="size-4 icon-sun" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg aria-hidden="true" viewBox="0 0 24 24" class="size-4 icon-moon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
};

const chips = (items, cls = 'chip') =>
  items.map((t) => `<li class="${cls}">${esc(t)}</li>`).join('');

const sectionHead = (n, id, title) => `
  <header class="section-head reveal">
    <span class="section-num" aria-hidden="true">${String(n).padStart(2, '0')}</span>
    <h2 id="${id}-title" class="section-title">${esc(title)}</h2>
  </header>`;

export function renderHead(c) {
  const { site, person } = c;
  const url = site.url ? site.url.replace(/\/$/, '') : '';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: `${person.firstName} ${person.lastName}`,
    jobTitle: person.role,
    email: `mailto:${person.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cairo',
      addressCountry: 'EG',
    },
    sameAs: person.links.map((l) => l.href),
    ...(url && { url }),
  };
  return `
    <title>${esc(site.title)}</title>
    <meta name="description" content="${esc(site.description)}" />
    <meta name="author" content="${esc(person.firstName + ' ' + person.lastName)}" />
    ${url ? `<link rel="canonical" href="${url}/" />` : ''}
    <meta property="og:type" content="profile" />
    <meta property="og:title" content="${esc(site.title)}" />
    <meta property="og:description" content="${esc(site.description)}" />
    ${url ? `<meta property="og:url" content="${url}/" /><meta property="og:image" content="${url}${site.photo}" />` : ''}
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
}

export function renderBody(c) {
  const {
    site,
    person,
    stats,
    profile,
    experience,
    skills,
    projects,
    education,
    certifications,
    languages,
    contact,
  } = c;
  const fullName = `${person.firstName} ${person.lastName}`;
  const nav = [
    ['profile', 'Profile'],
    ['experience', 'Experience'],
    ['skills', 'Skills'],
    ['projects', 'Projects'],
    ['education', 'Education'],
    ['contact', 'Contact'],
  ];

  return `
<a href="#main" class="skip-link">Skip to content</a>
<div class="scroll-progress" aria-hidden="true"></div>

<header class="topbar">
  <div class="shell flex h-16 items-center justify-between gap-4">
    <a href="#top" class="brand">
      <span class="monogram" aria-hidden="true">${esc(person.initials)}</span>
      <span class="leading-tight">
        <span class="block text-sm font-semibold">${esc(fullName)}</span>
        <span class="block text-xs text-muted">${esc(person.role)}</span>
      </span>
    </a>
    <div class="flex items-center gap-2">
      <button type="button" class="btn-icon" id="theme-toggle" aria-label="Toggle dark mode" title="Toggle dark mode">
        ${icon.moon}${icon.sun}
      </button>
      <a class="btn btn-primary hidden sm:inline-flex" href="${site.cvPdf}" download>${icon.download}<span>Download CV</span></a>
    </div>
  </div>
</header>

<div class="shell layout" id="top">
  <nav class="side-index" aria-label="Sections">
    <p class="eyebrow mb-4">Index</p>
    <ol>
      ${nav.map(([id, label], i) => `<li><a href="#${id}" data-spy="${id}"><span class="idx">${String(i + 1).padStart(2, '0')}</span>${label}</a></li>`).join('')}
    </ol>
  </nav>

  <main id="main" tabindex="-1">
    <!-- HERO -->
    <section class="hero" aria-labelledby="hero-name">
      <div class="hero-text">
        <p class="eyebrow hero-in" style="--d:0"><span class="dot" aria-hidden="true"></span>Résumé</p>
        <h1 id="hero-name" class="hero-name hero-in" style="--d:1">${esc(person.firstName)} <span class="block text-accent">${esc(person.lastName)}</span></h1>
        <p class="hero-role hero-in" style="--d:2">${esc(person.role)}</p>
        <p class="hero-focus hero-in" style="--d:2">${esc(person.focus)}</p>
        <p class="hero-tagline hero-in" style="--d:3">${esc(person.tagline)}</p>

        <div class="hero-in" style="--d:4">
          <p class="eyebrow mb-2">Stack</p>
          <ul class="stack-line" aria-label="Main stack">${person.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>

        <div class="hero-actions hero-in" style="--d:5">
          <a class="btn btn-primary" href="${site.cvPdf}" download>${icon.download}<span>Download CV</span><span class="btn-meta">PDF</span></a>
          <a class="btn btn-ghost" href="mailto:${esc(person.email)}">${icon.mail}<span>${esc(person.email)}</span></a>
        </div>
      </div>

      <figure class="hero-photo hero-in" style="--d:2">
        <img src="${site.photo}" alt="Portrait of ${esc(fullName)}" width="560" height="700" fetchpriority="high" decoding="async" />
      </figure>
    </section>

    <!-- DETAILS -->
    <section class="details reveal" aria-label="Details">
      <dl>
        <div><dt>Based in</dt><dd><span class="inline-flex items-center gap-1.5">${icon.pin}${esc(person.location)}</span></dd></div>
        <div><dt>Works</dt><dd>${esc(person.availability)}</dd></div>
        ${person.links.map((l) => `<div><dt>${esc(l.label)}</dt><dd><a class="link" href="${l.href}" rel="noopener me">${esc(l.text)}${icon.arrow}</a></dd></div>`).join('')}
      </dl>
    </section>

    <!-- AT A GLANCE -->
    <section aria-labelledby="glance-title" class="mt-16">
      <h2 id="glance-title" class="eyebrow mb-4 reveal">At a glance</h2>
      <ul class="stats">
        ${stats.map((s) => `<li class="stat reveal"><span class="stat-value">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></li>`).join('')}
      </ul>
    </section>

    <!-- PROFILE -->
    <section id="profile" class="section" aria-labelledby="profile-title">
      ${sectionHead(1, 'profile', 'Profile')}
      <div class="prose-block reveal">${profile.map((p, i) => `<p${i === 0 ? ' class="lead"' : ''}>${esc(p)}</p>`).join('')}</div>
    </section>

    <!-- EXPERIENCE -->
    <section id="experience" class="section" aria-labelledby="experience-title">
      ${sectionHead(2, 'experience', 'Experience')}
      <ol class="timeline">
        ${experience
          .map(
            (j) => `
        <li class="job reveal">
          <div class="job-meta">
            <p class="job-period">${esc(j.period)}</p>
            <p class="job-location">${esc(j.location)}</p>
          </div>
          <article class="job-body">
            <h3 class="job-role">${esc(j.role)}</h3>
            <p class="job-company">${esc(j.company)}</p>
            ${j.tags?.length ? `<ul class="tags" aria-label="Tags">${chips(j.tags, 'tag')}</ul>` : ''}
            ${j.note ? `<p class="job-note">${esc(j.note)}</p>` : ''}
            <ul class="bullets">${j.bullets.map((b) => `<li>${rich(b)}</li>`).join('')}</ul>
            ${j.stack?.length ? `<ul class="chips" aria-label="Technologies">${chips(j.stack)}</ul>` : ''}
          </article>
        </li>`,
          )
          .join('')}
      </ol>
    </section>

    <!-- SKILLS -->
    <section id="skills" class="section" aria-labelledby="skills-title">
      ${sectionHead(3, 'skills', 'Skills')}
      <div class="skill-grid">
        ${skills.map((g) => `<div class="skill-group reveal"><h3>${esc(g.group)}</h3><ul class="chips">${chips(g.items)}</ul></div>`).join('')}
      </div>
    </section>

    <!-- PROJECTS -->
    <section id="projects" class="section" aria-labelledby="projects-title">
      ${sectionHead(4, 'projects', 'Projects')}
      <ul class="project-grid">
        ${projects
          .map(
            (p) => `
        <li class="project reveal">
          <p class="project-meta"><span>${esc(p.context)}</span><span>${esc(p.period)}</span></p>
          <h3 class="project-name">${
            p.href
              ? `<a class="stretched" href="${p.href}" rel="noopener">${esc(p.name)}${icon.arrow}</a>`
              : esc(p.name)
          }</h3>
          <p class="project-desc">${rich(p.description)}</p>
          <ul class="chips mt-auto" aria-label="Technologies">${chips(p.stack)}</ul>
        </li>`,
          )
          .join('')}
      </ul>
    </section>

    <!-- EDUCATION -->
    <section id="education" class="section" aria-labelledby="education-title">
      ${sectionHead(5, 'education', 'Education')}
      <div class="edu-grid">
        ${education
          .map(
            (e) => `
        <article class="edu reveal">
          <p class="job-period">${esc(e.period)}</p>
          <h3 class="job-role">${esc(e.degree)}</h3>
          <p class="job-company">${esc(e.school)}</p>
          <ul class="bullets">${e.details.map((d) => `<li>${rich(d)}</li>`).join('')}</ul>
        </article>`,
          )
          .join('')}
      </div>
      <div class="mini-grid reveal">
        <!-- <div>
          <h3 class="eyebrow mb-3">Certifications</h3>
          <ul class="mini-list">${certifications.map((x) => `<li><span>${esc(x.name)}</span><span class="text-muted">${esc(x.issuer)} · ${esc(x.year)}</span></li>`).join('')}</ul>
        </div> --> 
        <div>
          <h3 class="eyebrow mb-3">Languages</h3>
          <ul class="mini-list">${languages.map((x) => `<li><span>${esc(x.name)}</span><span class="text-muted">${esc(x.level)}</span></li>`).join('')}</ul>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="section" aria-labelledby="contact-title">
      ${sectionHead(6, 'contact', 'Contact')}
      <div class="contact-card reveal">
        <p class="contact-heading">${esc(contact.heading)}</p>
        <p class="text-muted max-w-prose">${esc(contact.text)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="mailto:${esc(person.email)}">${icon.mail}<span>Email me</span></a>
          <a class="btn btn-ghost" href="${site.cvPdf}" download>${icon.download}<span>Download CV</span></a>
          ${person.links.map((l) => `<a class="btn btn-ghost" href="${l.href}" rel="noopener me">${esc(l.label)}${icon.arrow}</a>`).join('')}
        </div>
      </div>
    </section>
  </main>
</div>

<footer class="shell footer">
  <p>© ${new Date().getFullYear()} ${esc(fullName)}</p>
  <a class="link" href="#top">Back to top</a>
</footer>`;
}
