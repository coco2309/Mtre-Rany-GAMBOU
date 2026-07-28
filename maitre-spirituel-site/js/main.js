// js/main.js
gsap.registerPlugin(ScrollTrigger);

// 1. Animations En-têtes de pages (.gsap-title & .gsap-sub)
if (document.querySelector('.gsap-title')) {
  gsap.from('.gsap-title', {
    duration: 1,
    y: -30,
    opacity: 0,
    ease: 'power3.out'
  });
}

if (document.querySelector('.gsap-sub')) {
  gsap.from('.gsap-sub', {
    duration: 1,
    y: 20,
    opacity: 0,
    delay: 0.2,
    ease: 'power3.out'
  });
}

// 2. Animations Hero (Index)
if (document.querySelector('.gsap-hero-title')) {
  gsap.from('.gsap-hero-title', { duration: 1.2, y: 50, opacity: 0, ease: 'power3.out' });
  gsap.from('.gsap-hero-text', { duration: 1.2, y: 30, opacity: 0, delay: 0.3, ease: 'power3.out' });
  gsap.from('.gsap-hero-btn', { duration: 1, y: 20, opacity: 0, delay: 0.6, ease: 'power3.out' });
  gsap.from('.gsap-hero-img', { duration: 1.5, scale: 0.8, opacity: 0, delay: 0.4, ease: 'back.out(1.7)' });
}

// 3. Animation au Scroll pour les Cartes (.gsap-card et .gsap-service)
gsap.utils.toArray('.gsap-card, .gsap-service').forEach((card) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 85%'
    },
    duration: 0.8,
    y: 40,
    opacity: 0,
    ease: 'power2.out'
  });
});

// 4. Animation des sections informatives (.gsap-section)
gsap.utils.toArray('.gsap-section').forEach((sec) => {
  gsap.from(sec, {
    scrollTrigger: {
      trigger: sec,
      start: 'top 80%'
    },
    duration: 1,
    opacity: 0,
    y: 30,
    ease: 'power2.out'
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.getElementById("burger-btn");
  const navLinks = document.getElementById("nav-links");

  // Vérification de la présence des éléments
  if (burgerBtn && navLinks) {
    burgerBtn.addEventListener("click", () => {
      // Alterne la classe 'active' sur le menu nav et sur le bouton burger
      navLinks.classList.toggle("active");
      burgerBtn.classList.toggle("active");

      // Change l'icône entre les 3 barres et la croix (X)
      const icon = burgerBtn.querySelector("i");
      if (icon) {
        if (navLinks.classList.contains("active")) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-xmark");
        } else {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      }
    });

    // Fermer le menu si l'utilisateur clique sur un lien
    document.querySelectorAll("#nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        burgerBtn.classList.remove("active");
        const icon = burgerBtn.querySelector("i");
        if (icon) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      });
    });
  }

  // Animation GSAP douce pour le chargement des cartes
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from("section", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
    });
  }
});