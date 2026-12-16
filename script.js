(() => {
  const HIGHLIGHTS = {
    branding: {
      kicker: "CHAPTER 01 · BRAND IDENTITY",
      title: "Graphic Design & Branding",
      subtitle: "Logofolio — 8 Commercial Brand Identities",
      desc: "Logo design, monograms, storefront signage, and cohesive brand identity systems crafted for lasting visual recognition across healthcare, travel, textiles, food, and retail.",
      tags: ["Adobe Illustrator", "CorelDRAW", "Adobe Photoshop", "Brand Identity", "Storefront Signage"],
      renderStage: () => `
        <div class="stage-board">
          <div class="stage-tile"><small>Healthcare</small><strong>DentOne</strong><span>Clinic Identity</span></div>
          <div class="stage-tile"><small>Travel</small><strong>World Tours</strong><span>Brand Mark</span></div>
          <div class="stage-tile"><small>Retail</small><strong>Ashoka Textiles</strong><span>Signage &amp; Logo</span></div>
          <div class="stage-tile"><small>Hospitality</small><strong>Senthoor</strong><span>Monogram</span></div>
          <div class="stage-tile"><small>Diagnostics</small><strong>RIA Lab</strong><span>Visual System</span></div>
          <div class="stage-tile"><small>Commerce</small><strong>Heera</strong><span>Brand Identity</span></div>
          <div class="stage-tile"><small>Food &amp; Retail</small><strong>Ajmeer</strong><span>Packaging Mark</span></div>
          <div class="stage-tile"><small>Apparel</small><strong>ONETEN</strong><span>Typographic Logo</span></div>
        </div>
      `
    },
    print: {
      kicker: "CHAPTERS 04 & 05 · PRINT PRODUCTION",
      title: "Brochures & Print Advertising",
      subtitle: "Grand Dahlia, The Cove, Amaris & Career Launcher",
      desc: "Multi-panel Singapore wedding package brochures, buffet menus, open-house event posters, and high-clarity regional test-prep print flyers deployed across 5+ Indian cities.",
      tags: ["4-Panel Brochures", "Buffet Menus", "Open House Posters", "CAT · CLAT · IPMAT Flyers", "Print Prepress"],
      renderStage: () => `
        <div class="stage-board stage-board--2">
          <div class="stage-tile">
            <small>Hospitality Print</small>
            <strong>Grand Dahlia &amp; The Cove</strong>
            <span>4-Panel Singapore Wedding Package Brochures &amp; Buffet Menus</span>
          </div>
          <div class="stage-tile">
            <small>Event Collateral</small>
            <strong>Amaris Open House</strong>
            <span>Editorial Event Posters &amp; Print Layout System</span>
          </div>
          <div class="stage-tile">
            <small>Regional Campaigns</small>
            <strong>Career Launcher</strong>
            <span>CAT · CLAT · IPMAT Flyers across 5+ Indian Cities</span>
          </div>
          <div class="stage-tile">
            <small>Education Print</small>
            <strong>Seekers Education</strong>
            <span>Bank &amp; Civils Multi-City Print Advertising</span>
          </div>
        </div>
      `
    },
    video: {
      kicker: "VIDEO & MOTION SUITE",
      title: "Video Editing & Motion Graphics",
      subtitle: "Short-Form Reels, Commercials, Intros & Color Grading",
      desc: "End-to-end post-production for publishing, travel, retail, and education brands—combining crisp pacing, animated brand intros, color grading, audio cleanup, and foundational 3D motion accents.",
      tags: ["Adobe Premiere Pro", "DaVinci Resolve", "Adobe After Effects", "Blender (Basic)", "Audacity"],
      renderStage: () => `
        <div class="stage-reel-frame">
          <div class="stage-reel-photo">
            <img src="./images/studio-workspace.jpg" alt="Studio desk with drawing tablet, color swatches, and camera lens" />
          </div>
          <div class="stage-timeline">
            <div class="timeline-track"><strong>Reels &amp; Shorts</strong><span>IG · FB · YT</span></div>
            <div class="timeline-track"><strong>Motion Intros</strong><span>After Effects</span></div>
            <div class="timeline-track"><strong>Color &amp; Look</strong><span>DaVinci Resolve</span></div>
            <div class="timeline-track"><strong>Audio Cleanup</strong><span>Audacity · 3D Accents</span></div>
          </div>
        </div>
      `
    },
    social: {
      kicker: "CHAPTERS 02 & 03 · SOCIAL CAMPAIGNS",
      title: "Social Media & Content Strategy",
      subtitle: "Cholan Tours 8-Post Series & KuttiKart Monochrome Ads",
      desc: "Platform-tailored creative suites and publishing coordination across Instagram, Facebook, and YouTube—built to boost reach, engagement, and product storytelling.",
      tags: ["Instagram Strategy", "Facebook Campaigns", "YouTube Promos", "Cholan Tours", "KuttiKart"],
      renderStage: () => `
        <div class="stage-board stage-board--3">
          <div class="stage-tile">
            <small>8-Post Travel Series</small>
            <strong>Cholan Tours</strong>
            <span>Tamil Nadu Beaches, Kerala Backwaters, Periyar, Jaipur &amp; Golden Triangle</span>
          </div>
          <div class="stage-tile">
            <small>5 Monochrome Ads</small>
            <strong>KuttiKart Fashion</strong>
            <span>Classic Bags, Laptop Bags &amp; Diagonal Editorial Collage</span>
          </div>
          <div class="stage-tile">
            <small>Publishing Growth</small>
            <strong>Maria Publishers</strong>
            <span>High-converting social creatives &amp; promotional campaign reels</span>
          </div>
        </div>
      `
    }
  };

  // Scroll-spy for floating glass pill nav
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", matches);
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveNav(visible.target.id);
        }
      },
      { rootMargin: "-28% 0px -52% 0px", threshold: [0.15, 0.35, 0.6] }
    );
    sections.forEach(({ target }) => observer.observe(target));
  }

  // Mobile navigation drawer
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Modals (About & Studio + Creative Highlights Lightbox)
  const aboutModal = document.getElementById("about-modal");
  const openAboutBtn = document.getElementById("open-about-modal");
  const highlightsModal = document.getElementById("highlights-modal");
  const openHighlightsBtn = document.getElementById("open-highlights-btn");
  const highlightTabs = Array.from(document.querySelectorAll(".highlight-tab"));

  const closeAllModals = () => {
    [aboutModal, highlightsModal].forEach((modal) => {
      if (modal) modal.hidden = true;
    });
    document.body.style.overflow = "";
  };

  const renderHighlightTab = (key) => {
    const data = HIGHLIGHTS[key] || HIGHLIGHTS.branding;
    highlightTabs.forEach((tab) => {
      const active = tab.dataset.tab === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    document.getElementById("highlights-kicker").textContent = data.kicker;
    document.getElementById("highlights-modal-title").textContent = data.title;
    document.getElementById("highlight-subtitle").textContent = data.subtitle;
    document.getElementById("highlight-desc").textContent = data.desc;
    document.getElementById("highlight-stage").innerHTML = data.renderStage();

    const tagsEl = document.getElementById("highlight-tags");
    tagsEl.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "modal-tag";
      span.textContent = tag;
      tagsEl.appendChild(span);
    });
  };

  const openHighlights = (tabKey = "branding") => {
    if (!highlightsModal) return;
    renderHighlightTab(tabKey);
    highlightsModal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  if (openAboutBtn && aboutModal) {
    openAboutBtn.addEventListener("click", () => {
      aboutModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  }

  if (openHighlightsBtn) {
    openHighlightsBtn.addEventListener("click", () => openHighlights("video"));
  }

  document.querySelectorAll(".service-card[data-highlight]").forEach((card) => {
    card.addEventListener("click", () => {
      openHighlights(card.dataset.highlight);
    });
  });

  highlightTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderHighlightTab(tab.dataset.tab));
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  [aboutModal, highlightsModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeAllModals();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllModals();
  });

  // Copy email helper
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "stanbourn@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
      } catch {
        copyBtn.textContent = email;
      }
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2200);
    });
  }

  // Contact form submission (static site mailto handoff)
  const contactForm = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (contactForm && feedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const subject = document.getElementById("contact-subject").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      if (!name || !email || !subject || !message) {
        feedback.textContent = "Please complete all fields before sending.";
        feedback.classList.add("is-error");
        return;
      }

      feedback.classList.remove("is-error");
      const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} — ${name}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nProject Type: ${subject}\n\n${message}`
      );

      feedback.textContent =
        "Opening your email client to send directly to stanbourn@gmail.com…";
      window.location.href = `mailto:stanbourn@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    });
  }
})();
