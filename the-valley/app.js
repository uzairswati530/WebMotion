/* =========================================================
   THE VALLEY — Abbottabad, Pakistan
   Interactive Engine (Vanilla JS, no frameworks)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const DATA = window.VALLEY_DATA;
  const CURR = DATA.brand.currency;
  const fmtPrice = (n) => `${CURR} ${Number(n).toLocaleString("en-PK")}`;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 00a. Lenis Smooth Inertial Scrolling ---------- */
  let lenis = null;
  if (typeof window.Lenis === "function" && !prefersReducedMotion) {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4
    });
    const rafLenis = (time) => {
      lenis.raf(time);
      requestAnimationFrame(rafLenis);
    };
    requestAnimationFrame(rafLenis);
  }

  /* ---------- 00b. Scroll Progress Rail ---------- */
  const scrollRailFill = document.getElementById("scrollRailFill");
  const updateScrollRail = () => {
    if (!scrollRailFill) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    scrollRailFill.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateScrollRail, { passive: true });
  updateScrollRail();

  /* ---------- 00c. Custom Magnetic Cursor (Desktop) ---------- */
  const cursor = document.getElementById("customCursor");
  const cursorDot = cursor?.querySelector(".cursor-dot");
  const cursorRing = cursor?.querySelector(".cursor-ring");
  const cursorLabel = document.getElementById("cursorLabel");
  if (cursor && cursorDot && cursorRing && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener("pointermove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.classList.add("active");
      cursorDot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    }, { passive: true });

    const loopCursor = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      cursorRing.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loopCursor);
    };
    requestAnimationFrame(loopCursor);

    const hoverTargets = "a, button, .dish-orbit, .strip-item, .night-card, .combo-card, .zone-chip";
    document.addEventListener("pointerover", (e) => {
      const target = e.target;
      if (target.closest("#tableStage")) {
        cursor.classList.add("labeled");
        if (cursorLabel) cursorLabel.textContent = "SPIN";
      } else if (target.closest("#wipeFrame")) {
        cursor.classList.add("labeled");
        if (cursorLabel) cursorLabel.textContent = "DRAG";
      } else if (target.closest(hoverTargets)) {
        cursor.classList.remove("labeled");
        cursor.classList.add("hover");
      }
    });
    document.addEventListener("pointerout", (e) => {
      const target = e.target;
      if (target.closest("#tableStage") || target.closest("#wipeFrame")) {
        cursor.classList.remove("labeled");
      }
      if (target.closest(hoverTargets)) {
        cursor.classList.remove("hover");
      }
    });
  }

  /* ---------- 00d. Magnetic Buttons ---------- */
  if (!prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- 00e. Staggered Scroll Reveals ---------- */
  const revealTargets = document.querySelectorAll(
    ".section-head, .combo-card, .builder-row, .offer-card, .booking-card, .wipe-frame, .footer-inner"
  );
  revealTargets.forEach((el) => el.classList.add("reveal-up"));
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => revObs.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- 00. Opening Splash Preloader ---------- */
  const splash = document.getElementById("splash");
  if (splash) {
    setTimeout(() => splash.classList.add("done"), 1300);
  }

  /* ---------- 0. Nav, Year & Live Open Status ---------- */
  const siteNav = document.getElementById("siteNav");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const footerYear = document.getElementById("footerYear");
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    siteNav.classList.toggle("scrolled", y > 40);
    const stage = document.getElementById("tableStage");
    if (stage && y < window.innerHeight * 1.1) {
      const p = Math.min(1, y / window.innerHeight);
      stage.style.transform = `translate3d(${p * 42}px, ${p * 24}px, 0) scale(${1 + p * 0.14})`;
    }
  }, { passive: true });

  navToggle?.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navMenu?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  function updateOpenStatus() {
    const pill = document.getElementById("openStatusPill");
    const text = document.getElementById("openStatusText");
    if (!pill || !text) return;

    const now = new Date();
    const today = DATA.brand.hours[now.getDay()];
    if (!today) {
      pill.classList.add("closed");
      text.textContent = "Closed today · Opens Wed 13:00";
      return;
    }
    const [oh, om] = today.open.split(":").map(Number);
    const [ch, cm] = today.close.split(":").map(Number);
    const mins = now.getHours() * 60 + now.getMinutes();
    const isOpen = mins >= oh * 60 + om && mins <= ch * 60 + cm;

    pill.classList.toggle("closed", !isOpen);
    text.textContent = isOpen
      ? `Open now · until ${today.close}`
      : `Closed · Opens ${today.open}`;
  }
  updateOpenStatus();

  /* ---------- 1. Hero Rotating Table ---------- */
  const tableEl = document.getElementById("rotatingTable");
  const tableStage = document.getElementById("tableStage");
  const heroNative = document.getElementById("heroNative");
  const heroDishName = document.getElementById("heroDishName");
  const heroDishDesc = document.getElementById("heroDishDesc");
  const heroPrice = document.getElementById("heroPrice");
  const heroDiet = document.getElementById("heroDiet");
  const heroCounter = document.getElementById("heroCounter");
  const prevDishBtn = document.getElementById("prevDishBtn");
  const nextDishBtn = document.getElementById("nextDishBtn");
  const viewDishBtn = document.getElementById("viewDishBtn");

  const sigDishes = DATA.signatureDishes;
  const stepAngle = 360 / sigDishes.length;
  let currentDish = 0;
  let tableRotation = 0;

  sigDishes.forEach((dish, i) => {
    const orbit = document.createElement("div");
    orbit.className = "dish-orbit" + (i === 0 ? " active" : "");
    const angle = i * stepAngle;
    const rad = (angle - 180) * (Math.PI / 180); // index 0 sits at left facing copy
    const radiusPct = 36;
    orbit.style.left = `${50 + Math.cos(rad) * radiusPct}%`;
    orbit.style.top = `${50 + Math.sin(rad) * radiusPct}%`;

    const plate = document.createElement("div");
    plate.className = "dish-plate";
    const img = document.createElement("img");
    img.src = dish.img;
    img.alt = dish.name;
    img.loading = i < 3 ? "eager" : "lazy";
    plate.appendChild(img);
    orbit.appendChild(plate);

    orbit.addEventListener("click", () => goToDish(i));
    tableEl.appendChild(orbit);
  });

  const orbitEls = () => tableEl.querySelectorAll(".dish-orbit");
  const plateEls = () => tableEl.querySelectorAll(".dish-plate");

  function applyTableRotation(deg) {
    tableEl.style.transform = `rotate(${deg}deg)`;
    plateEls().forEach((p) => {
      p.style.transform = `rotate(${-deg}deg)`;
    });
  }

  function goToDish(idx) {
    const n = sigDishes.length;
    currentDish = ((idx % n) + n) % n;
    tableRotation = -currentDish * stepAngle;
    applyTableRotation(tableRotation);

    const d = sigDishes[currentDish];
    const meta = document.getElementById("heroDishMeta");
    if (meta) {
      meta.classList.add("switching");
      setTimeout(() => {
        heroNative.textContent = d.native;
        heroDishName.textContent = d.name;
        heroDishDesc.textContent = d.desc;
        heroPrice.textContent = fmtPrice(d.price);
        heroDiet.textContent = d.veg ? "Vegetarian" : "Signature";
        heroCounter.textContent = `0${currentDish + 1} / 0${n}`;
        meta.classList.remove("switching");
      }, 140);
    } else {
      heroNative.textContent = d.native;
      heroDishName.textContent = d.name;
      heroDishDesc.textContent = d.desc;
      heroPrice.textContent = fmtPrice(d.price);
      heroDiet.textContent = d.veg ? "Vegetarian" : "Signature";
      heroCounter.textContent = `0${currentDish + 1} / 0${n}`;
    }

    orbitEls().forEach((el, i) => el.classList.toggle("active", i === currentDish));
  }

  prevDishBtn?.addEventListener("click", () => goToDish(currentDish - 1));
  nextDishBtn?.addEventListener("click", () => goToDish(currentDish + 1));

  // Drag to spin table (only capture after small movement so clicks on plates still work)
  let dragging = false;
  let moved = false;
  let dragStartAngle = 0;
  let dragBaseRot = 0;

  function pointerAngle(e) {
    const r = tableStage.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    return Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI);
  }

  tableStage?.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    dragStartAngle = pointerAngle(e);
    dragBaseRot = tableRotation;
  });

  tableStage?.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const delta = pointerAngle(e) - dragStartAngle;
    if (!moved && Math.abs(delta) > 3) {
      moved = true;
      tableEl.classList.add("dragging");
      tableStage.setPointerCapture(e.pointerId);
    }
    if (!moved) return;
    tableRotation = dragBaseRot + delta;
    applyTableRotation(tableRotation);
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    if (moved) {
      tableEl.classList.remove("dragging");
      const nearest = Math.round(-tableRotation / stepAngle);
      goToDish(nearest);
    }
  };
  tableStage?.addEventListener("pointerup", endDrag);
  tableStage?.addEventListener("pointercancel", endDrag);

  // Subtle initial spin + auto-rotate until user interacts
  let heroInteracted = false;
  const stopAutoSpin = () => { heroInteracted = true; };
  tableStage?.addEventListener("pointerdown", stopAutoSpin, { once: true });
  prevDishBtn?.addEventListener("click", stopAutoSpin, { once: true });
  nextDishBtn?.addEventListener("click", stopAutoSpin, { once: true });
  applyTableRotation(0);
  setInterval(() => {
    if (!heroInteracted && !dragging && dishModal.hidden) {
      goToDish(currentDish + 1);
    }
  }, 4500);

  /* ---------- Dish Modal with Flying Ingredients ---------- */
  const dishModal = document.getElementById("dishModal");
  const dishModalBackdrop = document.getElementById("dishModalBackdrop");
  const dishModalClose = document.getElementById("dishModalClose");
  const modalDishImg = document.getElementById("modalDishImg");
  const modalDishNative = document.getElementById("modalDishNative");
  const modalDishName = document.getElementById("modalDishName");
  const modalDishDesc = document.getElementById("modalDishDesc");
  const modalDishPrice = document.getElementById("modalDishPrice");
  const modalAddBtn = document.getElementById("modalAddBtn");
  const propBurst = document.getElementById("propBurst");

  function openDishModal(dish) {
    modalDishImg.src = dish.img;
    modalDishImg.alt = dish.name;
    modalDishNative.textContent = dish.native;
    modalDishName.textContent = dish.name;
    modalDishDesc.textContent = dish.desc;
    modalDishPrice.textContent = fmtPrice(dish.price);

    propBurst.innerHTML = "";
    (dish.props || ["🌶️", "🌿", "🧄", "🍋", "⭐"]).forEach((emoji, i, arr) => {
      const span = document.createElement("span");
      span.className = "fly-prop";
      span.textContent = emoji;
      const a = (i / arr.length) * Math.PI * 2;
      const dist = 128 + (i % 2) * 18;
      span.style.setProperty("--tx", `${Math.cos(a) * dist}px`);
      span.style.setProperty("--ty", `${Math.sin(a) * dist}px`);
      span.style.setProperty("--rot", `${(i % 2 ? 1 : -1) * 28}deg`);
      span.style.animationDelay = `${i * 0.04}s`;
      propBurst.appendChild(span);
    });

    modalAddBtn.onclick = () => {
      addToOrder(dish.id);
      closeDishModal();
      document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" });
    };
    dishModal.hidden = false;
  }

  function closeDishModal() {
    dishModal.hidden = true;
  }
  viewDishBtn?.addEventListener("click", () => openDishModal(sigDishes[currentDish]));
  dishModalClose?.addEventListener("click", closeDishModal);
  dishModalBackdrop?.addEventListener("click", closeDishModal);

  /* ---------- 2. Set Your Own Table ---------- */
  const builderTabs = document.getElementById("builderTabs");
  const builderDishes = document.getElementById("builderDishes");
  const builderPlates = document.getElementById("builderPlates");
  const builderEmpty = document.getElementById("builderEmpty");
  const ticketItems = document.getElementById("ticketItems");
  const ticketCount = document.getElementById("ticketCount");
  const ticketTotal = document.getElementById("ticketTotal");
  const orderWithBookingBtn = document.getElementById("orderWithBookingBtn");

  const order = {};
  let activeCat = DATA.categories[0].id;
  const itemById = (id) => DATA.menuItems.find((m) => m.id === id) || sigDishes.find((m) => m.id === id);

  DATA.categories.forEach((cat) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab-btn" + (cat.id === activeCat ? " active" : "");
    b.textContent = cat.label;
    b.addEventListener("click", () => {
      activeCat = cat.id;
      builderTabs.querySelectorAll(".tab-btn").forEach((t) => t.classList.remove("active"));
      b.classList.add("active");
      renderBuilderList();
    });
    builderTabs.appendChild(b);
  });

  function renderBuilderList() {
    const list = DATA.menuItems.filter((m) => m.category === activeCat);
    builderDishes.innerHTML = list
      .map(
        (m) => `
      <div class="builder-row">
        <div>
          <h4><span class="veg-mark ${m.veg ? "" : "nonveg"}"></span>${m.name}</h4>
          <p>${m.desc}</p>
        </div>
        <div class="builder-row-right">
          <span class="builder-row-price">${fmtPrice(m.price)}</span>
          <button type="button" class="add-btn" data-id="${m.id}" aria-label="Add ${m.name}">+</button>
        </div>
      </div>`
      )
      .join("");

    builderDishes.querySelectorAll(".add-btn").forEach((btn) => {
      btn.addEventListener("click", () => addToOrder(btn.dataset.id));
    });
  }

  function addToOrder(id) {
    order[id] = (order[id] || 0) + 1;
    renderOrder();
  }
  function decOrder(id) {
    if (!order[id]) return;
    order[id] -= 1;
    if (order[id] <= 0) delete order[id];
    renderOrder();
  }

  function renderOrder() {
    const entries = Object.entries(order);
    builderEmpty.style.display = entries.length ? "none" : "block";

    // Render plates in a circle on the table
    builderPlates.innerHTML = "";
    const slotCount = Math.min(entries.length, 8);
    entries.slice(0, 8).forEach(([id, qty], i) => {
      const dish = itemById(id);
      if (!dish) return;
      const plate = document.createElement("div");
      plate.className = "placed-plate";
      const a = (i / Math.max(slotCount, 1)) * Math.PI * 2 - Math.PI / 2;
      const r = slotCount === 1 ? 0 : 30;
      plate.style.left = `${50 + Math.cos(a) * r}%`;
      plate.style.top = `${50 + Math.sin(a) * r}%`;
      const imgSrc = dish.img || sigDishes[i % sigDishes.length].img;
      plate.innerHTML = `<img src="${imgSrc}" alt="${dish.name}" />${qty > 1 ? `<span class="qty-badge">×${qty}</span>` : ""}`;
      builderPlates.appendChild(plate);
    });

    // Render ticket
    let total = 0;
    let count = 0;
    if (!entries.length) {
      ticketItems.innerHTML = `<p class="ticket-placeholder">No dishes added yet.</p>`;
    } else {
      ticketItems.innerHTML = entries
        .map(([id, qty]) => {
          const d = itemById(id);
          total += d.price * qty;
          count += qty;
          return `
            <div class="ticket-line">
              <span>${d.name}</span>
              <span class="ticket-line-actions">
                <button type="button" class="mini-btn" data-dec="${id}">−</button>
                <strong>${qty}</strong>
                <button type="button" class="mini-btn" data-inc="${id}">+</button>
              </span>
            </div>`;
        })
        .join("");

      ticketItems.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => decOrder(b.dataset.dec)));
      ticketItems.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => addToOrder(b.dataset.inc)));
    }

    ticketCount.textContent = `${count} item${count === 1 ? "" : "s"}`;
    ticketTotal.textContent = fmtPrice(total);
    updatePreorderSummary(entries, total);
  }

  function updatePreorderSummary(entries, total) {
    const el = document.getElementById("livePreorder");
    if (!el) return;
    if (!entries.length) {
      el.hidden = true;
      return;
    }
    const summary = entries.map(([id, qty]) => `${qty}× ${itemById(id).name}`).join(", ");
    el.textContent = `Pre-order · ${fmtPrice(total)} · ${summary}`;
    el.hidden = false;
  }

  orderWithBookingBtn?.addEventListener("click", () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  });

  renderBuilderList();

  /* ---------- 3. Combos Grid ---------- */
  const combosGrid = document.getElementById("combosGrid");
  if (combosGrid) {
    combosGrid.innerHTML = DATA.combos
      .map(
        (c) => `
      <article class="combo-card">
        <div class="combo-media">
          <img src="${c.img}" alt="${c.title}" loading="lazy" />
          <span class="combo-tag">${c.tag}</span>
        </div>
        <div class="combo-body">
          <div class="combo-rating">★ ${c.rating}</div>
          <h4>${c.title}</h4>
          <p>${c.desc}</p>
          <div class="combo-prices">
            <span class="combo-old">${fmtPrice(c.oldPrice)}</span>
            <strong class="combo-new">${fmtPrice(c.price)}</strong>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  /* ---------- 4. Dining Strips (hover desktop, tap+scroll mobile) ---------- */
  const stripsContainer = document.getElementById("diningStrips");
  let lastTapScrollY = -9999;

  if (stripsContainer) {
    stripsContainer.innerHTML = DATA.diningStrips
      .map(
        (s, i) => `
      <div class="strip-item ${i === 0 ? "active" : ""}" style="background-image:url('${s.img}')">
        <div class="strip-label">
          <h3>${s.title}</h3>
          <p>${s.subtitle}</p>
        </div>
      </div>`
      )
      .join("");

    const stripEls = stripsContainer.querySelectorAll(".strip-item");
    const openStrip = (idx) => stripEls.forEach((el, i) => el.classList.toggle("active", i === idx));

    stripEls.forEach((el, i) => {
      el.addEventListener("mouseenter", () => {
        if (window.innerWidth > 768) openStrip(i);
      });
      el.addEventListener("click", () => {
        openStrip(i);
        lastTapScrollY = window.scrollY;
      });
    });

    window.addEventListener("scroll", () => {
      if (window.innerWidth > 768) return;
      if (Math.abs(window.scrollY - lastTapScrollY) < window.innerHeight * 0.33) return;
      const targetY = window.innerHeight * 0.55;
      stripEls.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        if (r.top <= targetY && r.bottom >= targetY) openStrip(i);
      });
    }, { passive: true });
  }

  /* ---------- 5. Cocktail Reel (Pinned Horizontal + Typing + Jelly Ribbon) ---------- */
  const reelSection = document.getElementById("drinks");
  const reelTrack = document.getElementById("reelTrack");
  const reelProgressFill = document.getElementById("reelProgressFill");
  const reelProgressLabel = document.getElementById("reelProgressLabel");
  const typingWord = document.getElementById("typingWord");

  if (reelTrack) {
    reelTrack.innerHTML = DATA.drinks
      .map(
        (d) => `
      <article class="drink-card">
        <div class="drink-card-img">
          <img src="${d.img}" alt="${d.name}" loading="lazy" />
          <span class="drink-num">${d.num}</span>
        </div>
        <div class="drink-card-body">
          <h3>${d.name}</h3>
          <p>${d.note}</p>
          <strong>${fmtPrice(d.price)}</strong>
        </div>
      </article>`
      )
      .join("");
  }

  // Typing word loop
  const words = ["WILDLY", "SERIOUSLY", "DELICIOUSLY"];
  let wIdx = 0;
  let cIdx = words[0].length;
  let deleting = false;
  function typeLoop() {
    if (!typingWord) return;
    const word = words[wIdx];
    if (!deleting) {
      cIdx++;
      if (cIdx >= word.length) {
        typingWord.textContent = word;
        deleting = true;
        return setTimeout(typeLoop, 1400);
      }
    } else {
      cIdx--;
      if (cIdx <= 0) {
        deleting = false;
        wIdx = (wIdx + 1) % words.length;
        return setTimeout(typeLoop, 300);
      }
    }
    typingWord.textContent = word.slice(0, cIdx);
    setTimeout(typeLoop, deleting ? 55 : 95);
  }
  setTimeout(typeLoop, 1600);

  // Horizontal scroll drive
  let reelX = 0;
  function updateReel() {
    if (!reelSection || !reelTrack) return;
    const rect = reelSection.getBoundingClientRect();
    const span = rect.height - window.innerHeight;
    if (span <= 0) return;
    const p = Math.min(1, Math.max(0, -rect.top / span));
    const maxShift = Math.max(0, reelTrack.scrollWidth - window.innerWidth + 48);
    const targetX = -p * maxShift;
    reelX += (targetX - reelX) * 0.14;
    reelTrack.style.transform = `translate3d(${reelX}px, 0, 0)`;

    const wobble = Math.max(-5, Math.min(5, (targetX - reelX) * 0.04));
    reelTrack.querySelectorAll(".drink-card").forEach((c) => {
      c.style.transform = `rotate(${wobble}deg)`;
    });

    const activeIdx = Math.min(DATA.drinks.length, Math.max(1, Math.ceil(p * DATA.drinks.length)));
    if (reelProgressFill) reelProgressFill.style.width = `${Math.max(12.5, p * 100)}%`;
    if (reelProgressLabel) reelProgressLabel.textContent = `0${activeIdx} / 0${DATA.drinks.length}`;
  }

  /* ---------- 6. Offers Slider ---------- */
  let offerIdx = 0;
  const offerBadge = document.getElementById("offerBadge");
  const offerTitle = document.getElementById("offerTitle");
  const offerSub = document.getElementById("offerSub");
  const offerDesc = document.getElementById("offerDesc");
  const offerCta = document.getElementById("offerCta");
  const offerImg = document.getElementById("offerImg");
  const offerDots = document.getElementById("offerDots");

  function renderOffer(i) {
    offerIdx = (i + DATA.offers.length) % DATA.offers.length;
    const o = DATA.offers[offerIdx];
    offerBadge.textContent = o.badge;
    offerTitle.textContent = o.title;
    offerSub.textContent = o.subtitle;
    offerDesc.textContent = o.desc;
    offerCta.textContent = o.cta;
    offerImg.src = o.img;
    offerDots.querySelectorAll(".offer-dot").forEach((d, idx) => d.classList.toggle("active", idx === offerIdx));
  }

  if (offerDots) {
    DATA.offers.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "offer-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Offer ${i + 1}`);
      dot.addEventListener("click", () => renderOffer(i));
      offerDots.appendChild(dot);
    });
    renderOffer(0);
  }
  document.getElementById("offerPrev")?.addEventListener("click", () => renderOffer(offerIdx - 1));
  document.getElementById("offerNext")?.addEventListener("click", () => renderOffer(offerIdx + 1));

  /* ---------- 7. 3D Scroll-Driven Menu Book ---------- */
  const bookSection = document.getElementById("menu-book");
  const bookWrapper = document.getElementById("bookWrapper");
  const bookChips = document.getElementById("bookChips");
  const leaves = [];

  if (bookWrapper && bookChips) {
    const chapters = DATA.bookChapters;
    // Build leaves: leaf 0 = Cover front / Chapter 1 photo back, etc.
    for (let i = 0; i < chapters.length; i++) {
      const leaf = document.createElement("div");
      leaf.className = "book-leaf";
      leaf.style.zIndex = String(chapters.length - i);

      const front = document.createElement("div");
      front.className = "book-face front";

      if (i === 0) {
        front.classList.add("book-cover-face");
        front.innerHTML = `<img src="assets/logo-full.png" alt="The Valley" class="book-cover-logo" /><p>${chapters[0].subtitle}</p>`;
      } else {
        const ch = chapters[i];
        const items = DATA.menuItems.filter((m) => m.category === ch.id);
        front.classList.add("book-list-face");
        front.innerHTML = `
          <h4>${ch.title}</h4>
          ${items
            .map(
              (m) => `
            <div>
              <div class="book-dish-row">
                <span class="book-dish-name">${m.name}</span>
                <span class="book-leader"></span>
                <span class="book-dish-price">${fmtPrice(m.price)}</span>
              </div>
              <p class="book-dish-note">${m.desc}</p>
            </div>`
            )
            .join("")}`;
      }

      const back = document.createElement("div");
      back.className = "book-face back";
      const nextCh = chapters[i + 1];
      if (nextCh) {
        back.classList.add("book-photo-face");
        back.style.backgroundImage = `url('${nextCh.img}')`;
        back.innerHTML = `<span>${nextCh.subtitle}</span><h4>${nextCh.title}</h4>`;
      } else {
        back.classList.add("book-cover-face");
        back.innerHTML = `<h3>THANK YOU</h3><p>Supply Bazaar Rd, Abbottabad</p>`;
      }

      leaf.appendChild(front);
      leaf.appendChild(back);
      bookWrapper.appendChild(leaf);
      leaves.push(leaf);

      // Chapter chip
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "book-chip" + (i === 0 ? " active" : "");
      chip.textContent = chapters[i].title;
      chip.addEventListener("click", () => {
        const span = bookSection.offsetHeight - window.innerHeight;
        const target = bookSection.offsetTop + (i / chapters.length) * span + 8;
        window.scrollTo({ top: target, behavior: "smooth" });
      });
      bookChips.appendChild(chip);
    }
  }

  let bookProgress = 0;
  function updateBook() {
    if (!bookSection || !leaves.length) return;
    const rect = bookSection.getBoundingClientRect();
    const span = rect.height - window.innerHeight;
    if (span <= 0) return;
    const target = Math.min(leaves.length, Math.max(0, (-rect.top / span) * leaves.length));
    bookProgress += (target - bookProgress) * 0.12;

    leaves.forEach((leaf, i) => {
      const t = Math.min(1, Math.max(0, (bookProgress - i) / 0.85));
      if (t === 0 || t === 1) {
        leaf.style.transform = t === 0 ? "rotateY(0deg)" : "rotateY(-180deg)";
        leaf.style.zIndex = t === 0 ? String(leaves.length - i) : String(i + 1);
      } else {
        leaf.style.transform = `rotateY(${-180 * t}deg)`;
        leaf.style.zIndex = "50";
      }
    });

    const activeChapter = Math.min(leaves.length - 1, Math.round(bookProgress));
    bookChips?.querySelectorAll(".book-chip").forEach((c, i) => c.classList.toggle("active", i === activeChapter));
  }

  /* ---------- 8. Fire & Steam Wipe Slider ---------- */
  const wipeFrame = document.getElementById("wipeFrame");
  const wipeFire = document.getElementById("wipeFire");
  const wipeDivider = document.getElementById("wipeDivider");
  let wipePct = 50;
  let wipeDragging = false;
  let wipeTouched = false;

  function setWipe(pct) {
    wipePct = Math.max(5, Math.min(95, pct));
    if (wipeFire) wipeFire.style.clipPath = `inset(0 ${100 - wipePct}% 0 0)`;
    if (wipeDivider) wipeDivider.style.left = `${wipePct}%`;
  }

  function handleWipeMove(clientX) {
    const r = wipeFrame.getBoundingClientRect();
    setWipe(((clientX - r.left) / r.width) * 100);
  }

  wipeFrame?.addEventListener("pointerdown", (e) => {
    wipeDragging = true;
    wipeTouched = true;
    handleWipeMove(e.clientX);
  });
  window.addEventListener("pointermove", (e) => {
    if (wipeDragging) handleWipeMove(e.clientX);
  });
  window.addEventListener("pointerup", () => { wipeDragging = false; });

  // Gentle auto-sweep until user interacts
  let sweepPhase = 0;
  function animateLoop() {
    updateReel();
    updateBook();
    if (!wipeTouched && wipeFrame) {
      sweepPhase += 0.014;
      setWipe(50 + Math.sin(sweepPhase) * 20);
    }
    requestAnimationFrame(animateLoop);
  }
  requestAnimationFrame(animateLoop);

  /* ---------- 9. Every Night Has a Mood ---------- */
  const nightsTrack = document.getElementById("nightsTrack");
  if (nightsTrack) {
    const renderCards = () =>
      DATA.nights
        .map(
          (n) => `
      <article class="night-card">
        <div class="night-img">
          <img src="${n.img}" alt="${n.title}" loading="lazy" />
          <span class="night-day-pill">${n.day}</span>
        </div>
        <div class="night-bar">
          <h3>${n.title}</h3>
          <span class="night-arrow">↗</span>
        </div>
        <div class="night-details">
          <strong>${n.when}</strong>
          <p>${n.desc}</p>
        </div>
      </article>`
        )
        .join("");

    nightsTrack.innerHTML = renderCards() + renderCards();
    nightsTrack.querySelectorAll(".night-card").forEach((card) => {
      card.addEventListener("click", () => {
        const wasActive = card.classList.contains("active");
        nightsTrack.querySelectorAll(".night-card").forEach((c) => c.classList.remove("active"));
        if (!wasActive) {
          card.classList.add("active");
          nightsTrack.classList.add("paused");
        } else {
          nightsTrack.classList.remove("paused");
        }
      });
    });
  }

  /* ---------- 10. Booking Card ---------- */
  const dateChips = document.getElementById("dateChips");
  const timeChips = document.getElementById("timeChips");
  const zoneChips = document.getElementById("zoneChips");
  const guestCount = document.getElementById("guestCount");
  const ltDate = document.getElementById("ltDate");
  const ltTime = document.getElementById("ltTime");
  const ltGuests = document.getElementById("ltGuests");
  const ltZone = document.getElementById("ltZone");
  const bookingVisualBg = document.getElementById("bookingVisualBg");
  const ticketStamp = document.getElementById("ticketStamp");
  const bookingForm = document.getElementById("bookingForm");
  const bookingError = document.getElementById("bookingError");

  let selectedDate = "";
  let selectedTime = "7:00 PM";
  let selectedGuests = 2;
  let selectedZone = DATA.zones[0];

  // Date chips (next 7 days, Tuesdays disabled)
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const closed = DATA.brand.hours[d.getDay()] === null;
    const label = i === 0 ? `Today (${dayNames[d.getDay()]})` : `${dayNames[d.getDay()]} ${d.getDate()}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = label;
    btn.disabled = closed;

    if (!closed && !selectedDate) {
      selectedDate = label;
      btn.classList.add("active");
      ltDate.textContent = label;
    }

    btn.addEventListener("click", () => {
      dateChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      selectedDate = label;
      ltDate.textContent = label;
    });
    dateChips.appendChild(btn);
  }

  // Time chips
  DATA.timeSlots.forEach((slot) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (slot === selectedTime ? " active" : "");
    btn.textContent = slot;
    btn.addEventListener("click", () => {
      timeChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      selectedTime = slot;
      ltTime.textContent = slot;
    });
    timeChips.appendChild(btn);
  });

  // Zone photo chips
  DATA.zones.forEach((z, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "zone-chip" + (idx === 0 ? " active" : "");
    btn.innerHTML = `<img src="${z.img}" alt="${z.name}" /><div><strong>${z.name}</strong><span>${z.desc}</span></div>`;
    btn.addEventListener("click", () => {
      zoneChips.querySelectorAll(".zone-chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      selectedZone = z;
      ltZone.textContent = z.name;
      if (bookingVisualBg) bookingVisualBg.style.backgroundImage = `url('${z.img}')`;
    });
    zoneChips.appendChild(btn);
  });

  // Guest stepper
  document.getElementById("guestMinus")?.addEventListener("click", () => {
    selectedGuests = Math.max(1, selectedGuests - 1);
    guestCount.textContent = selectedGuests;
    ltGuests.textContent = selectedGuests;
  });
  document.getElementById("guestPlus")?.addEventListener("click", () => {
    selectedGuests = Math.min(20, selectedGuests + 1);
    guestCount.textContent = selectedGuests;
    ltGuests.textContent = selectedGuests;
  });

  // Booking submit
  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    bookingError.textContent = "";
    const name = document.getElementById("bookName").value.trim();
    const phone = document.getElementById("bookPhone").value.trim();
    if (!name || !phone) {
      bookingError.textContent = "Please enter your name and phone number.";
      return;
    }
    ticketStamp.textContent = "REQUESTED";
    ticketStamp.classList.add("requested");
    bookingForm.reset();
  });
});
