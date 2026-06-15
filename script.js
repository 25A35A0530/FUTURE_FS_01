/* ==========================
   TYPING ANIMATION
========================== */

const roles = [
  "Full Stack Developer",
  "React Developer",
  "Django Developer",
  "Problem Solver",
  "Tech Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let currentRole = "";
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

  currentRole = roles[roleIndex];

  if (!isDeleting) {

    typingElement.textContent =
      currentRole.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentRole.length) {

      isDeleting = true;

      setTimeout(typeEffect, 1500);

      return;
    }

  } else {

    typingElement.textContent =
      currentRole.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {

      isDeleting = false;

      roleIndex++;

      if (roleIndex === roles.length) {
        roleIndex = 0;
      }
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 120);
}

typeEffect();


/* ==========================
   SCROLL REVEAL
========================== */

function revealElements() {

  const reveals =
    document.querySelectorAll(
      ".glass-card, .project-card, .profile-card, .stat-card, .skill-box"
    );

  reveals.forEach((element) => {

    const windowHeight =
      window.innerHeight;

    const revealTop =
      element.getBoundingClientRect().top;

    const revealPoint = 100;

    if (revealTop < windowHeight - revealPoint) {

      element.classList.add("active");

    }

  });

}

window.addEventListener(
  "scroll",
  revealElements
);

revealElements();


/* ==========================
   PARTICLES BACKGROUND
========================== */

particlesJS("particles-js", {

  particles: {

    number: {
      value: 70,
      density: {
        enable: true,
        value_area: 900
      }
    },

    color: {
      value: "#38BDF8"
    },

    shape: {
      type: "circle"
    },

    opacity: {
      value: 0.4
    },

    size: {
      value: 3
    },

    line_linked: {
      enable: true,
      distance: 150,
      color: "#38BDF8",
      opacity: 0.3,
      width: 1
    },

    move: {
      enable: true,
      speed: 2
    }

  },

  interactivity: {

    detect_on: "canvas",

    events: {

      onhover: {
        enable: true,
        mode: "grab"
      },

      onclick: {
        enable: true,
        mode: "push"
      }

    },

    modes: {

      grab: {
        distance: 180,
        line_linked: {
          opacity: 0.8
        }
      },

      push: {
        particles_nb: 4
      }

    }

  },

  retina_detect: true

});


/* ==========================
   NAVBAR SHADOW ON SCROLL
========================== */

window.addEventListener("scroll", () => {

  const navbar =
    document.querySelector(".custom-navbar");

  if (window.scrollY > 50) {

    navbar.style.boxShadow =
      "0 5px 20px rgba(56,189,248,.25)";

  } else {

    navbar.style.boxShadow = "none";

  }

});


/* ==========================
   ACTIVE NAV LINK
========================== */

const sections =
  document.querySelectorAll("section");

const navLinks =
  document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop =
      section.offsetTop - 150;

    const sectionHeight =
      section.clientHeight;

    if (
      pageYOffset >= sectionTop
    ) {
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach((link) => {

    link.classList.remove("active-link");

    if (
      link.getAttribute("href")
      === "#" + current
    ) {

      link.classList.add("active-link");

    }

  });

});