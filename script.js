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