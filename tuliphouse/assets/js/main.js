(() => {
  const SANDEEP_PHONE = "919899406363";
  const SANDEEP_TEL = "+919899406363";

  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const year = document.getElementById("year");
  const galleryGrid = document.getElementById("galleryGrid");
  const filters = document.querySelectorAll(".filter");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const enquiryForm = document.getElementById("enquiryForm");
  const formNote = document.getElementById("formNote");
  const bookingForm = document.getElementById("bookingForm");
  const bookingNote = document.getElementById("bookingNote");
  const callSheet = document.getElementById("callSheet");
  const bookingSheet = document.getElementById("bookingSheet");
  const tabbar = document.getElementById("appTabbar");

  if (year) year.textContent = String(new Date().getFullYear());

  const lockScroll = (lock) => {
    document.body.style.overflow = lock ? "hidden" : "";
  };

  const openWhatsAppBooking = ({ name, phone, days }) => {
    const text = [
      "Hello Sandeep,",
      "I want to book a stay at Tulip House Residences.",
      "",
      `Name: ${name}`,
      `My number: ${phone}`,
      `Days of stay: ${days}`,
    ].join("\n");

    window.open(
      `https://wa.me/${SANDEEP_PHONE}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener"
    );
  };

  /* Sticky header */
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 48);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile nav (desktop fallback) */
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Call sheet */
  const openCallSheet = () => {
    if (!callSheet) {
      window.location.href = `tel:${SANDEEP_TEL}`;
      return;
    }
    callSheet.hidden = false;
    lockScroll(true);
  };

  const closeCallSheet = () => {
    if (!callSheet) return;
    callSheet.hidden = true;
    if (bookingSheet?.hidden !== false) lockScroll(false);
  };

  /* Booking sheet */
  const openBookingSheet = () => {
    closeCallSheet();
    if (!bookingSheet) {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    bookingSheet.hidden = false;
    lockScroll(true);
    bookingForm?.querySelector('input[name="name"]')?.focus();
  };

  const closeBookingSheet = () => {
    if (!bookingSheet) return;
    bookingSheet.hidden = true;
    if (bookingNote) bookingNote.hidden = true;
    lockScroll(false);
  };

  document.querySelectorAll("[data-open-call]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openCallSheet();
    });
  });

  document.querySelectorAll("[data-open-booking]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openBookingSheet();
    });
  });

  document.querySelectorAll("[data-close-call]").forEach((el) => {
    el.addEventListener("click", () => {
      if (el.hasAttribute("data-open-booking")) return;
      closeCallSheet();
    });
  });

  document.querySelectorAll("[data-close-booking]").forEach((el) => {
    el.addEventListener("click", closeBookingSheet);
  });

  callSheet?.addEventListener("click", (e) => {
    if (e.target === callSheet) closeCallSheet();
  });

  bookingSheet?.addEventListener("click", (e) => {
    if (e.target === bookingSheet) closeBookingSheet();
  });

  /* Booking form (sheet) → WhatsApp */
  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(bookingForm);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const days = String(data.get("days") || "").trim();

    if (!name || !phone || !days) {
      bookingForm.reportValidity?.();
      return;
    }

    if (bookingNote) bookingNote.hidden = false;
    openWhatsAppBooking({ name, phone, days });
    setTimeout(closeBookingSheet, 600);
  });

  /* Contact section form → WhatsApp */
  enquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(enquiryForm);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const days = String(data.get("days") || "").trim();

    if (!name || !phone || !days) {
      enquiryForm.reportValidity?.();
      return;
    }

    if (formNote) formNote.hidden = false;
    openWhatsAppBooking({ name, phone, days });
  });

  /* Gallery filter */
  const items = galleryGrid
    ? Array.from(galleryGrid.querySelectorAll(".gallery-item"))
    : [];

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filters.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      items.forEach((item) => {
        const show = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* Lightbox */
  const visibleItems = () => items.filter((el) => !el.classList.contains("is-hidden"));
  let currentIndex = 0;

  const openLightbox = (index) => {
    const list = visibleItems();
    if (!list.length) return;
    currentIndex = (index + list.length) % list.length;
    const item = list[currentIndex];
    lightboxImg.src = item.dataset.src;
    lightboxImg.alt = item.querySelector("img")?.alt || "";
    lightboxCaption.textContent = item.dataset.caption || "";
    lightbox.hidden = false;
    lockScroll(true);
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = "";
    lockScroll(false);
  };

  items.forEach((item, i) => {
    item.addEventListener("click", () => {
      const list = visibleItems();
      const index = list.indexOf(item);
      openLightbox(index >= 0 ? index : i);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => openLightbox(currentIndex - 1));
  lightboxNext?.addEventListener("click", () => openLightbox(currentIndex + 1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      else if (bookingSheet && !bookingSheet.hidden) closeBookingSheet();
      else if (callSheet && !callSheet.hidden) closeCallSheet();
    }
    if (lightbox?.hidden) return;
    if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
  });

  /* Tab bar active state */
  if (tabbar) {
    const sectionTabs = tabbar.querySelectorAll(".tab[data-section]");
    const sections = Array.from(sectionTabs)
      .map((tab) => document.getElementById(tab.dataset.section))
      .filter(Boolean);

    const setActiveTab = (id) => {
      sectionTabs.forEach((tab) => {
        tab.classList.toggle("is-active", tab.dataset.section === id);
      });
    };

    if ("IntersectionObserver" in window && sections.length) {
      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible?.target?.id) setActiveTab(visible.target.id);
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] }
      );
      sections.forEach((sec) => io.observe(sec));
    }
  }

  /* Scroll reveal */
  const revealEls = document.querySelectorAll(
    ".intro-item, .residence-feature, .gallery-item, .amenity, .experience-grid, .contact-panel"
  );
  revealEls.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
