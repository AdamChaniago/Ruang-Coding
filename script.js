 const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navMenu = document.getElementById("navMenu");
    const navOverlay = document.getElementById("navOverlay");

    function toggleMenu() {
      navMenu.classList.toggle("active");
      navOverlay.classList.toggle("active");
    }

    function closeMenu() {
      navMenu.classList.remove("active");
      navOverlay.classList.remove("active");
    }

    hamburgerBtn.addEventListener("click", toggleMenu);
    navOverlay.addEventListener("click", closeMenu);

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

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