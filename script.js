// ==============================
// MENU MOBILE
// ==============================
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
  });
}

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});

// ==============================
// BOUTON RETOUR EN HAUT
// ==============================
const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// ==============================
// SLIDER HORIZONTAL DES PROJETS
// ==============================
const projectsSlider = document.getElementById("projects-slider");
const projectsLeft = document.getElementById("projects-left");
const projectsRight = document.getElementById("projects-right");

if (projectsSlider && projectsLeft && projectsRight) {
  const scrollAmount = 380;

  projectsLeft.addEventListener("click", () => {
    projectsSlider.scrollBy({
      left: -scrollAmount,
      behavior: "smooth"
    });
  });

  projectsRight.addEventListener("click", () => {
    projectsSlider.scrollBy({
      left: scrollAmount,
      behavior: "smooth"
    });
  });
}

// ==============================
// FILTRAGE DES PROJETS
// ==============================
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    projectCards.forEach((card) => {
      const categories = card.getAttribute("data-category");

      if (filter === "all" || categories.includes(filter)) {
        card.style.display = "flex";
        card.style.opacity = "1";
        card.style.pointerEvents = "auto";
      } else {
        card.style.display = "none";
      }
    });

    if (projectsSlider) {
      projectsSlider.scrollTo({
        left: 0,
        behavior: "smooth"
      });
    }
  });
});

// ==============================
// MODALE DES PROJETS
// ==============================
const projectButtons = document.querySelectorAll(".project-btn");
const modal = document.getElementById("project-modal");
const closeModal = document.getElementById("close-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");

const projectDetails = {
  1: {
    title: "CarboneIUT",
    description:
      "CarboneIUT est une application développée pour estimer l’empreinte carbone hebdomadaire d’un utilisateur selon ses habitudes de transport et d’alimentation. Le projet met en avant la structuration du code Java, la séparation des responsabilités, la logique de calcul et l’utilisation de tests pour vérifier les comportements attendus."
  },
  2: {
    title: "SAE S3 - Gestion de groupes",
    description:
      "Ce projet consiste à gérer des étudiants, leurs groupes, leurs notes, leurs covoiturages et plusieurs contraintes métier. L’application combine interface, base de données et logique métier. Le but est d’avoir une solution cohérente, robuste et exploitable dans un cadre académique."
  },
  3: {
    title: "Portfolio personnel",
    description:
      "Ce portfolio a pour objectif de présenter un profil développeur de manière claire, moderne et responsive. Il permet d’afficher les projets, les compétences, une présentation personnelle et des moyens de contact. Le tout est pensé pour être simple à maintenir et agréable à parcourir."
  },
  4: {
    title: "Algo Visualizer",
    description:
      "Algo Visualizer est une interface conçue pour mieux comprendre le fonctionnement d’algorithmes classiques comme les tris ou certains parcours de graphes. Le but n’est pas juste d’afficher du code, mais de rendre visible la logique étape par étape."
  },
  5: {
    title: "Dashboard Data",
    description:
      "Ce projet de tableau de bord permet de présenter des données sous forme lisible et dynamique. Il intègre des composants visuels, des indicateurs et des filtres pour améliorer l’analyse. L’objectif est d’allier clarté visuelle et utilité pratique."
  },
  6: {
    title: "API de gestion",
    description:
      "Cette API a été pensée pour structurer la gestion de données entre une interface et une base de données. Elle permet de centraliser la logique serveur, les validations, la manipulation des ressources et les échanges entre différentes parties d’une application."
  }
};

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const projectId = button.getAttribute("data-project");
    const project = projectDetails[projectId];

    if (project && modal && modalTitle && modalDescription) {
      modalTitle.textContent = project.title;
      modalDescription.textContent = project.description;
      modal.classList.add("show");
    }
  });
});

if (closeModal && modal) {
  closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal) {
    modal.classList.remove("show");
  }
});