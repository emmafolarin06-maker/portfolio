(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let activeFilter = "All";
  let lastFocusedEl = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return map[ch];
    });

  const formatInlineCode = (text) =>
    escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");

  const showToast = (message) => {
    const toast = qs("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  /* ------------------------------------------------------------------------
     Hydrate Metadata, Header, Hero, About, Experience, Skills, Writing
     ------------------------------------------------------------------------ */

  function hydrateChromeAndHero() {
    const { meta, person } = data;
    document.title = meta.title;
    const descMeta = qs('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", meta.description);

    qs("#brand-monogram").textContent = person.monogram;
    qs("#brand-name").textContent = person.name;
    qs("#hero-eyebrow").textContent = person.heroEyebrow;
    qs("#hero-headline").textContent = person.heroHeadline;
    qs("#hero-summary").textContent = person.heroSummary;
    qs("#hero-location").textContent = person.location;
    qs("#portrait-name").textContent = person.name;
    qs("#portrait-role").textContent = person.role;

    const portrait = qs("#hero-portrait");
    portrait.src = person.portrait;
    portrait.alt = person.portraitAlt;

    const primaryLabel = person.email || person.primaryContactLabel || person.github;
    const primaryHref = person.email
      ? `mailto:${person.email}`
      : person.primaryContactHref || person.x || person.github;

    qs("#mobile-nav-email").textContent = primaryLabel;
    qs("#mobile-nav-location").textContent = person.location;

    const emailLink = qs("#contact-email-link");
    emailLink.href = primaryHref;
    emailLink.textContent = primaryLabel;
    if (!person.email) {
      emailLink.setAttribute("target", "_blank");
      emailLink.setAttribute("rel", "noopener noreferrer");
    } else {
      emailLink.removeAttribute("target");
      emailLink.removeAttribute("rel");
    }

    qs("#contact-availability").textContent = `${person.availability}. Reach out directly on X, Reddit, or GitHub — or use the form below.`;

    qs("#footer-copy").textContent = `© ${new Date().getFullYear()} ${person.name}. Quietly compounding — code by code.`;

    // Hero stats
    const statsEl = qs("#hero-stats");
    statsEl.innerHTML = person.stats
      .map(
        (stat) => `
        <div class="stat-item">
          <div class="stat-value">${escapeHtml(stat.value)}</div>
          <div class="stat-label">${escapeHtml(stat.label)}</div>
        </div>
      `
      )
      .join("");

    // Social links
    const socials = [
      { label: "GitHub", href: person.github },
      { label: "X / Twitter", href: person.x },
      { label: "Reddit", href: person.reddit },
      { label: "LinkedIn", href: person.linkedin },
    ].filter((item) => Boolean(item.href));

    qs("#social-links").innerHTML = socials
      .map(
        (s) => `
        <a class="social-link" href="${escapeHtml(s.href)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(s.label)}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      `
      )
      .join("");
  }

  function updateLocalClock() {
    const clockEl = qs("#hero-clock");
    if (!clockEl) return;
    try {
      const tz = data.person.timezone || "UTC";
      const timeStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      const tzShort = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        timeZoneName: "short",
      })
        .formatToParts(new Date())
        .find((part) => part.type === "timeZoneName")?.value;
      clockEl.textContent = `${timeStr} ${tzShort || "local"}`;
    } catch {
      clockEl.textContent = "Available globally";
    }
  }

  function renderProjectFilters() {
    const categories = [
      "All",
      ...Array.from(new Set(data.projects.map((p) => p.category))),
    ];
    const bar = qs("#project-filters");
    bar.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeFilter ? "active" : ""}"
          data-filter="${escapeHtml(cat)}"
          aria-pressed="${cat === activeFilter}"
        >${escapeHtml(cat)}</button>
      `
      )
      .join("");

    bar.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-filter]");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      qsa("[data-filter]", bar).forEach((el) => {
        const isActive = el.dataset.filter === activeFilter;
        el.classList.toggle("active", isActive);
        el.setAttribute("aria-pressed", String(isActive));
      });
      renderProjects();
    });
  }

  function renderProjects() {
    const grid = qs("#projects-grid");
    const visibleProjects =
      activeFilter === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === activeFilter);

    grid.innerHTML = visibleProjects
      .map(
        (project) => `
        <button
          type="button"
          class="project-card"
          id="project-card-${escapeHtml(project.id)}"
          data-project-id="${escapeHtml(project.id)}"
          aria-label="Open case study for ${escapeHtml(project.title)}"
        >
          <div class="project-media">
            <img
              src="${escapeHtml(project.image)}"
              alt="${escapeHtml(project.imageAlt)}"
              loading="eager"
            />
          </div>
          <div class="project-body">
            <div class="project-topline">
              <span><span class="project-index">${escapeHtml(project.index)}</span> · ${escapeHtml(project.category)}</span>
              <span>${escapeHtml(project.year)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <div class="project-footer">
              <div class="tag-row">
                ${project.tags
                  .slice(0, 3)
                  .map((tag) => `<span class="tag-text">${escapeHtml(tag)}</span>`)
                  .join("")}
              </div>
              <span class="project-cta-label">
                <span>Case study</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            </div>
          </div>
        </button>
      `
      )
      .join("");
  }

  function renderAbout() {
    qs("#about-lead").textContent = data.about.lead;
    qs("#about-paragraphs").innerHTML = data.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    qs("#principles-list").innerHTML = data.about.principles
      .map(
        (item) => `
        <li class="principle-item">
          <span class="principle-index">${escapeHtml(item.index)}</span>
          <div>
            <h3 class="principle-title">${escapeHtml(item.title)}</h3>
            <p class="principle-body">${escapeHtml(item.body)}</p>
          </div>
        </li>
      `
      )
      .join("");
  }

  function renderExperience() {
    const timeline = qs("#experience-timeline");
    timeline.innerHTML = data.experience
      .map(
        (item) => `
        <article class="timeline-row reveal">
          <div class="timeline-period">${escapeHtml(item.period)}</div>
          <div>
            <div class="timeline-head">
              <h3 class="timeline-role">
                ${escapeHtml(item.role)} <span style="color: var(--text-muted); font-weight: 400;">—</span>
                <span class="timeline-company">${escapeHtml(item.company)}</span>
              </h3>
              <span class="timeline-location">${escapeHtml(item.location)}</span>
            </div>
            <p class="timeline-summary">${escapeHtml(item.summary)}</p>
            <div class="timeline-tags">
              ${item.tags
                .map((tag) => `<span class="tag-text">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderSkills() {
    const grid = qs("#skills-grid");
    grid.innerHTML = data.skills
      .map(
        (group) => `
        <div class="skill-group">
          <h3 class="skill-group-title">${escapeHtml(group.group)}</h3>
          <div class="skill-items">
            ${group.items
              .map((skill) => `<span class="skill-chip">${escapeHtml(skill)}</span>`)
              .join("")}
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderArticles() {
    const list = qs("#articles-list");
    list.innerHTML = data.articles
      .map(
        (article) => `
        <button
          type="button"
          class="article-row reveal"
          id="article-row-${escapeHtml(article.id)}"
          data-article-id="${escapeHtml(article.id)}"
        >
          <span class="article-date">${escapeHtml(article.date)}</span>
          <div>
            <h3 class="article-title">${escapeHtml(article.title)}</h3>
            <p class="article-excerpt">${escapeHtml(article.excerpt)}</p>
          </div>
          <span class="article-meta">
            <span>${escapeHtml(article.readTime)}</span>
            <svg class="article-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </span>
        </button>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Accessible Modal (Project Case Study & Article Reader)
     ------------------------------------------------------------------------ */

  const modal = qs("#detail-modal");
  const modalDialog = qs("#modal-dialog");
  const modalBody = qs("#modal-body");
  const modalTopLabel = qs("#modal-topbar-label");
  const modalCloseBtn = qs("#modal-close-btn");

  function openModal(label, htmlContent) {
    lastFocusedEl = document.activeElement;
    modalTopLabel.textContent = label;
    modalBody.innerHTML = htmlContent;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalDialog.scrollTop = 0;
    requestAnimationFrame(() => modalCloseBtn.focus());
  }

  function closeModal() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openProjectModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    const html = `
      <img class="modal-hero-img" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" />
      <div class="modal-content">
        <p class="mono-label" style="color: var(--accent); margin-bottom: 0.6rem;">
          ${escapeHtml(project.category)} · ${escapeHtml(project.year)} · ${escapeHtml(project.role)} · ${escapeHtml(project.duration)}
        </p>
        <h3 class="modal-title" id="modal-heading">${escapeHtml(project.title)}</h3>
        <p class="modal-subtitle">${escapeHtml(project.subtitle)}</p>

        <div class="modal-meta-grid">
          ${project.metrics
            .map(
              (m) => `
              <div>
                <div class="modal-metric-val">${escapeHtml(m.value)}</div>
                <div class="modal-metric-label">${escapeHtml(m.label)}</div>
              </div>
            `
            )
            .join("")}
        </div>

        <div class="modal-section">
          <h4>The Challenge</h4>
          <p>${formatInlineCode(project.caseStudy.problem)}</p>
        </div>

        <div class="modal-section">
          <h4>Architecture &amp; Approach</h4>
          <p>${formatInlineCode(project.caseStudy.architecture)}</p>
        </div>

        ${
          project.previewImage
            ? `
        <figure class="modal-preview-figure">
          <img src="${escapeHtml(project.previewImage)}" alt="Live screenshot of ${escapeHtml(project.title)}" />
          <figcaption>${escapeHtml(project.previewCaption || `Live preview of ${project.title}`)}</figcaption>
        </figure>
        `
            : ""
        }

        <div class="modal-section">
          <h4>Key Technical Highlights</h4>
          <ul class="modal-highlights">
            ${project.caseStudy.highlights
              .map((h) => `<li>${formatInlineCode(h)}</li>`)
              .join("")}
          </ul>
        </div>

        <div class="modal-section">
          <h4>Outcome</h4>
          <p>${formatInlineCode(project.caseStudy.outcome)}</p>
        </div>

        <div class="modal-section">
          <h4>Stack</h4>
          <div class="skill-items" style="margin-top: 0.4rem;">
            ${project.tags
              .map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`)
              .join("")}
          </div>
        </div>

        <div class="modal-actions">
          ${
            project.links.live
              ? `
          <a href="${escapeHtml(project.links.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <span>Open live app</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>`
              : ""
          }
          ${
            project.links.repo
              ? `
          <a href="${escapeHtml(project.links.repo)}" target="_blank" rel="noopener noreferrer" class="btn ${project.links.live ? "btn-secondary" : "btn-primary"}">
            <span>View on GitHub</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>`
              : ""
          }
        </div>
      </div>
    `;

    openModal(`Case Study — ${project.index}`, html);
  }

  function openArticleModal(articleId) {
    const article = data.articles.find((a) => a.id === articleId);
    if (!article) return;

    const html = `
      <div class="modal-content">
        <p class="mono-label" style="color: var(--accent); margin-bottom: 0.7rem;">
          ${escapeHtml(article.category)} · ${escapeHtml(article.date)} · ${escapeHtml(article.readTime)}
        </p>
        <h3 class="modal-title" id="modal-heading">${escapeHtml(article.title)}</h3>
        <p class="modal-subtitle">${escapeHtml(article.excerpt)}</p>

        <div class="modal-article-body">
          ${article.body.map((p) => `<p>${formatInlineCode(p)}</p>`).join("")}
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" id="modal-copy-article-link">
            <span>Copy article link</span>
          </button>
          <a href="#contact" class="btn btn-ghost" id="modal-discuss-link">
            <span>Discuss this topic →</span>
          </a>
        </div>
      </div>
    `;

    openModal("Field Note", html);

    const copyBtn = qs("#modal-copy-article-link");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const url = `${window.location.href.split("#")[0]}#writing`;
        try {
          await navigator.clipboard.writeText(url);
          showToast("Article link copied to clipboard");
        } catch {
          showToast("Link ready in browser address bar");
        }
      });
    }

    const discussLink = qs("#modal-discuss-link");
    if (discussLink) {
      discussLink.addEventListener("click", () => closeModal());
    }
  }

  function setupModalEvents() {
    qs("#projects-grid").addEventListener("click", (event) => {
      const card = event.target.closest("[data-project-id]");
      if (card) openProjectModal(card.dataset.projectId);
    });

    qs("#articles-list").addEventListener("click", (event) => {
      const row = event.target.closest("[data-article-id]");
      if (row) openArticleModal(row.dataset.articleId);
    });

    modalCloseBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Header Scroll State, Active Section Tracking, Mobile Nav
     ------------------------------------------------------------------------ */

  function setupNavigation() {
    const header = qs("#site-header");
    const menuToggle = qs("#menu-toggle");
    const mobileNav = qs("#mobile-nav");
    const navLinks = qsa(".nav-link");

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const setMenuOpen = (open) => {
      mobileNav.classList.toggle("open", open);
      mobileNav.setAttribute("aria-hidden", String(!open));
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
      document.body.classList.toggle("modal-open", open);
    };

    menuToggle.addEventListener("click", () => {
      setMenuOpen(!mobileNav.classList.contains("open"));
    });

    qsa("[data-mobile-link]", mobileNav).forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileNav.classList.contains("open")) {
        setMenuOpen(false);
      }
    });

    // Scroll spy
    const sections = ["projects", "about", "experience", "skills", "writing", "contact"]
      .map((id) => qs(`#${id}`))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${id}`
              );
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Contact Actions (Copy Email + Client-Side Validation & Feedback)
     ------------------------------------------------------------------------ */

  function setupContact() {
    const copyBtn = qs("#copy-email-btn");
    const copyTarget = data.person.email || data.person.primaryContactCopyValue || data.person.x || data.person.github;
    const contactLabel = data.person.email || data.person.primaryContactLabel || "x.com/emmafolarin_";

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(copyTarget);
        const label = qs("span", copyBtn);
        if (label) {
          label.textContent = "Copied";
          setTimeout(() => (label.textContent = "Copy"), 1800);
        }
        showToast(`Copied ${copyTarget}`);
      } catch {
        showToast(`${contactLabel}`);
      }
    });

    const form = qs("#contact-form");
    const statusBox = qs("#form-status");

    const fields = {
      name: {
        input: qs("#contact-name"),
        error: qs("#error-name"),
        validate: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
      },
      email: {
        input: qs("#contact-email"),
        error: qs("#error-email"),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
            ? ""
            : "Please enter a valid email address.",
      },
      subject: {
        input: qs("#contact-subject"),
        error: qs("#error-subject"),
        validate: (v) => (v.trim().length >= 3 ? "" : "Please add a short subject."),
      },
      message: {
        input: qs("#contact-message"),
        error: qs("#error-message"),
        validate: (v) =>
          v.trim().length >= 12 ? "" : "Please write at least a brief sentence (12+ characters).",
      },
    };

    Object.values(fields).forEach(({ input, error, validate }) => {
      input.addEventListener("input", () => {
        if (error.textContent) error.textContent = validate(input.value);
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      statusBox.hidden = true;

      let firstInvalid = null;
      let isValid = true;

      Object.values(fields).forEach(({ input, error, validate }) => {
        const msg = validate(input.value);
        error.textContent = msg;
        if (msg) {
          isValid = false;
          if (!firstInvalid) firstInvalid = input;
        }
      });

      if (!isValid) {
        firstInvalid?.focus();
        return;
      }

      const senderName = fields.name.input.value.trim();
      form.reset();
      statusBox.hidden = false;
      const dest = data.person.email ? ` at ${data.person.email}` : "";
      statusBox.textContent = `Thanks, ${senderName} — your message has been captured in this preview. Connect a form backend (e.g., Formspree or Resend) to receive live submissions${dest}, or message me on ${contactLabel}.`;
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */

  function setupScrollReveals() {
    const items = qsa(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  hydrateChromeAndHero();
  updateLocalClock();
  setInterval(updateLocalClock, 30000);
  renderProjectFilters();
  renderProjects();
  data.projects.forEach((p) => {
    if (p.previewImage) {
      const img = new Image();
      img.src = p.previewImage;
    }
  });
  renderAbout();
  renderExperience();
  renderSkills();
  renderArticles();
  setupModalEvents();
  setupNavigation();
  setupContact();
  setupScrollReveals();
})();
