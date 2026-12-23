//HAMBURGER MENU

const hamburgerBtn = document.getElementById("hamburgerBtn");
const navMenu = document.getElementById("navMenu");
const navOverlay = document.getElementById("navOverlay");

function toggleMenu() {
  if (!navMenu || !navOverlay) return;
  navMenu.classList.toggle("active");
  navOverlay.classList.toggle("active");
}

function closeMenu() {
  if (!navMenu || !navOverlay) return;
  navMenu.classList.remove("active");
  navOverlay.classList.remove("active");
}

if (hamburgerBtn) {
  hamburgerBtn.addEventListener("click", toggleMenu);
}

if (navOverlay) {
  navOverlay.addEventListener("click", closeMenu);
}

if (navMenu) {
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

 // PENCARIAN   

const searchBtn = document.getElementById("searchBtn");
const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");
const closeSearchBtn = document.getElementById("closeSearchBtn");

function openSearch() {
  if (!searchBar || !searchInput) return;
  searchBar.classList.add("is-open");
  searchBar.setAttribute("aria-hidden", "false");
  searchInput.focus();
}

function closeSearch() {
  if (!searchBar || !searchInput) return;
  searchBar.classList.remove("is-open");
  searchBar.setAttribute("aria-hidden", "true");
  searchInput.value = "";
}

if (searchBtn && searchBar) {
  searchBtn.addEventListener("click", () => {
    const isOpen = searchBar.classList.contains("is-open");
    if (isOpen) {
      closeSearch();
    } else {
      openSearch();
    }
  });
}

if (closeSearchBtn) {
  closeSearchBtn.addEventListener("click", closeSearch);
}

if (searchInput) {
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSearch();
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const keyword = searchInput.value.trim().toLowerCase();
      if (!keyword) return;

      // Arahkan ke section yang paling sesuai dengan kata kunci
      if (keyword.includes("harga") || keyword.includes("paket") || keyword.includes("beli")) {
        document.getElementById("paket")?.scrollIntoView({ behavior: "smooth" });
      } else if (keyword.includes("fitur") || keyword.includes("kelas") || keyword.includes("materi")) {
        document.getElementById("fitur")?.scrollIntoView({ behavior: "smooth" });
      } else {
        document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
}

// MobileSearch

const mobileSearchBtn = document.getElementById("mobileSearchBtn");

if (mobileSearchBtn) {
  mobileSearchBtn.addEventListener("click", () => {
    closeMenu();
    setTimeout (() => {
      openSearch();
    }, 150);
  });
}

// LOGIKA HALAMAN LOGIN & DAFTAR
const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const switchText = document.getElementById("switchText");
const switchModeBtn = document.getElementById("switchModeBtn");
const passwordInput = document.getElementById("password");
const emailInput = document.getElementById("email");

let isRegisterMode = false;

function applyAuthMode(register) {
  isRegisterMode = register;
  if (!authTitle || !authSubtitle || !authSubmitBtn || !switchText || !switchModeBtn) return;

  if (isRegisterMode) {
    authTitle.textContent = "Daftar";
    authSubtitle.textContent = "Buat akun baru untuk mulai belajar di Ruang Coding";
    authSubmitBtn.textContent = "Buat Akun";
    switchText.textContent = "Sudah punya akun?";
    switchModeBtn.textContent = "Masuk di sini";
    if (passwordInput) passwordInput.setAttribute("autocomplete", "new-password");
  } else {
    authTitle.textContent = "Masuk";
    authSubtitle.textContent = "Masuk ke akun Ruang Coding kamu";
    authSubmitBtn.textContent = "Masuk";
    switchText.textContent = "Belum punya akun?";
    switchModeBtn.textContent = "Daftar di sini";
    if (passwordInput) passwordInput.setAttribute("autocomplete", "current-password");
  }
}

function showAuthMessage(message) {
  if (!authForm) return;
  let feedbackEl = document.getElementById("authFeedback");
  if (!feedbackEl) {
    feedbackEl = document.createElement("div");
    feedbackEl.id = "authFeedback";
    feedbackEl.className = "auth-feedback";
    authForm.insertAdjacentElement("afterend", feedbackEl);
  }
  feedbackEl.textContent = message;
}

if (switchModeBtn) {
  const params = new URLSearchParams(window.location.search);
  applyAuthMode(params.get("mode") === "register");

  switchModeBtn.addEventListener("click", () => {
    applyAuthMode(!isRegisterMode);
  });
}

if (authForm) {
  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailVal = emailInput ? emailInput.value.trim() : "";
    if (!emailVal) return;

    showAuthMessage(
      isRegisterMode
        ? `Mode pratinjau: form pendaftaran untuk ${emailVal} siap dihubungkan ke backend/autentikasi.`
        : `Mode pratinjau: form masuk untuk ${emailVal} siap dihubungkan ke backend/autentikasi.`
    );
  });
}

["googleLoginBtn", "facebookLoginBtn", "githubLoginBtn"].forEach((btnId) => {
  const socialBtn = document.getElementById(btnId);
  if (socialBtn) {
    socialBtn.addEventListener("click", () => {
      showAuthMessage("Tombol login sosial sudah aktif di UI; integrasi OAuth/backend bisa ditambahkan berikutnya.");
    });
  }
});

// PASWORD

const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const togglePasswordIcon = document.getElementById("togglePasswordIcon");
const forgotPasswordBtn = document.getElementById("forgotPasswordBtn");

if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.setAttribute("aria-pressed", String(isHidden));
    togglePasswordBtn.setAttribute(
      "aria-label",
      isHidden ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
    );

    if (togglePasswordIcon) {
      togglePasswordIcon.classList.toggle("fa-eye", !isHidden);
      togglePasswordIcon.classList.toggle("fa-eye-slash", isHidden);
    }
  });
}

if (forgotPasswordBtn) {
  forgotPasswordBtn.addEventListener("click", () => {
    const emailVal = emailInput ? emailInput.value.trim() : "";
    showAuthMessage(
      emailVal
        ? `Instruksi reset kata sandi untuk ${emailVal} siap dikirim saat fitur backend/email aktif.`
        : "Masukkan alamat email terlebih dahulu di kolom Email, lalu klik Lupa kata sandi?."
    );
  });
}

// PELAJARAN HTML

const learningCards = document.querySelectorAll(".learning-card");
const featureCards = document.querySelectorAll(".feature-card[data-target]");
const learningDetail = document.getElementById("learningDetail");

const materiRingkasan = [
  "01 — HTML Dasar: Struktur halaman, heading, paragraf, link, tombol, dan semantik.",
  "02 — CSS Layout & Posisi: Box model, flex, inline-flex, position, z-index, dan media query.",
  "03 — JavaScript Dasar: Memilih elemen, event klik, manipulasi class, dan logika dasar."
];

learningCards.forEach((card, index) => {
  card.addEventListener("click", () => {
    learningCards.forEach((item) => item.classList.remove("is-active"));
    card.classList.add("is-active");

    if (learningDetail && materiRingkasan[index]) {
      learningDetail.textContent = materiRingkasan[index];
    }
  });
});

featureCards.forEach((card) => {
  card.addEventListener("click", () => {
    const targetUrl = card.dataset.target?.trim();
    if (targetUrl) {
      window.location.href = targetUrl;
    }
  });
});

// PRAKTIK CODING

const practiceCards = document.querySelectorAll("#practiceList .learning-card");
const practiceDetailBox = document.getElementById("practiceDetail");

if (practiceCards.length && practiceDetailBox) {
  practiceCards.forEach((card) => {
    card.addEventListener("click", () => {
      practiceCards.forEach((item) => item.classList.remove("is-active"));
      card.classList.add("is-active");

      const detailText = card.dataset.detail || "";
      practiceDetailBox.innerHTML = `<p>${detailText}</p>`;
    });
  });
}