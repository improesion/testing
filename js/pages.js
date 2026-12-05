/**
 * Interactive page controllers for Home, Catalogue, Product Detail, Contact,
 * and IntersectionObserver editorial reveal animations.
 */
(function () {
  const data = window.GG_BEAUTY_DATA;
  if (!data) return;

  function renderProductCard(product, index) {
    let badgeClass = "badge-tag--stone";
    if (product.badgeTone === "red") badgeClass = "badge-tag--red";
    if (product.badgeTone === "gold") badgeClass = "badge-tag--gold";

    const badgeHtml = product.badge
      ? `<span class="badge-tag ${badgeClass}">${product.badge}</span>`
      : "";

    const delayMs = typeof index === "number" ? (index % 4) * 70 : 0;

    return `
      <a class="product-card" data-reveal style="transition-delay:${delayMs}ms" href="product.html?slug=${encodeURIComponent(product.slug)}">
        <div class="product-card__media">
          <img src="${product.primaryMedia.src}" alt="${product.primaryMedia.alt}" loading="lazy" />
        </div>
        <div class="product-card__body">
          <div class="product-card__meta">
            <span class="product-card__category">${product.categoryLabel}</span>
            ${badgeHtml}
          </div>
          <h3 class="h3-title">${product.name}</h3>
          <p class="product-card__desc">${product.shortDesc}</p>
          <div class="product-card__foot">
            <span class="product-card__cta">View Product <span class="product-card__cta-arrow" aria-hidden="true">→</span></span>
            <span class="product-card__format">${product.format}</span>
          </div>
        </div>
      </a>
    `;
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  const page = document.body.dataset.page;

  /* ---------------- HOMEPAGE ---------------- */
  if (page === "home") {
    const featuredEl = document.getElementById("home-featured-grid");
    if (featuredEl) {
      featuredEl.innerHTML = data.products.map((p, idx) => renderProductCard(p, idx)).join("");
    }

    const dirEl = document.getElementById("home-category-directory");
    if (dirEl) {
      dirEl.innerHTML = data.categories
        .map(
          (cat) => `
          <a class="directory-row" href="products.html?category=${encodeURIComponent(cat.id)}">
            <span class="directory-row__num">${cat.code}</span>
            <div>
              <div class="directory-row__title">${cat.name}</div>
              <div class="directory-row__sub">${cat.tagline}</div>
            </div>
            <span class="directory-row__arrow">Browse →</span>
          </a>
        `
        )
        .join("");
    }
  }

  /* ---------------- CATALOGUE ---------------- */
  if (page === "products") {
    const gridEl = document.getElementById("catalogue-grid");
    const pillsEl = document.getElementById("catalogue-pills");
    const searchInput = document.getElementById("catalogue-search");
    const countEl = document.getElementById("catalogue-count");
    const emptyEl = document.getElementById("catalogue-empty");
    const resetBtn = document.getElementById("catalogue-reset");

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get("category") || "all";
    let searchTerm = params.get("q") || "";

    if (searchInput) searchInput.value = searchTerm;

    const filterOptions = [{ id: "all", name: "All Products" }, ...data.categories];

    function renderPills() {
      if (!pillsEl) return;
      pillsEl.innerHTML = filterOptions
        .map(
          (opt) => `
          <button
            type="button"
            class="filter-pill ${activeCategory === opt.id ? "is-active" : ""}"
            data-cat="${opt.id}"
          >${opt.name}</button>
        `
        )
        .join("");

      pillsEl.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.cat;
          syncUrl();
          renderPills();
          renderProducts();
        });
      });
    }

    function syncUrl() {
      const next = new URLSearchParams();
      if (activeCategory !== "all") next.set("category", activeCategory);
      if (searchTerm.trim()) next.set("q", searchTerm.trim());
      const qs = next.toString();
      const target = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState(null, "", target);
    }

    function renderProducts() {
      const q = searchTerm.trim().toLowerCase();
      const matches = data.products.filter((p) => {
        const catOk = activeCategory === "all" || p.categoryId === activeCategory;
        if (!catOk) return false;
        if (!q) return true;
        const haystack = [p.name, p.subtitle, p.shortDesc, p.categoryLabel, ...p.benefits]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

      if (countEl) {
        countEl.textContent = `Showing ${matches.length} of ${data.products.length} products`;
      }

      if (matches.length === 0) {
        gridEl.innerHTML = "";
        emptyEl.hidden = false;
      } else {
        emptyEl.hidden = true;
        gridEl.innerHTML = matches.map((p, idx) => renderProductCard(p, idx)).join("");
        initScrollReveals();
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value;
        syncUrl();
        renderProducts();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeCategory = "all";
        searchTerm = "";
        if (searchInput) searchInput.value = "";
        syncUrl();
        renderPills();
        renderProducts();
      });
    }

    renderPills();
    renderProducts();
  }

  /* ---------------- PRODUCT DETAIL ---------------- */
  if (page === "product") {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const product = data.products.find((p) => p.slug === slug) || data.products[0];

    document.title = `${product.name} — GG Beauty`;

    const crumbCat = document.getElementById("crumb-category");
    const crumbProd = document.getElementById("crumb-product");
    if (crumbCat) {
      crumbCat.textContent = product.categoryLabel;
      crumbCat.href = `products.html?category=${encodeURIComponent(product.categoryId)}`;
    }
    if (crumbProd) crumbProd.textContent = product.name;

    const stageEl = document.getElementById("detail-stage");
    const thumbsEl = document.getElementById("detail-thumbs");

    function setStageMedia(item) {
      if (!stageEl) return;
      if (item.type === "video") {
        stageEl.innerHTML = `
          <video
            src="${item.src}"
            controls
            autoplay
            muted
            playsinline
            loop
            style="width:100%;height:100%;object-fit:contain;background:#FAF8F4;"
          ></video>
        `;
      } else {
        stageEl.innerHTML = `<img src="${item.src}" alt="${item.alt}" />`;
      }
    }

    setStageMedia(product.gallery[0]);

    if (thumbsEl) {
      if (product.gallery.length <= 1) {
        thumbsEl.style.display = "none";
      } else {
        thumbsEl.innerHTML = product.gallery
          .map(
            (item, idx) => `
            <button type="button" class="gallery-thumb ${idx === 0 ? "is-active" : ""}" data-idx="${idx}" aria-label="View media ${idx + 1}">
              ${
                item.type === "video"
                  ? `<img src="assets/products/rosewater-studio.jpg" alt="${item.alt}" /><span class="gallery-thumb__badge">VIDEO</span>`
                  : `<img src="${item.src}" alt="${item.alt}" />`
              }
            </button>
          `
          )
          .join("");

        thumbsEl.querySelectorAll(".gallery-thumb").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.idx);
            thumbsEl.querySelectorAll(".gallery-thumb").forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            setStageMedia(product.gallery[idx]);
          });
        });
      }
    }

    document.getElementById("detail-category").textContent =
      `${product.categoryLabel} · ${data.brand.manufacturer}`;
    document.getElementById("detail-title").textContent = product.name;
    document.getElementById("detail-subtitle").textContent = product.subtitle;
    document.getElementById("detail-desc").textContent = product.fullDesc;

    let selectedVariant = product.variants[0] || "";
    const variantGroupEl = document.getElementById("detail-variants");
    const waPrimary = document.getElementById("detail-wa-btn");
    const waSticky = document.getElementById("sticky-wa-btn");
    const contactLink = document.getElementById("detail-contact-link");

    function updateEnquiryLinks() {
      const msg = `Hello GG Beauty, I would like to enquire about ${product.name} (${selectedVariant}).`;
      const waHref = window.ggBuildWhatsAppUrl(msg);
      if (waPrimary) waPrimary.href = waHref;
      if (waSticky) waSticky.href = waHref;
      if (contactLink) {
        contactLink.href = `contact.html?product=${encodeURIComponent(product.name)}`;
      }
    }

    if (variantGroupEl) {
      variantGroupEl.innerHTML = product.variants
        .map(
          (v, idx) =>
            `<button type="button" class="variant-chip ${idx === 0 ? "is-active" : ""}" data-val="${v}">${v}</button>`
        )
        .join("");

      variantGroupEl.querySelectorAll(".variant-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          selectedVariant = chip.dataset.val;
          variantGroupEl.querySelectorAll(".variant-chip").forEach((c) => c.classList.remove("is-active"));
          chip.classList.add("is-active");
          updateEnquiryLinks();
        });
      });
    }
    updateEnquiryLinks();

    const benefitsEl = document.getElementById("detail-benefits");
    if (benefitsEl) {
      benefitsEl.innerHTML = product.benefits.map((b) => `<li>${b}</li>`).join("");
    }
    const usageEl = document.getElementById("detail-usage");
    if (usageEl) usageEl.textContent = product.usage;

    const packEl = document.getElementById("detail-pack");
    if (packEl) packEl.textContent = product.packagingNote;

    document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!expanded));
        const panel = document.getElementById(trigger.getAttribute("aria-controls"));
        if (panel) panel.hidden = expanded;
        const icon = trigger.querySelector(".acc-icon");
        if (icon) icon.textContent = expanded ? "+" : "−";
      });
    });

    const relatedEl = document.getElementById("detail-related");
    if (relatedEl) {
      const related = data.products.filter((p) => p.slug !== product.slug).slice(0, 3);
      relatedEl.innerHTML = related.map((p, idx) => renderProductCard(p, idx)).join("");
    }
  }

  /* ---------------- CONTACT FORM ---------------- */
  if (page === "contact") {
    const prodSelect = document.getElementById("enquiry-product");
    if (prodSelect) {
      data.products.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.name;
        opt.textContent = p.name;
        prodSelect.appendChild(opt);
      });
      const params = new URLSearchParams(window.location.search);
      const preselect = params.get("product");
      if (preselect) prodSelect.value = preselect;
    }

    const form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("enquiry-name").value.trim();
        const phone = document.getElementById("enquiry-phone").value.trim();
        const type = document.getElementById("enquiry-type").value;
        const product = document.getElementById("enquiry-product").value;
        const message = document.getElementById("enquiry-message").value.trim();

        const nameErr = document.getElementById("err-name");
        const msgErr = document.getElementById("err-message");
        nameErr.textContent = "";
        msgErr.textContent = "";

        let valid = true;
        if (!name) {
          nameErr.textContent = "Please enter your name.";
          valid = false;
        }
        if (!message) {
          msgErr.textContent = "Please write a brief note about your enquiry.";
          valid = false;
        }
        if (!valid) return;

        const composed = [
          `Hello GG Beauty / Impression Packing Udhyog,`,
          `Name: ${name}`,
          phone ? `Phone: ${phone}` : null,
          `Enquiry Type: ${type}`,
          `Product: ${product}`,
          `Details: ${message}`
        ]
          .filter(Boolean)
          .join("\n");

        const statusEl = document.getElementById("form-status");
        const waUrl = window.ggBuildWhatsAppUrl(composed);
        const mailUrl = `mailto:${data.brand.email}?subject=${encodeURIComponent(
          `GG Beauty ${type}: ${product}`
        )}&body=${encodeURIComponent(composed)}`;

        statusEl.innerHTML = `
          <div style="padding:14px 16px;background:var(--green-mist);border:1px solid var(--green-logo);border-radius:4px;font-size:0.875rem;">
            <strong>Enquiry prepared for ${name}.</strong> Continue directly via your preferred channel:
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;">
              <a class="btn btn--primary" href="${waUrl}" target="_blank" rel="noopener">Send via WhatsApp</a>
              <a class="btn btn--outline" href="${mailUrl}">Send via Email</a>
            </div>
          </div>
        `;
      });
    }
  }

  initScrollReveals();
})();
