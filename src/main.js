import './styles/main.css';
import {
  ABOUT_PARAGRAPHS,
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  GITHUB_REPOS,
  MORE_WORK,
  SKILL_GROUPS,
} from './data/portfolioData.js';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderDetailBlocks(details) {
  const sections = [
    ['Backend Features', details.backend],
    ['Frontend Features', details.frontend],
    ['Database', details.database],
    ['Security', details.security],
    ['Testing & CI', details.testing],
    ['Deployment', details.deployment],
    ['What I Learned', details.learned],
  ];

  return `
    ${details.architectureSvg ? `
      <div class="details-arch">
        <div class="details-arch-label">Architecture</div>
        ${details.architectureSvg}
      </div>` : ''}
    <div class="details-grid">
      ${sections
        .map(
          ([title, text]) => `
        <div class="detail-block">
          <h4>${escapeHtml(title)}</h4>
          <p>${escapeHtml(text)}</p>
        </div>`
        )
        .join('')}
    </div>
  `;
}

function renderFeaturedProjects() {
  const container = document.getElementById('featured-projects');
  if (!container) return;

  container.innerHTML = FEATURED_PROJECTS.map((project) => {
    const firstShot = project.screenshots[0];
    const hasThumbs = project.screenshots.length > 1;
    const panelId = `details-${project.id}`;

    return `
      <article class="glass-card project-card" id="project-${project.id}">
        <div class="project-media">
          <button
            type="button"
            class="shot-frame js-open-lightbox"
            data-src="${escapeHtml(firstShot.src)}"
            data-alt="${escapeHtml(firstShot.alt)}"
            data-caption="${escapeHtml(firstShot.caption)}"
            aria-label="Inspect larger screenshot: ${escapeHtml(firstShot.caption)}"
          >
            <img
              src="${escapeHtml(firstShot.src)}"
              onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb='';}"
              data-fb="${escapeHtml(firstShot.fallback || '')}"
              alt="${escapeHtml(firstShot.alt)}"
              width="1120"
              height="672"
              loading="lazy"
              decoding="async"
              class="js-main-shot"
              data-project="${escapeHtml(project.id)}"
            />
          </button>
          ${
            hasThumbs
              ? `<div class="shot-thumbs" role="group" aria-label="${escapeHtml(project.title)} screenshots">
                  ${project.screenshots
                    .map(
                      (shot, idx) => `
                    <button
                      type="button"
                      class="shot-thumb js-switch-shot"
                      data-project="${escapeHtml(project.id)}"
                      data-src="${escapeHtml(shot.src)}"
                      data-alt="${escapeHtml(shot.alt)}"
                      data-caption="${escapeHtml(shot.caption)}"
                      aria-pressed="${idx === 0 ? 'true' : 'false'}"
                      aria-label="Show ${escapeHtml(shot.caption)}"
                    >
                      <img src="${escapeHtml(shot.thumb || shot.src)}" alt="" width="320" height="200" loading="lazy" decoding="async" />
                    </button>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>

        <div class="project-content">
          <div class="project-eyebrow">${escapeHtml(project.eyebrow)}</div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-kv"><strong>Problem solved:</strong> ${escapeHtml(project.problemSolved)}</p>
          <p class="project-kv"><strong>My role:</strong> ${escapeHtml(project.myRole)}</p>
          ${project.liveNote ? `<p class="project-note">${escapeHtml(project.liveNote)}</p>` : ''}
          <div class="chip-list" aria-label="Tech stack">
            ${project.stack.map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`).join('')}
          </div>
          <div class="project-actions">
            <button
              type="button"
              class="btn btn-primary btn-sm js-toggle-details"
              aria-expanded="false"
              aria-controls="${panelId}"
            >
              Architecture &amp; Details
            </button>
            <a
              class="btn btn-secondary btn-sm"
              href="${escapeHtml(project.githubUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            ${
              project.liveUrl
                ? `<a
                    class="btn btn-secondary btn-sm"
                    href="${escapeHtml(project.liveUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ${escapeHtml(project.liveLabel || 'Live Demo')}
                  </a>`
                : ''
            }
            ${
              project.swaggerUrl
                ? `<a
                    class="btn btn-secondary btn-sm"
                    href="${escapeHtml(project.swaggerUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Swagger Docs
                  </a>`
                : ''
            }
          </div>
        </div>

        <div id="${panelId}" class="project-details" hidden>
          ${renderDetailBlocks(project.details)}
        </div>
      </article>
    `;
  }).join('');
}

function renderMoreWork() {
  const container = document.getElementById('more-work-grid');
  if (!container) return;

  container.innerHTML = MORE_WORK.map((item) => {
    const hasDetails = Boolean(item.details);
    const panelId = `details-${item.id}`;
    const shot = item.screenshots?.[0];

    return `
      <article class="glass-card more-card">
        ${
          shot
            ? `<button
                type="button"
                class="more-card-thumb js-open-lightbox"
                data-src="${escapeHtml(shot.src)}"
                data-alt="${escapeHtml(shot.alt)}"
                data-caption="${escapeHtml(shot.caption)}"
                aria-label="Inspect larger screenshot: ${escapeHtml(shot.caption)}"
              >
                <img
                  src="${escapeHtml(shot.src)}"
                  onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb='';}"
                  data-fb="${escapeHtml(shot.fallback || '')}"
                  alt="${escapeHtml(shot.alt)}"
                  width="720"
                  height="405"
                  loading="lazy"
                  decoding="async"
                />
              </button>`
            : ''
        }
        <div class="more-card-body">
          <div class="project-eyebrow">${escapeHtml(item.tag)}</div>
          <h3 class="project-title" style="font-size:1.18rem;">${escapeHtml(item.title)}</h3>
          <p class="project-kv"><strong>Problem solved:</strong> ${escapeHtml(item.problemSolved)}</p>
          <p class="project-kv"><strong>My role:</strong> ${escapeHtml(item.myRole)}</p>
          ${item.liveNote ? `<p class="project-note">${escapeHtml(item.liveNote)}</p>` : ''}
          <div class="chip-list">
            ${item.stack.map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`).join('')}
          </div>
          <div class="project-actions">
            ${
              hasDetails
                ? `<button
                    type="button"
                    class="btn btn-primary btn-sm js-toggle-details"
                    aria-expanded="false"
                    aria-controls="${panelId}"
                  >
                    Architecture &amp; Details
                  </button>`
                : ''
            }
            <a
              class="btn btn-secondary btn-sm"
              href="${escapeHtml(item.githubUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              View source code
            </a>
          </div>
        </div>
        ${
          hasDetails
            ? `<div id="${panelId}" class="project-details" hidden>
                ${renderDetailBlocks(item.details)}
              </div>`
            : ''
        }
      </article>
    `;
  }).join('');
}

function renderGithubRepos() {
  const container = document.getElementById('github-repo-grid');
  if (!container) return;

  container.innerHTML = GITHUB_REPOS.map(
    (repo) => `
    <article class="glass-card repo-card">
      <h3 class="repo-name">${escapeHtml(repo.name)}</h3>
      <p class="repo-desc">${escapeHtml(repo.description)}</p>
      <div class="repo-foot">
        <div class="chip-list">
          ${repo.languages.map((lang) => `<span class="chip">${escapeHtml(lang)}</span>`).join('')}
        </div>
        <a
          class="icon-link"
          href="${escapeHtml(repo.url)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          View source code →
        </a>
      </div>
    </article>`
  ).join('');
}

function renderAboutAndSkills() {
  const aboutEl = document.getElementById('about-content');
  if (aboutEl) {
    aboutEl.innerHTML = ABOUT_PARAGRAPHS.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
  }

  const skillsEl = document.getElementById('skills-grid');
  if (skillsEl) {
    skillsEl.innerHTML = SKILL_GROUPS.map(
      (group) => `
      <div class="glass-card skill-group">
        <div class="skill-group-head">
          <h3>${escapeHtml(group.category)}</h3>
          <span class="skill-badge">${escapeHtml(group.badge)}</span>
        </div>
        <div class="chip-list">
          ${group.items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join('')}
        </div>
      </div>`
    ).join('');
  }
}

function renderExperience() {
  const el = document.getElementById('experience-timeline');
  if (!el) return;

  el.innerHTML = EXPERIENCE.map(
    (item) => `
    <article class="glass-card timeline-item">
      <div class="timeline-period">${escapeHtml(item.period)}</div>
      <div>
        <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
        <div class="timeline-org">${escapeHtml(item.org)}</div>
        <ul class="timeline-bullets">
          ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
      </div>
    </article>`
  ).join('');
}

function renderEducationAndCredentials() {
  const eduEl = document.getElementById('education-list');
  if (eduEl) {
    eduEl.innerHTML = EDUCATION.map(
      (edu) => `
      <article class="glass-card edu-card">
        <div class="edu-year">${escapeHtml(edu.year)}</div>
        <h3 class="edu-deg">${escapeHtml(edu.degree)}</h3>
        <div class="edu-inst">${escapeHtml(edu.institution)}</div>
        <div class="edu-score">${escapeHtml(edu.detail)}</div>
      </article>`
    ).join('');
  }

  const credEl = document.getElementById('credentials-list');
  if (credEl) {
    credEl.innerHTML = CREDENTIALS.map(
      (cred) => `
      <div class="glass-card cred-item">
        ${
          cred.url
            ? `<a class="cred-title icon-link" href="${escapeHtml(cred.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(cred.title)} ↗</a>`
            : `<span class="cred-title">${escapeHtml(cred.title)}</span>`
        }
        <span class="cred-kind" data-kind="${escapeHtml(cred.kind)}">${escapeHtml(cred.kind)}</span>
      </div>`
    ).join('');
  }
}

function wireInteractions() {
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('.js-toggle-details');
    if (toggleBtn) {
      const panelId = toggleBtn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!isOpen));
      panel.hidden = isOpen;
      toggleBtn.textContent = isOpen ? 'Architecture & Details' : 'Hide Details';
      return;
    }

    const thumbBtn = e.target.closest('.js-switch-shot');
    if (thumbBtn) {
      const projectId = thumbBtn.dataset.project;
      const card = document.getElementById(`project-${projectId}`);
      if (!card) return;
      const mainImg = card.querySelector('.js-main-shot');
      const mainBtn = card.querySelector('.shot-frame');
      if (mainImg && mainBtn) {
        mainImg.src = thumbBtn.dataset.src;
        mainImg.alt = thumbBtn.dataset.alt;
        mainBtn.dataset.src = thumbBtn.dataset.src;
        mainBtn.dataset.alt = thumbBtn.dataset.alt;
        mainBtn.dataset.caption = thumbBtn.dataset.caption;
      }
      card.querySelectorAll('.js-switch-shot').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn === thumbBtn));
      });
      return;
    }

    const lightboxTrigger = e.target.closest('.js-open-lightbox');
    if (lightboxTrigger) {
      openLightbox(lightboxTrigger);
    }
  });

  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (navToggle && mobileMenu) {
    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    };
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  const navLinks = document.querySelectorAll('.nav-links a[data-section]');
  const sections = document.querySelectorAll('main section[id]');
  if (navLinks.length && sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            navLinks.forEach((a) => {
              const active = a.dataset.section === entry.target.id;
              if (active) a.setAttribute('aria-current', 'true');
              else a.removeAttribute('aria-current');
            });
          }
        }
      },
      { rootMargin: '-40% 0px -52% 0px' }
    );
    sections.forEach((s) => io.observe(s));
  }
}

let lastTrigger = null;
function openLightbox(trigger) {
  const modal = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  if (!modal || !img || !cap || !closeBtn) return;

  lastTrigger = trigger;
  img.src = trigger.dataset.src || '';
  img.alt = trigger.dataset.alt || '';
  cap.textContent = trigger.dataset.caption || '';
  modal.hidden = false;
  closeBtn.focus();
}

function wireLightbox() {
  const modal = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  if (!modal || !closeBtn) return;

  const close = () => {
    modal.hidden = true;
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
}

function initHero() {
  const stage = document.getElementById('hero-3d-stage');
  if (!stage) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    stage.dataset.mode = 'static';
    return;
  }

  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    import('./hero3d.js')
      .then(({ mountHero3D }) => mountHero3D(stage))
      .catch(() => {
        stage.dataset.mode = 'static';
      });
  };

  const events = ['pointerdown', 'pointermove', 'touchstart', 'scroll', 'keydown'];
  const onInteract = () => {
    events.forEach((ev) => window.removeEventListener(ev, onInteract));
    load();
  };
  events.forEach((ev) => window.addEventListener(ev, onInteract, { passive: true, once: true }));

  window.addEventListener(
    'load',
    () => {
      setTimeout(() => {
        if ('requestIdleCallback' in window) {
          window.requestIdleCallback(load, { timeout: 1500 });
        } else {
          load();
        }
      }, 5500);
    },
    { once: true }
  );
}

renderFeaturedProjects();
renderMoreWork();
renderGithubRepos();
renderAboutAndSkills();
renderExperience();
renderEducationAndCredentials();
wireInteractions();
wireLightbox();
initHero();
