// ==========================================
// 1. SOTUVDAGI MASHINALAR RO'YXATI
// ==========================================
const CARS_CATALOG = [
  {
    id: "avatr-12-gt",
    name: "AVATR 12 Gran Coupe",
    category: "sedan",
    badge: "Yangi Model",
    price: 48500,
    range: "700 km",
    accelTime: 3.9,
    topSpeed: 215,
    power: "578 ot kuchi",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "avatr-11-suv",
    name: "AVATR 11 Luxury SUV",
    category: "suv",
    badge: "Flagman SUV",
    price: 54900,
    range: "680 km",
    accelTime: 4.2,
    topSpeed: 205,
    power: "578 ot kuchi",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "avatr-07-pro",
    name: "AVATR 07 Smart Crossover",
    category: "suv",
    badge: "Ommabop",
    price: 39200,
    range: "650 km",
    accelTime: 4.6,
    topSpeed: 200,
    power: "492 ot kuchi",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "avatr-12-night",
    name: "AVATR 12 Night Edition",
    category: "sport",
    badge: "Limited",
    price: 61500,
    range: "660 km",
    accelTime: 3.4,
    topSpeed: 230,
    power: "640 ot kuchi",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "avatr-gt-concept",
    name: "AVATR Vision GT",
    category: "sport",
    badge: "Sport Track",
    price: 68000,
    range: "620 km",
    accelTime: 3.1,
    topSpeed: 245,
    power: "710 ot kuchi",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "avatr-12-executive",
    name: "AVATR 12 Executive RWD",
    category: "sedan",
    badge: "Uzoq Masofa",
    price: 44800,
    range: "750 km",
    accelTime: 5.1,
    topSpeed: 200,
    power: "313 ot kuchi",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80"
  }
];

const SVG_ICONS = {
  speed: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 14l4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path></svg>`,
  battery: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="18" height="10" rx="2" ry="2"></rect><line x1="22" y1="11" x2="22" y2="13"></line></svg>`,
  bolt: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
  cart: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>`,
  play: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>`
};

function formatPrice(amount) {
  return "$" + Number(amount).toLocaleString("en-US");
}

const toastEl = document.getElementById("toastNotification");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

// ==========================================
// 2. KATALOGNI CHIZISH VA FILTRLASH
// ==========================================
const carsGrid = document.getElementById("carsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderCars(filter = "all") {
  if (!carsGrid) return;
  const list = filter === "all"
    ? CARS_CATALOG
    : CARS_CATALOG.filter((car) => car.category === filter);

  carsGrid.innerHTML = list
    .map(
      (car) => `
      <article class="car-card">
        <div class="car-img-wrap">
          <img src="${car.image}" alt="${car.name}" loading="lazy" />
          <span class="car-badge">${car.badge}</span>
        </div>
        <div class="car-body">
          <div class="car-title-row">
            <h3>${car.name}</h3>
            <span class="car-price">${formatPrice(car.price)}</span>
          </div>
          <div class="car-specs">
            <div class="spec-pill">
              <span class="spec-pill-top">${SVG_ICONS.speed} ${car.accelTime}s</span>
              <span>0–100 km/h</span>
            </div>
            <div class="spec-pill">
              <span class="spec-pill-top">${SVG_ICONS.battery} ${car.range}</span>
              <span>Zaxira</span>
            </div>
            <div class="spec-pill">
              <span class="spec-pill-top">${SVG_ICONS.bolt} ${car.topSpeed}</span>
              <span>Max km/h</span>
            </div>
          </div>
          <div class="car-actions">
            <button type="button" class="btn btn-outline-dark btn-sm" data-drive-car="${car.id}">
              ${SVG_ICONS.play}
              <span>Yurish (100+)</span>
            </button>
            <button type="button" class="btn btn-dark btn-sm" data-add-cart="${car.id}">
              ${SVG_ICONS.cart}
              <span>Korzinaga</span>
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCars(btn.dataset.filter || "all");
  });
});

renderCars("all");

// ==========================================
// 3. KORZINA (CART) LOGIKASI
// ==========================================
let cart = [];
try {
  const saved = localStorage.getItem("avatr_cart");
  if (saved) cart = JSON.parse(saved);
} catch {
  cart = [];
}

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsList = document.getElementById("cartItemsList");
const cartTotalPrice = document.getElementById("cartTotalPrice");
const cartBadge = document.getElementById("cartBadge");
const checkoutBtn = document.getElementById("checkoutBtn");
const cartCheckoutFeedback = document.getElementById("cartCheckoutFeedback");

function saveCart() {
  try {
    localStorage.setItem("avatr_cart", JSON.stringify(cart));
  } catch {
    // Storage cheklansa ham xato chiqarmaydi
  }
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalMoney = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartBadge) cartBadge.textContent = String(totalCount);
  if (cartTotalPrice) cartTotalPrice.textContent = formatPrice(totalMoney);

  if (!cartItemsList) return;

  if (cart.length === 0) {
    cartItemsList.innerHTML = `<p class="cart-empty">Korzinangiz hozircha bo‘sh. Katalogdan mashina tanlang.</p>`;
    return;
  }

  cartItemsList.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="cart-item-controls">
            <button type="button" class="qty-btn" data-qty-minus="${item.id}" aria-label="Kamaytirish">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-plus="${item.id}" aria-label="Oshirish">+</button>
            <button type="button" class="remove-item-btn" data-remove-item="${item.id}" aria-label="O‘chirish">
              ${SVG_ICONS.trash}
            </button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function addToCart(carId) {
  const car = CARS_CATALOG.find((c) => c.id === carId);
  if (!car) return;

  const existing = cart.find((item) => item.id === carId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: car.id,
      name: car.name,
      price: car.price,
      image: car.image,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`${car.name} korzinaga qo‘shildi`);
}

function openCart() {
  if (cartDrawer) {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }
  if (cartBackdrop) cartBackdrop.hidden = false;
  if (cartCheckoutFeedback) cartCheckoutFeedback.textContent = "";
}

function closeCart() {
  if (cartDrawer) {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }
  if (cartBackdrop) cartBackdrop.hidden = true;
}

if (openCartBtn) openCartBtn.addEventListener("click", openCart);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);

if (cartItemsList) {
  cartItemsList.addEventListener("click", (e) => {
    const plusBtn = e.target.closest("[data-qty-plus]");
    const minusBtn = e.target.closest("[data-qty-minus]");
    const removeBtn = e.target.closest("[data-remove-item]");

    if (plusBtn) {
      const item = cart.find((i) => i.id === plusBtn.dataset.qtyPlus);
      if (item) item.qty += 1;
    } else if (minusBtn) {
      const id = minusBtn.dataset.qtyMinus;
      const item = cart.find((i) => i.id === id);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
      }
    } else if (removeBtn) {
      const id = removeBtn.dataset.removeItem;
      cart = cart.filter((i) => i.id !== id);
    } else {
      return;
    }

    saveCart();
    updateCartUI();
  });
}

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      if (cartCheckoutFeedback) {
        cartCheckoutFeedback.textContent = "Avval korzinaga mashina qo‘shing.";
      }
      return;
    }
    cart = [];
    saveCart();
    updateCartUI();
    if (cartCheckoutFeedback) {
      cartCheckoutFeedback.textContent = "Buyurtmangiz qabul qilindi! Menejer tez orada bog‘lanadi.";
    }
  });
}

updateCartUI();

// ==========================================
// 4. MASHINA YURISH SIMULYATORI (0 -> 100+ km/soat)
// ==========================================
const driveSimModal = document.getElementById("driveSimModal");
const closeDriveSimBtn = document.getElementById("closeDriveSimBtn");
const driveCarTitle = document.getElementById("driveCarTitle");
const driveCarSpecs = document.getElementById("driveCarSpecs");
const liveSpeedValue = document.getElementById("liveSpeedValue");
const liveTimerValue = document.getElementById("liveTimerValue");
const driveStatusLabel = document.getElementById("driveStatusLabel");
const roadTrack = document.querySelector(".road-track");
const movingCarWrapper = document.getElementById("movingCarWrapper");
const movingCarImg = document.getElementById("movingCarImg");
const startDriveBtn = document.getElementById("startDriveBtn");
const resetDriveBtn = document.getElementById("resetDriveBtn");

let selectedDriveCar = CARS_CATALOG[0];
let driveAnimationId = null;

function resetDriveSimulation() {
  if (driveAnimationId) {
    cancelAnimationFrame(driveAnimationId);
    driveAnimationId = null;
  }
  if (roadTrack) roadTrack.classList.remove("running");
  if (movingCarWrapper) movingCarWrapper.style.left = "16px";
  if (liveSpeedValue) liveSpeedValue.textContent = "0";
  if (liveTimerValue) liveTimerValue.textContent = "0.0";
  if (driveStatusLabel) driveStatusLabel.textContent = "Tayyor";
}

function openDriveSimulator(carId) {
  const car = CARS_CATALOG.find((c) => c.id === carId);
  if (!car || !driveSimModal) return;

  selectedDriveCar = car;
  if (driveCarTitle) driveCarTitle.textContent = car.name;
  if (driveCarSpecs) {
    driveCarSpecs.textContent = `0–100 km/soat: ${car.accelTime} soniya • Quvvat: ${car.power} • Max: ${car.topSpeed} km/soat`;
  }
  if (movingCarImg) {
    movingCarImg.src = car.image;
    movingCarImg.alt = car.name;
  }

  resetDriveSimulation();
  driveSimModal.hidden = false;
}

function closeDriveSimulator() {
  resetDriveSimulation();
  if (driveSimModal) driveSimModal.hidden = true;
}

function runCarAcceleration() {
  if (!roadTrack || !movingCarWrapper) return;
  resetDriveSimulation();

  roadTrack.classList.add("running");
  if (driveStatusLabel) driveStatusLabel.textContent = "Tezlanmoqda...";

  const targetSpeed = 105; // 100 km/soatdan yuqori (100+)
  const totalDurationMs = selectedDriveCar.accelTime * 1000;
  const startTime = performance.now();

  function frame(now) {
    const elapsedMs = now - startTime;
    const progress = Math.min(elapsedMs / totalDurationMs, 1);

    const currentSpeed = Math.round(progress * targetSpeed);
    const currentSec = (elapsedMs / 1000).toFixed(1);

    if (liveSpeedValue) liveSpeedValue.textContent = String(currentSpeed);
    if (liveTimerValue) liveTimerValue.textContent = currentSec;

    const maxLeft = Math.max(16, roadTrack.clientWidth - movingCarWrapper.offsetWidth - 20);
    const currentLeft = 16 + progress * (maxLeft - 16);
    movingCarWrapper.style.left = `${currentLeft}px`;

    if (progress < 1) {
      driveAnimationId = requestAnimationFrame(frame);
    } else {
      roadTrack.classList.remove("running");
      if (driveStatusLabel) driveStatusLabel.textContent = "100+ km/soatga yetdi!";
      driveAnimationId = null;
    }
  }

  driveAnimationId = requestAnimationFrame(frame);
}

if (startDriveBtn) startDriveBtn.addEventListener("click", runCarAcceleration);
if (resetDriveBtn) resetDriveBtn.addEventListener("click", resetDriveSimulation);
if (closeDriveSimBtn) closeDriveSimBtn.addEventListener("click", closeDriveSimulator);
if (driveSimModal) {
  driveSimModal.addEventListener("click", (e) => {
    if (e.target === driveSimModal) closeDriveSimulator();
  });
}

if (carsGrid) {
  carsGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    const driveBtn = e.target.closest("[data-drive-car]");

    if (addBtn) {
      addToCart(addBtn.dataset.addCart);
    } else if (driveBtn) {
      openDriveSimulator(driveBtn.dataset.driveCar);
    }
  });
}

// ==========================================
// 5. MOBIL MENYU VA STATISTIKA ANIMATSIYASI
// ==========================================
const burgerBtn = document.getElementById("burgerBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (burgerBtn && mobileMenu) {
  burgerBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      burgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

const statNumbers = document.querySelectorAll(".stat-number");
let statsAnimated = false;

function animateStats() {
  if (statsAnimated) return;
  statsAnimated = true;

  statNumbers.forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const current = Math.round(progress * target);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  });
}

const statsSection = document.querySelector(".stats-section");
if (statsSection) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStats();
          statsObserver.disconnect();
        }
      });
    },
    { threshold: 0.25 }
  );
  statsObserver.observe(statsSection);
}

// ==========================================
// 6. O'RTADAGI VIDEO: AVTOMATIK TANAFFUS + QAYTA AYLANISH
// ==========================================
const videoEl = document.getElementById("avatrFilm");
const videoStatusDot = document.getElementById("videoStatusDot");
const videoStatusText = document.getElementById("videoStatusText");
const videoPauseOverlay = document.getElementById("videoPauseOverlay");
const pauseCountdownEl = document.getElementById("pauseCountdown");
const videoToggleBtn = document.getElementById("videoToggleBtn");
const videoReplayBtn = document.getElementById("videoReplayBtn");

const PAUSE_DURATION_MS = 4000; // 4 soniya tanaffus
let pauseTimeoutId = null;
let countdownIntervalId = null;
let isWaitingForRestart = false;

function clearPauseTimers() {
  if (pauseTimeoutId) {
    clearTimeout(pauseTimeoutId);
    pauseTimeoutId = null;
  }
  if (countdownIntervalId) {
    clearInterval(countdownIntervalId);
    countdownIntervalId = null;
  }
}

function setVideoUI(stateText, isPausedState) {
  if (videoStatusText) videoStatusText.textContent = stateText;
  if (videoStatusDot) {
    videoStatusDot.classList.toggle("paused", Boolean(isPausedState));
  }
}

async function startVideoCycle() {
  if (!videoEl) return;
  clearPauseTimers();
  isWaitingForRestart = false;
  if (videoPauseOverlay) videoPauseOverlay.hidden = true;
  videoEl.currentTime = 0;

  try {
    await videoEl.play();
    setVideoUI("Ijro etilmoqda", false);
  } catch {
    setVideoUI("To‘xtatilgan — Pauza / Davom etishni bosing", true);
  }
}

function scheduleTimedRestart() {
  if (!videoEl) return;
  clearPauseTimers();
  isWaitingForRestart = true;
  videoEl.pause();

  if (videoPauseOverlay) videoPauseOverlay.hidden = false;
  setVideoUI(`Tanaffus (${PAUSE_DURATION_MS / 1000}s)`, true);

  const endTime = Date.now() + PAUSE_DURATION_MS;

  function updateCountdown() {
    const remainingMs = Math.max(0, endTime - Date.now());
    if (pauseCountdownEl) {
      pauseCountdownEl.textContent = `${(remainingMs / 1000).toFixed(1)}s`;
    }
  }

  updateCountdown();
  countdownIntervalId = setInterval(updateCountdown, 100);

  pauseTimeoutId = setTimeout(() => {
    startVideoCycle();
  }, PAUSE_DURATION_MS);
}

if (videoEl) {
  videoEl.addEventListener("ended", scheduleTimedRestart);
  videoEl.addEventListener("canplay", () => {
    if (!isWaitingForRestart && videoEl.paused && videoStatusText?.textContent?.includes("To‘xtatilgan")) {
      startVideoCycle();
    }
  });
  startVideoCycle();
}

if (videoToggleBtn && videoEl) {
  videoToggleBtn.addEventListener("click", async () => {
    if (isWaitingForRestart) {
      startVideoCycle();
      return;
    }

    if (videoEl.paused) {
      try {
        await videoEl.play();
        setVideoUI("Ijro etilmoqda", false);
      } catch {
        setVideoUI("Ijro etib bo‘lmadi", true);
      }
    } else {
      videoEl.pause();
      setVideoUI("Qo‘lda to‘xtatildi", true);
    }
  });
}

if (videoReplayBtn) {
  videoReplayBtn.addEventListener("click", startVideoCycle);
}

// ==========================================
// 7. SLAYDER (CAROUSEL) VA INFO MODALLAR
// ==========================================
const track = document.getElementById("carouselTrack");
const slides = track ? Array.from(track.children) : [];
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");
const dots = Array.from(document.querySelectorAll("#carouselDots .dot"));
const slideCaption = document.getElementById("slideCaption");

let currentSlide = 0;

function goToSlide(index) {
  if (!track || slides.length === 0) return;
  currentSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });

  const activeImg = slides[currentSlide].querySelector("img");
  if (activeImg && slideCaption) {
    const title = activeImg.dataset.title || activeImg.alt;
    const sub = activeImg.dataset.sub || "";
    slideCaption.textContent = sub ? `${title} • ${sub}` : title;
  }
}

if (prevSlideBtn) prevSlideBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
if (nextSlideBtn) nextSlideBtn.addEventListener("click", () => goToSlide(currentSlide + 1));
dots.forEach((dot) => {
  dot.addEventListener("click", () => goToSlide(Number(dot.dataset.slide)));
});

const modal = document.getElementById("infoModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalForm = document.getElementById("modalForm");
const modalFeedback = document.getElementById("modalFeedback");

const modalPresets = {
  "test-drive": {
    tag: "TEST DRIVE",
    title: "Test Drive ga yozilish",
    desc: "Ismingiz va telefon raqamingizni qoldiring, mutaxassisimiz bog‘lanadi."
  },
  interior: {
    tag: "INTERIOR",
    title: "The Future Of Luxury is Electric",
    desc: "Salon ko‘rigi va jihozlar ro‘yxati bo‘yicha ma'lumot oling."
  },
  tech: {
    tag: "INTELLIGENCE",
    title: "Power That Thinks Ahead",
    desc: "Aqlli haydash yordamchisi va tezkor quvvatlash tizimi haqida batafsil."
  }
};

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = modalPresets[btn.dataset.openModal] || modalPresets["test-drive"];
    if (modalTag) modalTag.textContent = preset.tag;
    if (modalTitle) modalTitle.textContent = preset.title;
    if (modalDesc) modalDesc.textContent = preset.desc;
    if (modalFeedback) modalFeedback.textContent = "";
    if (modal) modal.hidden = false;
  });
});

function closeModal() {
  if (modal) modal.hidden = true;
}

if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modal && !modal.hidden) closeModal();
    if (driveSimModal && !driveSimModal.hidden) closeDriveSimulator();
    closeCart();
  }
});

if (modalForm) {
  modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (modalFeedback) {
      modalFeedback.textContent = "So‘rovingiz yuborildi! Tez orada aloqaga chiqamiz.";
    }
    modalForm.reset();
  });
}

const newsletterForm = document.getElementById("newsletterForm");
const newsletterFeedback = document.getElementById("newsletterFeedback");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (newsletterFeedback) {
      newsletterFeedback.textContent = "Obuna muvaffaqiyatli rasmiylashtirildi.";
    }
    newsletterForm.reset();
  });
}