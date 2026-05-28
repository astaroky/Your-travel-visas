gsap.registerPlugin(ScrollTrigger);

/* =========================
   DEFAULTS
========================= */

gsap.defaults({
  ease: "power3.out",
  duration: 1
});

/* =========================
   NAVBAR
========================= */

const navTl = gsap.timeline();

navTl
.from(".logo", {
  y: -8,
  opacity: 1,
  duration: 0.8
})

.from("nav a", {
  y: -30,
  opacity: 0,
  stagger: 0.08
}, "-=0.5")

.from(".nav-btn", {
  scale: 0.7,
  opacity: 0
}, "-=0.4");

/* =========================
   HERO
========================= */

const heroTl = gsap.timeline({
  delay: 0.2
});

heroTl
.from(".hero-content .tag", {
  y: 40,
  opacity: 0
})

.from(".hero-content h1", {
  y: 80,
  opacity: 0,
  duration: 1.2
}, "-=0.5")

.from(".hero-content p", {
  y: 40,
  opacity: 0
}, "-=0.7")

.from(".hero-buttons a", {
  y: 30,
  opacity: 0,
  stagger: 0.15
}, "-=0.6");

/* =========================
   FLOATING CARDS
========================= */

gsap.to(".card1", {
  y: -18,
  duration: 3,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

gsap.to(".card2", {
  y: -28,
  duration: 4,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

gsap.to(".card3", {
  y: -22,
  duration: 5,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

/* =========================
   COUNTERS
========================= */

gsap.utils.toArray(".counter").forEach(counter => {

  const target = +counter.dataset.target;

  gsap.fromTo(counter,
    {
      innerText: 0
    },
    {
      innerText: target,
      duration: 2.5,
      ease: "power1.out",

      snap: {
        innerText: 1
      },

      scrollTrigger: {
        trigger: counter,
        start: "top 85%",
        once: true
      },

      onUpdate: function () {
        counter.innerText = Math.floor(counter.innerText);
      }
    }
  );

});

/* =========================
   SERVICE CARDS
========================= */

gsap.utils.toArray(".service-card").forEach((card, i) => {

  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 88%",
      toggleActions: "play none none none"
    },

    y: 60,
    opacity: 0,
    duration: 0.9,
    delay: i * 0.05
  });

});

/* =========================
   PROCESS STEPS
========================= */

gsap.utils.toArray(".step").forEach((step, i) => {

  gsap.from(step, {
    scrollTrigger: {
      trigger: step,
      start: "top 88%"
    },

    y: 60,
    scale: 0.92,
    opacity: 0,
    duration: 1,
    delay: i * 0.08
  });

});

/* =========================
   COUNTRIES
========================= */

gsap.from(".country-wrapper span", {
  scrollTrigger: {
    trigger: ".countries",
    start: "top 80%"
  },

  opacity: 0,
  y: 40,

  stagger: {
    each: 0.08,
    from: "center"
  },

  duration: 0.8
});

/* =========================
   ABOUT SECTION
========================= */

gsap.from(".about-left", {
  scrollTrigger: {
    trigger: ".about",
    start: "top 80%"
  },

  x: -80,
  opacity: 0,
  duration: 1.1
});

gsap.from(".about-right", {
  scrollTrigger: {
    trigger: ".about",
    start: "top 80%"
  },

  x: 80,
  opacity: 0,
  duration: 1.1
});

/* =========================
   CONTACT
========================= */

gsap.from(".contact-box", {
  scrollTrigger: {
    trigger: ".contact",
    start: "top 82%"
  },

  y: 80,
  opacity: 0,
  duration: 1
});

/* =========================
   PARALLAX HERO BG
========================= */

gsap.to(".hero-bg", {
  yPercent: 15,
  ease: "none",

  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});

/* =========================
   FADE UP GLOBAL
========================= */

gsap.utils.toArray(".fade-up").forEach(item => {

  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: "top 90%"
    },

    y: 50,
    opacity: 0,
    duration: 1
  });

});

/* =========================
   REFRESH
========================= */

ScrollTrigger.refresh();
