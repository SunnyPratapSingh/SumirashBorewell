// ======================================================
// MAIN.JS – CLEAN, RESPONSIVE & SAFE
// ======================================================

document.addEventListener("DOMContentLoaded", function () {

  /* =============================
     FADE-UP SCROLL ANIMATION
  ============================== */
  const fadeElements = document.querySelectorAll(".fade-up");

  if ("IntersectionObserver" in window) {
    const fadeObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    fadeElements.forEach(el => fadeObserver.observe(el));
  } else {
    fadeElements.forEach(el => el.classList.add("show"));
  }

  /* =============================
     NAVBAR SHADOW ON SCROLL
  ============================== */
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("navbar-shadow");
    } else {
      navbar.classList.remove("navbar-shadow");
    }
  });

  /* =============================
     HAMBURGER MENU (FIXED)
  ============================== */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    function openMenu() {
      navLinks.classList.add("active");
      menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      document.body.style.overflow = "hidden";
    }

    function closeMenu() {
      navLinks.classList.remove("active");
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      document.body.style.overflow = "";
    }

    // Toggle menu
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      navLinks.classList.contains("active") ? closeMenu() : openMenu();
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", function () {
        closeMenu();
      });
    });

    // Close when clicking outside
    document.addEventListener("click", function (e) {
      if (
        navLinks.classList.contains("active") &&
        !navLinks.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        closeMenu();
      }
    });

    // Close on ESC key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* =============================
     SMOOTH SCROLL (SAFE)
  ============================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }
    });
  });

});


