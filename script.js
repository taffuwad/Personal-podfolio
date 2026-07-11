(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scrollProgress");
  const hamburger = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileClose = document.getElementById("mobileClose");
  const overlay = document.getElementById("mobileOverlay");
  const backBtn = document.getElementById("backToTop");
  const cursorEl = document.getElementById("cursorGlow");
  const toast = document.getElementById("toast");
  const form = document.getElementById("contactForm");
  const formNext = document.getElementById("formNext");
  const sendBtn = document.getElementById("sendBtn");

  const savedTheme = localStorage.getItem("taf-theme") || "dark";
  root.setAttribute("data-theme", savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      localStorage.setItem("taf-theme", nextTheme);

      if (window.gsap) {
        gsap.fromTo(themeBtn, { rotate: 0, scale: 0.9 }, { rotate: 360, scale: 1, duration: 0.45, ease: "back.out(1.7)" });
      }
    });
  }

  const skills = [
    { name: "HTML5", level: 99, color: "#e34f26", path: "M1.5 0h21l-1.91 21.56L11.98 24l-8.57-2.44L1.5 0Zm7.03 9.75-.23-2.72h10.06l.23-2.28H6.79l.46 5.43h7.99l-.38 4.24-2.89.78-2.88-.77-.19-2.06H6.18l.33 3.88L11.97 18l5.45-1.56.82-9.41H8.53Z" },
    { name: "CSS3", level: 90, color: "#228ad4", path: "M1.5 0h21l-1.91 21.56L11.98 24l-8.56-2.44L1.5 0Zm17.09 4.41H5.41l.21 2.62h10.13l-.26 2.72H8.85l.24 2.57h6.18l-.37 3.52-2.91.81-2.96-.81-.19-2.11H6.25l.29 3.86L12 19l5.36-1.12.74-13.47Z" },
    { name: "JavaScript", level: 86, color: "#f7df1e", path: "M0 0h24v24H0V0Zm13.05 11.03h-2.25v5.81c0 1.23.06 2.36-.14 2.71-.33.69-1.18.6-1.57.48-.4-.2-.6-.47-.83-.86l-1.83 1.13c.31.63.75 1.17 1.33 1.52.85.51 2 .67 3.2.4.78-.23 1.46-.69 1.81-1.41.51-.93.4-2.07.4-3.35 0-2.05 0-4.11-.01-6.18l-.11-.25Zm8.98 7.25c-.17-1.1-.89-2.02-3-2.87-.74-.35-1.55-.59-1.8-1.14-.09-.33-.1-.51-.05-.71.15-.65.92-.84 1.52-.66.39.12.75.42.98.9l1.75-1.13c-.27-.42-.4-.6-.58-.78-.63-.7-1.47-1.06-2.84-1.03l-.7.09c-.68.17-1.32.53-1.71 1.01-1.14 1.29-.81 3.54.57 4.47 1.36 1.02 3.36 1.24 3.62 2.21.24 1.17-.87 1.54-1.97 1.41-.81-.18-1.26-.59-1.75-1.34l-1.83 1.05c.21.48.45.69.81 1.11 1.74 1.76 6.09 1.67 6.87-1 .03-.09.24-.7.07-1.65Z" },
    { name: "React.js", level: 62, color: "#61dafb", svg: '<svg viewBox="-11.5 -10.23174 23 20.46348" fill="none" stroke="#61dafb" stroke-width="1.1" stroke-linecap="round"><ellipse rx="10.9" ry="4.2"></ellipse><ellipse rx="10.9" ry="4.2" transform="rotate(60)"></ellipse><ellipse rx="10.9" ry="4.2" transform="rotate(120)"></ellipse><circle r="2.05" fill="#61dafb" stroke="none"></circle></svg>' },
    { name: "Node.js", level: 48, color: "#339933", svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 1.8 20.9 6.9v10.2L12 22.2 3.1 17.1V6.9L12 1.8Z" fill="#339933"></path><text x="12" y="15" fill="#ffffff" font-family="Satoshi, Inter, Arial, sans-serif" font-size="7.2" font-weight="800" text-anchor="middle">JS</text></svg>' },
    { name: "Express.js", level: 0, color: "#999999", svg: '<svg viewBox="0 0 36 24" fill="none"><text x="4" y="16.5" fill="#999999" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700">e</text><path d="M20 17.3 27.2 6.7M27.1 17.3 19.9 6.7" stroke="#999999" stroke-width="2.1" stroke-linecap="round"></path></svg>' },
    { name: "MongoDB", level: 0, color: "#47a248", path: "M17.19 9.56c-1.26-5.58-4.25-7.42-4.57-8.12-.28-.39-.53-.95-.74-1.44-.04.5-.06.69-.52 1.18-.72.57-4.44 3.69-4.74 10.02-.28 5.92 4.27 9.44 4.89 9.89l.07.05c.27 1.3.46 2.86.46 2.86h.23c-.1-1.18-.25-2.35-.25-2.35 1.75-.71 3.48-2.62 4.7-5.35.49-1.09.75-2.26.93-3.42.14-.86.17-1.68.1-2.46-.06-.6-.16-1.17-.31-1.72l-.25-.14Z" },
    { name: "Git", level: 95, color: "#f05032", path: "M23.55 10.93 13.07.45a1.55 1.55 0 0 0-2.19 0L8.71 2.63l2.76 2.76a1.84 1.84 0 0 1 2.33 2.34l2.66 2.66a1.84 1.84 0 1 1-1.1 1.04l-2.48-2.48v6.53a1.84 1.84 0 1 1-1.52-.08V8.75a1.84 1.84 0 0 1-1-2.41L7.64 3.62.45 10.81a1.55 1.55 0 0 0 0 2.18l10.48 10.48a1.55 1.55 0 0 0 2.19 0l10.43-10.43a1.55 1.55 0 0 0 0-2.11Z" },
    { name: "GitHub", level: 96, color: "#888888", path: "M12 .3c-6.63 0-12 5.37-12 12 0 5.3 3.44 9.8 8.21 11.38.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.4s2.04.14 3 .4c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.47 5.92.42.36.81 1.1.81 2.22v3.29c0 .31.21.69.83.57C20.57 22.09 24 17.59 24 12.3c0-6.63-5.37-12-12-12Z" },
    { name: "Tailwind CSS", level: 95, color: "#38bdf8", viewBox: "0 0 640 512", path: "M320 128C234.7 128 181.3 170.7 160 256C192 213.3 229.3 197.3 272 208C296.3 214.1 313.7 231.8 333 251.3C364.4 283.1 400.7 320 480 320C565.3 320 618.7 277.3 640 192C608 234.7 570.7 250.7 528 240C503.7 233.9 486.3 216.2 467 196.7C435.6 164.9 399.3 128 320 128zM160 320C74.7 320 21.3 362.7 0 448C32 405.3 69.3 389.3 112 400C136.3 406.1 153.7 423.8 173 443.3C204.4 475.1 240.7 512 320 512C405.3 512 458.7 469.3 480 384C448 426.7 410.7 442.7 368 432C343.7 425.9 326.3 408.2 307 388.7C275.6 356.9 239.3 320 160 320z" }
  ];

  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid) {
    const renderSkillIcon = (skill) => skill.svg || `
      <svg viewBox="${skill.viewBox || "0 0 24 24"}" fill="${skill.color}">
        <path d="${skill.path}"></path>
      </svg>
    `;

    skillsGrid.innerHTML = skills.map((skill) => `
      <article class="skill-card">
        <div class="skill-card-top">
          <div class="skill-icon" aria-hidden="true">
            ${renderSkillIcon(skill)}
          </div>
          <div>
            <div class="skill-name">${skill.name}</div>
            <div class="skill-level-text">${skill.level}%</div>
          </div>
        </div>
        <div class="skill-bar-wrapper">
          <div class="skill-bar" data-level="${skill.level}"></div>
        </div>
      </article>
    `).join("");
  }

  const canAnimate = Boolean(window.gsap && window.ScrollTrigger);

  if (canAnimate) {
    gsap.registerPlugin(ScrollTrigger);
  }

  function scrollToTarget(target) {
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo({ top, behavior: "auto" });
  }

  function openMenu() {
    mobileMenu.classList.add("open");
    overlay.classList.add("open");
    document.body.classList.add("menu-open");
    hamburger.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    mobileMenu.classList.remove("open");
    overlay.classList.remove("open");
    document.body.classList.remove("menu-open");
    hamburger.setAttribute("aria-expanded", "false");
  }

  if (hamburger && mobileMenu && overlay) {
    hamburger.addEventListener("click", openMenu);
    mobileClose.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("open")) closeMenu();
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      closeMenu();
      scrollToTarget(target);
    });
  });

  function updateScrollUi() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${progress}%`;
    navbar.classList.toggle("scrolled", window.scrollY > 36);
    backBtn.classList.toggle("visible", window.scrollY > 560);
  }

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-link");

  function updateActiveSection() {
    const marker = window.scrollY + 180;
    sections.forEach((section) => {
      const id = section.id;
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (marker >= top && marker < bottom) {
        navLinks.forEach((link) => link.classList.toggle("active", link.dataset.section === id));
      }
    });
  }

  window.addEventListener("scroll", () => {
    updateScrollUi();
    updateActiveSection();
  }, { passive: true });

  updateScrollUi();
  updateActiveSection();

  if (cursorEl && !window.matchMedia("(pointer: coarse)").matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    document.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    }, { passive: true });

    function moveGlow() {
      glowX += (mouseX - glowX) * 0.14;
      glowY += (mouseY - glowY) * 0.14;
      cursorEl.style.left = `${glowX}px`;
      cursorEl.style.top = `${glowY}px`;
      requestAnimationFrame(moveGlow);
    }

    moveGlow();
  }

  const particleContainer = document.getElementById("particles");
  if (particleContainer) {
    for (let index = 0; index < 20; index += 1) {
      const particle = document.createElement("span");
      particle.className = "particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particleContainer.appendChild(particle);

      if (window.gsap) {
        gsap.to(particle, {
          x: () => (Math.random() - 0.5) * 110,
          y: () => (Math.random() - 0.5) * 110,
          opacity: () => 0.05 + Math.random() * 0.14,
          duration: () => 10 + Math.random() * 14,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: Math.random() * 5
        });
      }
    }
  }

  function animateCounters() {
    document.querySelectorAll(".stat-number[data-count]").forEach((element) => {
      const target = Number(element.dataset.count);
      const suffix = target === 100 ? "%" : "+";

      if (!window.gsap || !window.ScrollTrigger) {
        element.textContent = `${target}${suffix}`;
        return;
      }

      ScrollTrigger.create({
        trigger: element,
        start: "top 85%",
        once: true,
        onEnter: () => {
          const state = { value: 0 };
          gsap.to(state, {
            value: target,
            duration: 1.4,
            ease: "power2.out",
            onUpdate: () => {
              element.textContent = `${Math.round(state.value)}${suffix}`;
            }
          });
        }
      });
    });
  }

  function animateSkillBars() {
    document.querySelectorAll(".skill-bar").forEach((bar) => {
      const fill = () => {
        bar.style.width = `${bar.dataset.level}%`;
      };

      if (!window.ScrollTrigger) {
        fill();
        return;
      }

      ScrollTrigger.create({
        trigger: bar,
        start: "top 90%",
        once: true,
        onEnter: fill
      });
    });
  }

  function initGsapAnimations() {
    if (!canAnimate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".skill-bar").forEach((bar) => {
        bar.style.width = `${bar.dataset.level}%`;
      });
      return;
    }

    gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 }, delay: 0.15 })
      .from("#navbar", { y: -28, opacity: 0, duration: 0.55 })
      .from(".eyebrow", { y: 16, opacity: 0 }, "-=0.25")
      .from(".hero h1", { y: 30, opacity: 0 }, "-=0.35")
      .from(".hero h2", { y: 24, opacity: 0 }, "-=0.45")
      .from(".hero p", { y: 18, opacity: 0 }, "-=0.45")
      .from(".hero-actions", { y: 18, opacity: 0 }, "-=0.45")
      .from(".hero-visual", { scale: 0.94, opacity: 0 }, "-=0.55");

    gsap.to(".portrait-illustration", {
      y: -10,
      duration: 2.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    const groups = [
      { trigger: "#about", items: ".about-heading, .about-divider, .about-p, .stat-card" },
      { trigger: "#skills", items: ".skills-heading, .skills-divider, .skill-card" },
      { trigger: "#projects", items: ".projects-heading, .projects-divider, .project-card" },
      { trigger: "#services", items: ".services-heading, .services-divider, .service-card" },
      { trigger: "#contact", items: ".contact-heading, .contact-divider, .contact-form" }
    ];

    groups.forEach((group) => {
      gsap.from(group.items, {
        opacity: 0,
        y: 28,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: group.trigger,
          start: "top 78%",
          once: true
        }
      });
    });
  }

  if (formNext) {
    formNext.value = window.location.href;
  }

  if (form && sendBtn) {
    form.addEventListener("submit", () => {
      sendBtn.disabled = true;
      sendBtn.textContent = "Sending...";
      if (toast) {
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2600);
      }
    });
  }

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }

  animateCounters();
  animateSkillBars();
  initGsapAnimations();
})();
