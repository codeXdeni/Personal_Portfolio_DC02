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
      title: "Local Business Landing Page",
      desc: "A responsive landing page template with CTA and sections.",
      tags: ["html", "css", "responsive"],
      live: "#",
      repo: "#",
    },
    {
      title: "To-Do App (Vanilla JS)",
      desc: "CRUD tasks with localStorage persistence + filters.",
      tags: ["javascript", "dom", "localstorage"],
      live: "#",
      repo: "#",
    },
    {
      title: "API Data Viewer",
      desc: "Fetch + render data with loading and error states.",
      tags: ["javascript", "api", "fetch"],
      live: "#",
      repo: "#",
    },
    {
      title: "Portfolio Template Pack",
      desc: "Reusable layouts for different small business categories.",
      tags: ["html", "css"],
      live: "#",
      repo: "#",
    },
    {
      title: "Form Validation UI",
      desc: "Accessible validation patterns and friendly error messages.",
      tags: ["javascript", "accessibility"],
      live: "#",
      repo: "#",
    },
  ];

  // Render project cards on projects page (and optionally featured)
  const grid = document.querySelector("[data-project-grid]");
  const emptyMsg = document.querySelector("[data-project-empty]");
  const searchInput = document.querySelector("[data-project-search]");
  const filterSelect = document.querySelector("[data-project-filter]");

  function createCard(p) {
    const article = document.createElement("article");
    article.className = "project-card card";
    article.dataset.tags = p.tags.join(" ");

    const tagsHtml = p.tags.map(t => `<span class="tag">${t}</span>`).join("");

    article.innerHTML = `
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.desc}</p>
      <div class="project-tags">${tagsHtml}</div>
      <div class="project-actions">
        <a class="btn small" href="${p.live}" target="_blank" rel="noopener">Live</a>
        <a class="btn small" href="${p.repo}" target="_blank" rel="noopener">Repo</a>
      </div>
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
    render(projects);
    searchInput?.addEventListener("input", applyFilters);
    filterSelect?.addEventListener("change", applyFilters);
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