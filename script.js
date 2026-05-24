const projects = [
  {
    title: "Re-Lounge Cafe Mark",
    category: "Logo Identity",
    image: "./assets/images/work-01.png",
    orientation: "square",
    description: "A warm, minimal cafe symbol built around steam, cup geometry, and a friendly lounge recall.",
    tags: ["Logo", "Cafe", "Identity"]
  },
  {
    title: "Red Character Vector",
    category: "Illustration",
    image: "./assets/images/work-02.jpg",
    orientation: "square",
    description: "A crisp vector character study focused on bold shape language, clean edges, and expressive simplicity.",
    tags: ["Illustration", "Vector", "Character"]
  },
  {
    title: "The Modernisation Mandate",
    category: "Logo System",
    image: "./assets/images/work-03.png",
    orientation: "wide",
    description: "A technology conference identity system with a sharp M-mark, multi-format lockups, and digital-first clarity.",
    tags: ["Logo", "Conference", "System"]
  },
  {
    title: "Kashni Herbal Sunscreen",
    category: "Product Campaign",
    image: "./assets/images/work-04.jpg",
    orientation: "square",
    description: "A bold product advertisement mixing warm retail color, ingredient cues, and immediate shelf appeal.",
    tags: ["Packaging", "Ad", "Beauty"]
  },
  {
    title: "Healthy Delights",
    category: "Food Creative",
    image: "./assets/images/work-05.jpg",
    orientation: "square",
    description: "A bright restaurant creative designed for quick appetite appeal, offer clarity, and social placement.",
    tags: ["Food", "Social", "Campaign"]
  },
  {
    title: "Afghani Chicken Restaurant",
    category: "Restaurant Poster",
    image: "./assets/images/work-06.jpg",
    orientation: "vertical",
    description: "A dark, high-contrast food poster with cinematic dish lighting and clear ordering hierarchy.",
    tags: ["Poster", "Restaurant", "Print"]
  },
  {
    title: "Explore the World",
    category: "Travel Poster",
    image: "./assets/images/work-07.jpg",
    orientation: "wide",
    description: "A travel campaign visual built with simple illustration, promotional clarity, and friendly motion cues.",
    tags: ["Poster", "Travel", "Illustration"]
  },
  {
    title: "Leo Messi Sport Poster",
    category: "Sports Poster",
    image: "./assets/images/work-08.jpg",
    orientation: "vertical",
    description: "An editorial sports composition using scale, contrast, and layered subject rhythm for fan-focused impact.",
    tags: ["Poster", "Editorial", "Sports"]
  },
  {
    title: "Seejus Nutrition Creative",
    category: "Product Advertisement",
    image: "./assets/images/work-09.jpg",
    orientation: "square",
    description: "A health product communication piece balancing benefit callouts, product focus, and energetic color.",
    tags: ["Product", "Ad", "Health"]
  },
  {
    title: "Snekr Brand Identity",
    category: "Brand Identity",
    image: "./assets/images/work-10.jpg",
    orientation: "wide",
    description: "A premium sneaker identity direction with stark contrast, red accent systems, and confident brand attitude.",
    tags: ["Branding", "Sneaker", "Identity"]
  },
  {
    title: "Snekr Packaging Mockups",
    category: "Brand Mockup",
    image: "./assets/images/work-11.jpg",
    orientation: "wide",
    description: "Packaging and product mockups extending the Snekr system into a tangible retail environment.",
    tags: ["Mockup", "Packaging", "Brand"]
  },
  {
    title: "Snekr Footwear Mockups",
    category: "Product Mockup",
    image: "./assets/images/work-12.jpg",
    orientation: "wide",
    description: "Footwear presentation frames that keep product silhouettes clean, premium, and easy to compare.",
    tags: ["Mockup", "Footwear", "Product"]
  },
  {
    title: "Insitu Agritech Labels",
    category: "Packaging Design",
    image: "./assets/images/work-13.jpg",
    orientation: "wide",
    description: "Agritech bottle labels with fresh field imagery, product ordering, and practical retail readability.",
    tags: ["Packaging", "Label", "Agritech"]
  },
  {
    title: "Website Relaunched",
    category: "Launch Creative",
    image: "./assets/images/work-14.jpg",
    orientation: "vertical",
    description: "A vertical announcement creative with high-visibility color and simple launch messaging.",
    tags: ["Digital", "Launch", "Social"]
  },
  {
    title: "Conference Banner System",
    category: "Event Visual",
    image: "./assets/images/work-15.jpg",
    orientation: "wide",
    description: "A conference banner layout for Google for Business and Techcircle with clear event hierarchy.",
    tags: ["Event", "Banner", "Tech"]
  },
  {
    title: "Future-Ready Workplaces",
    category: "Tech Poster",
    image: "./assets/images/work-16.jpg",
    orientation: "vertical",
    description: "A vertical enterprise poster combining workplace imagery, partnership cues, and concise messaging.",
    tags: ["Poster", "Tech", "Enterprise"]
  },
  {
    title: "Balance Master Bottle",
    category: "Packaging Mockup",
    image: "./assets/images/work-17.jpg",
    orientation: "vertical",
    description: "A clean bottle mockup with soft color coding and label hierarchy for health-product positioning.",
    tags: ["Packaging", "Bottle", "Mockup"]
  },
  {
    title: "ITSM Automation Beyond IT",
    category: "Enterprise Poster",
    image: "./assets/images/work-18.jpg",
    orientation: "vertical",
    description: "A business workflow poster using digital iconography, depth, and a technical blue core for authority.",
    tags: ["Poster", "Automation", "Enterprise"]
  },
  {
    title: "AI-Ready by Design",
    category: "Cloud Campaign",
    image: "./assets/images/work-19.png",
    orientation: "vertical",
    description: "A cloud foundation creative built around calm atmosphere, tech messaging, and executive readability.",
    tags: ["Campaign", "Cloud", "AI"]
  },
  {
    title: "Midori Blend Product Set",
    category: "Brand Packaging",
    image: "./assets/images/work-20.png",
    orientation: "wide",
    description: "A serene product identity and jar mockup system using muted greens, natural cues, and calm shelf presence.",
    tags: ["Branding", "Packaging", "Product"]
  },
  {
    title: "Midori Blend Guidelines",
    category: "Identity System",
    image: "./assets/images/work-21.png",
    orientation: "wide",
    description: "A compact brand guide presenting logo, palette, typography, and icon construction for consistent rollout.",
    tags: ["Guidelines", "Identity", "System"]
  },
  {
    title: "Midori Blend Stationery",
    category: "Brand Collateral",
    image: "./assets/images/work-22.png",
    orientation: "vertical",
    description: "Brand stationery and packaging touchpoints staged with soft materials and a premium natural tone.",
    tags: ["Stationery", "Brand", "Mockup"]
  },
  {
    title: "Digital Banking Campaign",
    category: "Enterprise Ad",
    image: "./assets/images/work-23.png",
    orientation: "vertical",
    description: "A fintech campaign creative focused on speed, generative AI, and banking transformation messaging.",
    tags: ["Ad", "Fintech", "Enterprise"]
  },
  {
    title: "Balance Master Closeup",
    category: "Packaging Extension",
    image: "./assets/images/work-24.jpg",
    orientation: "vertical",
    description: "An alternate bottle view that reinforces the Balance Master packaging system with a clean product frame.",
    tags: ["Packaging", "Mockup", "Health"]
  },
  {
    title: "Building Display Mockup",
    category: "Environmental Design",
    image: "./assets/images/work-25.jpg",
    orientation: "vertical",
    description: "An exterior placement mockup showing how conference branding scales into public architectural space.",
    tags: ["OOH", "Event", "Mockup"]
  },
  {
    title: "Conference Pass Creative",
    category: "Event Collateral",
    image: "./assets/images/work-26.jpg",
    orientation: "vertical",
    description: "A speaker and QR-led event pass creative with a clear registration callout and confident event framing.",
    tags: ["Event", "Collateral", "Tech"]
  },
  {
    title: "Loo Cafe Lounge Poster",
    category: "Cafe Poster",
    image: "./assets/images/work-27.jpg",
    orientation: "vertical",
    description: "A warm coffee poster with casual cafe energy, large product focus, and compact promotional hierarchy.",
    tags: ["Poster", "Cafe", "Print"]
  }
];

const featuredIndexes = [0, 2, 3, 5, 9, 12, 14, 19, 20, 22, 24, 26];
let currentProject = 0;
let lenis;

document.body.classList.add("loading");

const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function initLoader() {
  const loader = qs("[data-loader]");
  const count = qs("[data-loader-count]");
  const line = qs(".loader__line span");
  if (!loader) return;

  const finish = () => {
    if (window.gsap) {
      gsap
        .timeline({ defaults: { ease: "power3.inOut" } })
        .to(line, { scaleX: 1, duration: 0.25 }, 0)
        .to(loader, { yPercent: -100, duration: 0.9, delay: 0.15 })
        .set(loader, { display: "none" })
        .call(() => document.body.classList.remove("loading"));
    } else {
      loader.style.display = "none";
      document.body.classList.remove("loading");
    }
  };

  if (window.gsap) {
    const state = { value: 0 };
    gsap.to(line, { scaleX: 0.84, duration: 1.1, ease: "power2.out" });
    gsap.to(state, {
      value: 100,
      duration: 1.1,
      ease: "power2.out",
      onUpdate: () => {
        count.textContent = String(Math.round(state.value)).padStart(2, "0");
      },
      onComplete: finish
    });
  } else {
    let value = 0;
    const timer = window.setInterval(() => {
      value += 8;
      count.textContent = String(Math.min(value, 100)).padStart(2, "0");
      if (value >= 100) {
        window.clearInterval(timer);
        finish();
      }
    }, 40);
  }
}

function renderProjects() {
  const rail = qs("#projectRail");
  const archive = qs("#projectArchive");
  if (!rail || !archive) return;

  rail.innerHTML = featuredIndexes
    .map((projectIndex, rowIndex) => {
      const project = projects[projectIndex];
      return `
        <button class="project-row" type="button" data-project="${projectIndex}" data-cursor="VIEW">
          <span class="project-row__index">${String(rowIndex + 1).padStart(2, "0")}</span>
          <span class="project-row__copy">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <span class="project-row__meta">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</span>
          </span>
          <span class="project-row__image"><img src="${project.image}" alt="${project.title}" loading="lazy"></span>
        </button>
      `;
    })
    .join("");

  archive.innerHTML = projects
    .map((project, index) => {
      const wide = project.orientation === "wide" ? " archive-item--wide" : "";
      const tall = project.orientation === "vertical" ? " archive-item--tall" : "";
      return `
        <button class="archive-item${wide}${tall}" type="button" data-project="${index}" data-cursor="OPEN">
          <img src="${project.image}" alt="${project.title}" loading="lazy">
          <span class="archive-item__caption">
            <strong>${project.title}</strong>
            <span>${project.category}</span>
          </span>
        </button>
      `;
    })
    .join("");

  qsa("[data-project]").forEach((item) => {
    item.addEventListener("click", () => openProject(Number(item.dataset.project)));
  });
}

function openProject(index) {
  currentProject = (index + projects.length) % projects.length;
  const project = projects[currentProject];
  const modal = qs("[data-modal]");
  qs("[data-modal-image]").src = project.image;
  qs("[data-modal-image]").alt = project.title;
  qs("[data-modal-count]").textContent = `${String(currentProject + 1).padStart(2, "0")} / ${projects.length}`;
  qs("[data-modal-title]").textContent = project.title;
  qs("[data-modal-category]").textContent = project.category;
  qs("[data-modal-description]").textContent = project.description;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProject() {
  const modal = qs("[data-modal]");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function initModal() {
  qs("[data-modal-close]").addEventListener("click", closeProject);
  qs("[data-modal-prev]").addEventListener("click", () => openProject(currentProject - 1));
  qs("[data-modal-next]").addEventListener("click", () => openProject(currentProject + 1));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProject();
    if (document.body.classList.contains("modal-open") && event.key === "ArrowRight") openProject(currentProject + 1);
    if (document.body.classList.contains("modal-open") && event.key === "ArrowLeft") openProject(currentProject - 1);
  });
}

function initSmoothScroll() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!window.Lenis || reduceMotion) return;

  lenis = new Lenis({
    duration: 1.18,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.85
  });

  if (window.gsap && window.ScrollTrigger) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }
}

function initAnimations() {
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.set(".reveal-title span", { y: "110%", opacity: 0 });
  gsap.set(".reveal-text", { y: 28, opacity: 0 });
  gsap.set(".reveal-block, .project-row, .archive-item, .service-panel, .skill-cloud span, .timeline-item", {
    y: 42,
    opacity: 0
  });

  gsap
    .timeline({ defaults: { ease: "power4.out" }, delay: 1.1 })
    .to(".reveal-title span", { y: 0, opacity: 1, duration: 1, stagger: 0.09 })
    .to(".hero .reveal-text", { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 }, "-=0.65")
    .fromTo(".hero__media", { y: 45, opacity: 0 }, { y: 0, opacity: 0.44, duration: 1.2, stagger: 0.08 }, "-=0.7");

  qsa(".reveal-text:not(.hero .reveal-text), .reveal-block, .project-row, .archive-item, .service-panel, .skill-cloud span, .timeline-item").forEach((el) => {
    gsap.to(el, {
      y: 0,
      opacity: 1,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%"
      }
    });
  });

  gsap.to(".hero__media--one", {
    y: -70,
    rotate: 1,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(".hero__media--two", {
    y: 85,
    rotate: -2,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
}

function initHeader() {
  const header = qs("[data-header]");
  const menuButton = qs("[data-menu-toggle]");
  const overlay = qs("[data-menu-overlay]");
  let lastY = window.scrollY;

  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    overlay.classList.toggle("is-open", open);
    overlay.setAttribute("aria-hidden", String(!open));
    menuButton.setAttribute("aria-expanded", String(open));
  };

  menuButton.addEventListener("click", () => setMenu(!overlay.classList.contains("is-open")));
  qsa("[data-menu-link]").forEach((link) => link.addEventListener("click", () => setMenu(false)));

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      header.classList.toggle("is-hidden", y > lastY && y > 260 && !document.body.classList.contains("menu-open"));
      lastY = y;
    },
    { passive: true }
  );

  const navLinks = qsa(".nav-links a");
  const sections = qsa("[data-section]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
  );
  sections.forEach((section) => observer.observe(section));
}

function initCursor() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const cursor = qs("[data-cursor]");
  const dot = qs("[data-cursor-dot]");
  const label = qs("[data-cursor-label]");
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  const move = () => {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(move);
  };
  move();

  window.addEventListener("mousemove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    cursor.classList.add("is-active");
    dot.classList.add("is-active");
  });

  qsa("a, button, [data-cursor]").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      const text = el.dataset.cursor || "";
      label.textContent = text;
      cursor.classList.toggle("is-expanded", Boolean(text));
    });
    el.addEventListener("mouseleave", () => {
      label.textContent = "";
      cursor.classList.remove("is-expanded");
    });
  });
}

function initMagnetic() {
  if (!window.gsap || !window.matchMedia("(pointer: fine)").matches) return;
  qsa(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.18, y: y * 0.18, duration: 0.45, ease: "power3.out" });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.35)" });
    });
  });
}

function initServices() {
  const panels = qsa(".service-panel");
  panels.forEach((panel) => {
    const activate = () => {
      panels.forEach((item) => item.classList.remove("active"));
      panel.classList.add("active");
    };
    panel.addEventListener("mouseenter", activate);
    panel.addEventListener("focus", activate);
    panel.addEventListener("click", activate);
  });
}

function initTestimonials() {
  const cards = qsa(".testimonial-card");
  let active = 0;
  window.setInterval(() => {
    cards[active].classList.remove("active");
    active = (active + 1) % cards.length;
    cards[active].classList.add("active");
  }, 4200);
}

function initContactForm() {
  const form = qs("[data-contact-form]");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject:\n${message}`);
    window.location.href = `mailto:myselfsauravkr@outlook.com?subject=${subject}&body=${body}`;
  });
}

function initAmbientCanvas() {
  const canvas = qs("#ambient-canvas");
  const context = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const pointer = { x: 0, y: 0, active: false };

  function resize() {
    width = canvas.width = window.innerWidth * window.devicePixelRatio;
    height = canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    const count = window.innerWidth < 700 ? 34 : 74;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28 * window.devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.28 * window.devicePixelRatio,
      r: (Math.random() * 1.6 + 0.45) * window.devicePixelRatio
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(244, 241, 234, 0.42)";

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;

      if (pointer.active) {
        const dx = pointer.x * window.devicePixelRatio - particle.x;
        const dy = pointer.y * window.devicePixelRatio - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 220 * window.devicePixelRatio) {
          particle.x -= dx * 0.0018;
          particle.y -= dy * 0.0018;
        }
      }

      context.beginPath();
      context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
      context.fill();

      for (let j = index + 1; j < particles.length; j += 1) {
        const other = particles[j];
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 130 * window.devicePixelRatio) {
          context.strokeStyle = `rgba(244, 241, 234, ${0.11 - distance / (1300 * window.devicePixelRatio)})`;
          context.lineWidth = window.devicePixelRatio;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  });
  window.addEventListener("mouseleave", () => {
    pointer.active = false;
  });

  resize();
  draw();
}

function duplicateMarquee() {
  const marquee = qs("[data-marquee]");
  if (!marquee) return;
  marquee.innerHTML += marquee.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  duplicateMarquee();
  initSmoothScroll();
  initLoader();
  initAnimations();
  initHeader();
  initCursor();
  initMagnetic();
  initServices();
  initTestimonials();
  initContactForm();
  initModal();
  initAmbientCanvas();
});
