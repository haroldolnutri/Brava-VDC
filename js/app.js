(function(){
  "use strict";

  /* ===================== CONFIG ===================== */
  const WA_NUMBER = "5585994275171"; // (85) 99427-5171
  const WA_MSG_GENERIC = "Olá! Vim pelo site da Brava Canecas e gostaria de conhecer os produtos.";
  const WA_MSG_ORCAMENTO = "Olá! Gostaria de solicitar um orçamento com a Brava Canecas.";
  const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  const imgSize = (url, size) => url.replace(/\/\d+x\d+\//, `/${size}x${size}/`);

  /* ===================== CATEGORIES (reais da loja) ===================== */
  

  /* ===================== PRODUCTS (dados reais bravacanecas.com.br) ===================== */
  /* ===================== WHATSAPP LINKS (set on load) ===================== */
  document.querySelectorAll(".wa-cta").forEach(el => el.href = waLink(WA_MSG_GENERIC));
  document.getElementById("navWaBtn").href = waLink(WA_MSG_GENERIC);
  document.querySelectorAll(".wa-orcamento").forEach(el => el.href = waLink(WA_MSG_ORCAMENTO));

  /* ===================== HEADER SCROLL STATE ===================== */
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  /* ===================== MOBILE MENU ===================== */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  menuToggle.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuToggle.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuToggle.classList.remove("active");
    document.body.style.overflow = "";
  }));

  /* ===================== FILTER CHIPS ===================== */
  const filterChips = document.getElementById("filterChips");
  let activeCat = "todos";
  let searchTerm = "";

  CATEGORIES.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "chip" + (c.slug === "todos" ? " active" : "");
    btn.textContent = c.label;
    btn.dataset.slug = c.slug;
    btn.addEventListener("click", () => {
      activeCat = c.slug;
      filterChips.querySelectorAll(".chip").forEach(ch => ch.classList.remove("active"));
      btn.classList.add("active");
      renderGrid();
    });
    filterChips.appendChild(btn);
  });

  /* ===================== FOOTER CATEGORY LINKS ===================== */
  const footerCats = document.getElementById("footerCats");
  CATEGORIES.filter(c => c.slug !== "todos").forEach(c => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#catalogo";
    a.textContent = c.label;
    a.addEventListener("click", () => {
      activeCat = c.slug;
      filterChips.querySelectorAll(".chip").forEach(ch => ch.classList.toggle("active", ch.dataset.slug === c.slug));
      renderGrid();
    });
    li.appendChild(a);
    footerCats.appendChild(li);
  });

  /* ===================== SEARCH ===================== */
  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    renderGrid();
  });

  function catLabel(slug){
    const found = CATEGORIES.find(c => c.slug === slug);
    return found ? found.label : slug;
  }

  /* ===================== PRODUCT CARD BUILDER ===================== */
  function buildCard(p){
    const card = document.createElement("article");
    card.className = "product-card";

    const media = document.createElement("div");
    media.className = "product-media";
    if (p.images && p.images.length > 1) {
      const countBadge = document.createElement("span");
      countBadge.className = "product-photo-count";
      countBadge.textContent = `📷 ${p.images.length}`;
      media.appendChild(countBadge);
    }
    const img = document.createElement("img");
    img.src = imgSize(p.images[0], 500);
    img.alt = p.name;
    img.loading = "lazy";
    media.appendChild(img);
    if (p.badge){
      const b = document.createElement("span");
      b.className = "product-badge";
      b.textContent = "Mais vendida";
      media.appendChild(b);
    }
    const catTag = document.createElement("span");
    catTag.className = "product-cat-tag";
    catTag.textContent = p.sub || catLabel(p.cat);
    media.appendChild(catTag);
    media.addEventListener("click", () => openModal(p));

    const body = document.createElement("div");
    body.className = "product-body";
    const priceHTML = p.from
      ? `<span class="product-price"><span class="from">A partir de</span>${p.price}</span>`
      : `<span class="product-price">${p.price}</span>`;
    body.innerHTML = `
      <h3>${p.name}</h3><p class="product-desc">${p.desc}</p><div class="product-foot"><div class="price-block">
          ${priceHTML}
        </div></div>
    `;
    body.querySelector("h3").addEventListener("click", () => openModal(p));

    const foot = body.querySelector(".product-foot");
    const waBtn = document.createElement("a");
    waBtn.className = "card-wa";
    waBtn.target = "_blank"; waBtn.rel = "noopener";
    waBtn.href = waLink(`Olá! Tenho interesse na ${p.name}. Pode me passar mais informações?`);
    waBtn.innerHTML = `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16.02 3C9.4 3 4 8.38 4 15c0 2.32.66 4.48 1.8 6.32L4 29l7.86-1.74A11.9 11.9 0 0 0 16.02 27C22.64 27 28 21.62 28 15S22.64 3 16.02 3Zm0 21.6c-1.9 0-3.68-.5-5.22-1.4l-.37-.22-4.66 1.03 1.06-4.54-.24-.38A9.53 9.53 0 0 1 5.4 15c0-5.86 4.78-10.6 10.62-10.6S26.6 9.14 26.6 15 21.86 24.6 16.02 24.6Zm5.83-7.92c-.32-.16-1.9-.94-2.2-1.04-.3-.1-.5-.16-.72.16-.21.32-.83 1.04-1.02 1.26-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.55-1.59-.94-.85-1.58-1.9-1.76-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.76-.99-2.4-.26-.63-.53-.54-.72-.55h-.6c-.21 0-.55.08-.83.4-.29.32-1.1 1.08-1.1 2.63s1.12 3.05 1.28 3.27c.16.21 2.2 3.42 5.34 4.79.75.32 1.33.52 1.78.66.75.24 1.43.2 1.97.13.6-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.6-.37Z"/></svg> Pedir`;
    foot.appendChild(waBtn);

    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  /* ===================== GRID RENDER ===================== */
  const productGrid = document.getElementById("productGrid");
  function renderGrid(){
    productGrid.innerHTML = "";
    const filtered = PRODUCTS.filter(p => {
      const matchCat = activeCat === "todos" || p.cat === activeCat;
      const matchSearch = !searchTerm ||
        p.name.toLowerCase().includes(searchTerm) ||
        p.desc.toLowerCase().includes(searchTerm) ||
        catLabel(p.cat).toLowerCase().includes(searchTerm);
      return matchCat && matchSearch;
    });
    if (filtered.length === 0){
      productGrid.innerHTML = `
        <div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg><p>Nenhum produto encontrado. Tenta outro termo ou fale direto com a gente no WhatsApp.</p></div>`;
      return;
    }
    filtered.forEach(p => productGrid.appendChild(buildCard(p)));
  }
  renderGrid();

  /* ===================== CAROUSEL (MAIS VENDIDAS) ===================== */
  const carouselTrack = document.getElementById("carouselTrack");
  PRODUCTS.filter(p => p.badge).forEach(p => carouselTrack.appendChild(buildCard(p)));
  document.getElementById("carPrev").addEventListener("click", () => carouselTrack.scrollBy({ left: -300, behavior: "smooth" }));
  document.getElementById("carNext").addEventListener("click", () => carouselTrack.scrollBy({ left: 300, behavior: "smooth" }));

  /* ===================== MODAL ===================== */
  const modalOverlay = document.getElementById("modalOverlay");
  const modalImg = document.getElementById("modalImg");
  const modalThumbs = document.getElementById("modalThumbs");
  const modalName = document.getElementById("modalName");
  const modalCat = document.getElementById("modalCat");
  const modalDesc = document.getElementById("modalDesc");
  const modalFeats = document.getElementById("modalFeats");
  const modalOptions = document.getElementById("modalOptions");
  const modalOptionsWrap = document.getElementById("modalOptionsWrap");
  const modalPrice = document.getElementById("modalPrice");
  const modalPix = document.getElementById("modalPix");
  const modalWaBtn = document.getElementById("modalWaBtn");
  let lastFocused = null;

  const checkIco = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6 9 17l-5-5"/></svg>`;

  function openModal(p){
    lastFocused = document.activeElement;
    modalCat.textContent = p.sub || catLabel(p.cat);
    modalName.textContent = p.name;
    modalDesc.textContent = p.longDesc;
    modalFeats.innerHTML = p.feats.map(f => `<li>${checkIco}<span>${f}</span></li>`).join("");

    if (p.options && p.options.length){
      modalOptionsWrap.style.display = "block";
      modalOptions.innerHTML = p.options.map(o => `<span>${o}</span>`).join("");
    } else {
      modalOptionsWrap.style.display = "none";
    }

    modalPrice.innerHTML = p.from ? `<span class="from">A partir de</span>${p.price}` : p.price;
    modalPix.textContent = p.pix ? `` : "";
    modalPix.style.display = p.pix ? "block" : "none";

    const gallery = (p.images && p.images.length) ? p.images : [p.img];
    modalImg.src = imgSize(gallery[0], 800);
    modalImg.alt = p.name;

    modalThumbs.innerHTML = "";
    if (gallery.length > 1) {
      modalThumbs.style.display = "flex";
      gallery.forEach((url, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "thumb-btn" + (i === 0 ? " active" : "");
        btn.setAttribute("aria-label", `Ver foto ${i + 1} de ${p.name}`);
        const thumbImg = document.createElement("img");
        thumbImg.src = imgSize(url, 150);
        thumbImg.alt = "";
        btn.appendChild(thumbImg);
        btn.addEventListener("click", () => {
          modalImg.src = imgSize(url, 800);
          modalThumbs.querySelectorAll("button").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
        });
        modalThumbs.appendChild(btn);
      });
    } else {
      modalThumbs.style.display = "none";
    }

    modalWaBtn.href = waLink(`Olá! Tenho interesse na ${p.name}. Pode me passar mais informações?`);

    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  }

  function closeModal(){
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => { if (e.target === modalOverlay) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modalOverlay.classList.contains("open")) closeModal(); });

  /* ===================== SCROLL REVEAL ===================== */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("is-visible"));
  }

})();
