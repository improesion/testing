/**
 * Shared site header, scroll progress bar, mobile navigation drawer, and footer.
 * Preserves gg_beauty_logo.jpeg without alterations and links official Facebook & WhatsApp channels.
 */
(function () {
  const data = window.GG_BEAUTY_DATA;
  if (!data) return;

  const page = document.body.dataset.page || "home";
  const navItems = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "products", label: "Products", href: "products.html" },
    { id: "about", label: "About Us", href: "about.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    const navHtml = navItems
      .map(
        (item) =>
          `<li><a class="nav-link ${page === item.id ? "is-active" : ""}" href="${item.href}">${item.label}</a></li>`
      )
      .join("");

    const mobileNavHtml = navItems
      .map(
        (item) =>
          `<a class="mobile-drawer__link ${page === item.id ? "is-active" : ""}" href="${item.href}">
            <span>${item.label}</span>
            <span aria-hidden="true">→</span>
          </a>`
      )
      .join("");

    const waGeneral = window.ggBuildWhatsAppUrl(
      "Hello GG Beauty, I would like to enquire about your products."
    );

    headerEl.innerHTML = `
      <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>
      <header class="site-header" id="main-site-header">
        <div class="container header-inner">
          <a class="brand-link" href="index.html" aria-label="GG Beauty Home">
            <img class="brand-logo" src="${data.brand.logoPath}" alt="GG Beauty Logo" />
          </a>

          <nav aria-label="Primary Navigation">
            <ul class="nav-links">${navHtml}</ul>
          </nav>

          <div class="header-actions">
            <a class="icon-btn" href="products.html#search" aria-label="Search products" title="Search products">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="7"></circle>
                <line x1="20" y1="20" x2="16.2" y2="16.2"></line>
              </svg>
            </a>
            <a class="icon-btn header-fb-desktop" href="${data.brand.facebookUrl}" target="_blank" rel="noopener" aria-label="GG Beauty on Facebook" title="Facebook Page">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1z"/>
              </svg>
            </a>
            <a class="btn btn--primary header-cta-desktop" href="${waGeneral}" target="_blank" rel="noopener">
              WhatsApp Enquiry
            </a>
            <button class="icon-btn mobile-menu-btn" id="open-mobile-menu" type="button" aria-label="Open menu" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                <line x1="4" y1="7" x2="20" y2="7"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="17" x2="20" y2="17"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer__panel" role="dialog" aria-label="Mobile navigation">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid var(--border-sand);">
              <img class="brand-logo" src="${data.brand.logoPath}" alt="GG Beauty Logo" style="height:38px;" />
              <button class="icon-btn" id="close-mobile-menu" type="button" aria-label="Close menu">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                </svg>
              </button>
            </div>
            <nav class="mobile-drawer__nav" aria-label="Mobile Navigation">${mobileNavHtml}</nav>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;padding-top:20px;">
            <a class="btn btn--primary btn--full" href="${waGeneral}" target="_blank" rel="noopener">Enquire on WhatsApp</a>
            <a class="btn btn--outline btn--full" href="${data.brand.facebookUrl}" target="_blank" rel="noopener">Follow on Facebook</a>
            <a class="btn btn--gold btn--full" href="tel:+${data.brand.whatsappNumber}">Call ${data.brand.phoneDisplay}</a>
          </div>
        </div>
      </div>
    `;

    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.getElementById("open-mobile-menu");
    const closeBtn = document.getElementById("close-mobile-menu");

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    openBtn.addEventListener("click", () => setDrawer(true));
    closeBtn.addEventListener("click", () => setDrawer(false));
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) setDrawer(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false);
    });

    const headerNode = document.getElementById("main-site-header");
    const progressBar = document.getElementById("scroll-progress");
    function onScroll() {
      const y = window.scrollY || 0;
      if (headerNode) headerNode.classList.toggle("is-scrolled", y > 16);
      if (progressBar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
        progressBar.style.transform = `scaleX(${pct / 100})`;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    const waFooter = window.ggBuildWhatsAppUrl(
      "Hello GG Beauty / Impression Packing Udhyog, I have a product or trade enquiry."
    );

    footerEl.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-logo-box">
                <img src="${data.brand.logoPath}" alt="GG Beauty" />
              </div>
              <p style="font-size:0.875rem;color:rgba(250,248,244,0.84);max-width:30ch;line-height:1.6;">
                Everyday personal care and salon essentials crafted and marketed by <strong>${data.brand.manufacturer}</strong>.
              </p>
            </div>

            <div>
              <div class="footer-col__title">Catalogue</div>
              <ul class="footer-links">
                <li><a href="products.html">All Products</a></li>
                <li><a href="products.html?category=waxing">Wax Gold &amp; Strips</a></li>
                <li><a href="products.html?category=hydration">Skin Hydration</a></li>
                <li><a href="products.html?category=toners">Toners &amp; Mists</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-col__title">Company</div>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About GG Beauty</a></li>
                <li><a href="about.html#impression">Impression Packing Udhyog</a></li>
                <li><a href="contact.html">Contact &amp; Wholesale</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-col__title">Connect</div>
              <ul class="footer-links">
                <li><a href="tel:+${data.brand.whatsappNumber}">${data.brand.phoneDisplay}</a></li>
                <li><a href="mailto:${data.brand.email}">${data.brand.email}</a></li>
                <li><a href="${waFooter}" target="_blank" rel="noopener">WhatsApp Enquiry →</a></li>
                <li><a href="${data.brand.facebookUrl}" target="_blank" rel="noopener">Facebook Page →</a></li>
                <li style="color:rgba(250,248,244,0.72);font-size:0.8125rem;">${data.brand.hours}</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; <span id="footer-year"></span> ${data.brand.name} · ${data.brand.manufacturer}</span>
            <span>${data.brand.address}</span>
          </div>
        </div>
      </footer>
    `;

    const yr = document.getElementById("footer-year");
    if (yr) yr.textContent = new Date().getFullYear();
  }
})();
