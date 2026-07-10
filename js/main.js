(() => {
  // Footer year
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when clicking a link (mobile)
    navLinks.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      navLinks.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  }

  // Projects data (edit this list)
  const projects = [
    {
      title: "CALYXR Holdings LLC",
      desc: "A four-company Oregon ecosystem — parent brand CALYXR Holdings plus AxisForge Software, Northvale Properties, and Dexon Services — united by one mission: help local businesses thrive and adapt.",
      tags: ["business", "html", "css"],
      status: "live",
      statusLabel: "Live",
      live: null,
      repo: null,
    },
    {
      title: "CALYXR Virtual HQ",
      desc: "A pixel-art inspired command center for managing CALYXR's departments, projects, and AI agents. v1.0 shipped a Pixel Office tab — an autonomous agent simulation rendered on canvas.",
      tags: ["javascript", "dashboard"],
      status: "live",
      statusLabel: "v1.0 Shipped",
      live: null,
      repo: "https://github.com/codeXdeni/CALYXR-Virtual-HQ",
    },
    {
      title: "ARIES AI Ecosystem",
      desc: "A local-first AI platform powered by Ollama, Open WebUI, Discord, and self-hosted language models — the automation layer behind CALYXR's AI agents.",
      tags: ["ai", "javascript"],
      status: "progress",
      statusLabel: "In Progress",
      live: null,
      repo: null,
    },
    {
      title: "Budgeting App",
      desc: "A financial planning tool designed to help working families gain greater control over their finances. Planned MVP launch in 2026.",
      tags: ["javascript", "planned"],
      status: "planned",
      statusLabel: "Planned",
      live: null,
      repo: null,
    },
  ];

  // Render project cards on projects page (and optionally featured)
  const grid = document.querySelector("[data-project-grid]");
  const isFeaturedGrid = grid?.id === "featured-projects";
  const emptyMsg = document.querySelector("[data-project-empty]");
  const searchInput = document.querySelector("[data-project-search]");
  const filterSelect = document.querySelector("[data-project-filter]");

  function createCard(p) {
    const article = document.createElement("article");
    article.className = "project-card card";
    article.dataset.tags = p.tags.join(" ");

    const statusHtml = p.statusLabel
      ? `<span class="tag status-${p.status}">${p.statusLabel}</span>`
      : "";
    const tagsHtml = p.tags.map(t => `<span class="tag">${t}</span>`).join("");

    const actions = [];
    if (p.live) actions.push(`<a class="btn small" href="${p.live}" target="_blank" rel="noopener">Live</a>`);
    if (p.repo) actions.push(`<a class="btn small" href="${p.repo}" target="_blank" rel="noopener">Repo</a>`);
    const actionsHtml = actions.length
      ? actions.join("")
      : `<span class="muted">Repo/demo coming soon</span>`;

    article.innerHTML = `
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.desc}</p>
      <div class="project-tags">${statusHtml}${tagsHtml}</div>
      <div class="project-actions">${actionsHtml}</div>
    `;
    return article;
  }

  function render(list) {
    if (!grid) return;
    grid.innerHTML = "";
    list.forEach(p => grid.appendChild(createCard(p)));
    if (emptyMsg) emptyMsg.hidden = list.length !== 0;
  }

  function applyFilters() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    const tag = filterSelect?.value || "all";

    const filtered = projects.filter(p => {
      const haystack = `${p.title} ${p.desc} ${p.tags.join(" ")}`.toLowerCase();
      const matchesText = q === "" || haystack.includes(q);
      const matchesTag = tag === "all" || p.tags.includes(tag);
      return matchesText && matchesTag;
    });

    render(filtered);
  }

  // Only run rendering if the grid exists on this page
  if (grid) {
    if (isFeaturedGrid) {
      render(projects.slice(0, 3));
    } else {
      render(projects);
      searchInput?.addEventListener("input", applyFilters);
      filterSelect?.addEventListener("change", applyFilters);
    }
  }

  // Contact form demo validation
  const form = document.querySelector("#contact-form");
  if (form) {
    const status = document.querySelector("#form-status");

    const setError = (name, msg) => {
      const el = document.querySelector(`[data-error-for="${name}"]`);
      if (el) el.textContent = msg || "";
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();

      let ok = true;

      setError("name", "");
      setError("email", "");
      setError("message", "");

      if (name.length < 2) { setError("name", "Please enter your name."); ok = false; }
      if (!/^\S+@\S+\.\S+$/.test(email)) { setError("email", "Please enter a valid email."); ok = false; }
      if (message.length < 10) { setError("message", "Message must be at least 10 characters."); ok = false; }

      if (!ok) {
        if (status) status.textContent = "Fix the highlighted fields and try again.";
        return;
      }

      form.reset();
      if (status) status.textContent = "Message ready! (Demo) Connect a form service to actually send.";
    });
  }
})();