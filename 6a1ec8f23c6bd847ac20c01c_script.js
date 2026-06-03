(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Year
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Header elevate on scroll
  const header = $("[data-elevate]");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-elevated", window.scrollY > 6);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav
  const toggle = $(".nav__toggle");
  const menu = $("#navMenu");
  if (toggle && menu) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    // close on link click
    $$(".nav__link", menu).forEach((a) =>
      a.addEventListener("click", () => setOpen(false))
    );

    // close on outside click
    document.addEventListener("click", (e) => {
      if (window.matchMedia("(max-width: 860px)").matches) {
        if (!menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
      }
    });
  }

  // Tabs
  const tabsRoot = $("[data-tabs]");
  if (tabsRoot) {
    const tabs = $$(".tab", tabsRoot);
    const panes = $$(".pane", tabsRoot);

    const activate = (name) => {
      tabs.forEach((t) => {
        const active = t.dataset.tab === name;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panes.forEach((p) => p.classList.toggle("is-active", p.dataset.pane === name));
    };

    tabs.forEach((t) => t.addEventListener("click", () => activate(t.dataset.tab)));
  }

  // Simple "mode" buttons in hero (visual only)
  const modes = $$(".mode");
  if (modes.length) {
    modes.forEach((btn) =>
      btn.addEventListener("click", () => {
        modes.forEach((b) => b.removeAttribute("aria-current"));
        btn.setAttribute("aria-current", "true");
      })
    );
  }
})();

