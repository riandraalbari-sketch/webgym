/* ============================================================
   IRONFORGE — Interaksi
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header state ---------- */
  var header = document.getElementById("header");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 20);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("in-view");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll("[data-count]");

  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1600;
    var start = null;

    function frame(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(target * eased);
      el.textContent = value.toLocaleString("id-ID") + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  if (counters.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      counters.forEach(function (el) {
        el.textContent =
          (parseInt(el.getAttribute("data-count"), 10) || 0).toLocaleString("id-ID") +
          (el.getAttribute("data-suffix") || "");
      });
    } else {
      var counterObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );

      counters.forEach(function (el) {
        counterObserver.observe(el);
      });
    }
  }

  /* ---------- Pricing billing toggle ---------- */
  var billingButtons = document.querySelectorAll("[data-billing]");
  var priceNums = document.querySelectorAll(".price-num");
  var pricePers = document.querySelectorAll(".price-per");

  billingButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var period = btn.getAttribute("data-billing");
      if (btn.classList.contains("is-active")) return;

      billingButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      priceNums.forEach(function (el) {
        el.textContent = el.getAttribute("data-" + period) || el.textContent;
        el.classList.remove("is-switching");
        void el.offsetWidth; // restart animation
        el.classList.add("is-switching");
      });

      pricePers.forEach(function (el) {
        el.textContent = el.getAttribute("data-" + period) || el.textContent;
      });
    });
  });

  /* ---------- Schedule tabs ---------- */
  var scheduleData = {
    senin: {
      label: "Senin",
      classes: [
        { time: "06.00", name: "Strength Basics", coach: "Raka Pradana", level: "Pemula", open: true },
        { time: "07.30", name: "Functional Conditioning", coach: "Nadia Kusuma", level: "Semua level", open: true },
        { time: "12.00", name: "Mobility & Recovery", coach: "Sinta Maharani", level: "Semua level", open: false },
        { time: "17.00", name: "Powerlifting Club", coach: "Raka Pradana", level: "Menengah", open: true },
        { time: "19.00", name: "Boxing Fundamentals", coach: "Bima Saputra", level: "Pemula", open: false }
      ]
    },
    selasa: {
      label: "Selasa",
      classes: [
        { time: "06.00", name: "Conditioning Sprint", coach: "Nadia Kusuma", level: "Lanjutan", open: true },
        { time: "09.00", name: "Mobility Flow", coach: "Sinta Maharani", level: "Semua level", open: true },
        { time: "17.00", name: "Boxing Pad Work", coach: "Bima Saputra", level: "Menengah", open: true },
        { time: "18.30", name: "Deadlift Technique", coach: "Raka Pradana", level: "Pemula", open: false },
        { time: "20.00", name: "Open Gym Coaching", coach: "Tim IRONFORGE", level: "Semua level", open: true }
      ]
    },
    rabu: {
      label: "Rabu",
      classes: [
        { time: "06.00", name: "Strength Basics", coach: "Raka Pradana", level: "Pemula", open: true },
        { time: "07.30", name: "HIIT 45", coach: "Nadia Kusuma", level: "Semua level", open: false },
        { time: "12.00", name: "Desk Mobility", coach: "Sinta Maharani", level: "Semua level", open: true },
        { time: "17.00", name: "Boxing Sparring", coach: "Bima Saputra", level: "Lanjutan", open: false },
        { time: "19.00", name: "Functional Conditioning", coach: "Nadia Kusuma", level: "Menengah", open: true }
      ]
    },
    kamis: {
      label: "Kamis",
      classes: [
        { time: "06.00", name: "Olympic Lift Lab", coach: "Raka Pradana", level: "Menengah", open: true },
        { time: "09.00", name: "Recovery Breathwork", coach: "Sinta Maharani", level: "Semua level", open: true },
        { time: "17.30", name: "Boxing Fundamentals", coach: "Bima Saputra", level: "Pemula", open: true },
        { time: "19.00", name: "Sled & Carry", coach: "Nadia Kusuma", level: "Semua level", open: false }
      ]
    },
    jumat: {
      label: "Jumat",
      classes: [
        { time: "06.00", name: "Strength Basics", coach: "Raka Pradana", level: "Pemula", open: true },
        { time: "07.30", name: "Conditioning Circuit", coach: "Nadia Kusuma", level: "Semua level", open: true },
        { time: "12.00", name: "Mobility & Recovery", coach: "Sinta Maharani", level: "Semua level", open: true },
        { time: "17.00", name: "Boxing Pad Work", coach: "Bima Saputra", level: "Menengah", open: true },
        { time: "19.00", name: "Open Gym", coach: "Tim IRONFORGE", level: "Semua level", open: true }
      ]
    },
    sabtu: {
      label: "Sabtu",
      classes: [
        { time: "08.00", name: "Weekend Strength", coach: "Raka Pradana", level: "Semua level", open: true },
        { time: "09.30", name: "Team Conditioning", coach: "Nadia Kusuma", level: "Menengah", open: true },
        { time: "11.00", name: "Boxing Open Mat", coach: "Bima Saputra", level: "Semua level", open: true },
        { time: "13.00", name: "Long Mobility", coach: "Sinta Maharani", level: "Semua level", open: false }
      ]
    }
  };

  var scheduleTabs = document.querySelectorAll(".schedule-tabs [data-day]");
  var schedulePanel = document.getElementById("schedulePanel");

  function renderSchedule(day) {
    if (!schedulePanel) return;
    var data = scheduleData[day];

    if (!data || !data.classes.length) {
      schedulePanel.innerHTML = '<p class="schedule-empty">Belum ada kelas pada hari ini.</p>';
      return;
    }

    var html = "";
    data.classes.forEach(function (c, i) {
      html +=
        '<div class="schedule-row" style="animation-delay:' + i * 45 + 'ms">' +
        '<span class="schedule-time">' + c.time + "</span>" +
        '<span class="schedule-class">' + c.name + "</span>" +
        '<span class="schedule-coach">' + c.coach + "</span>" +
        '<span class="schedule-level' + (c.open ? " level-open" : "") + '">' + c.level + "</span>" +
        '<a class="schedule-book" href="#kontak">Booking</a>' +
        "</div>";
    });

    schedulePanel.innerHTML = html;
  }

  if (scheduleTabs.length && schedulePanel) {
    scheduleTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        if (tab.classList.contains("is-active")) return;

        scheduleTabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        renderSchedule(tab.getAttribute("data-day"));
      });
    });

    var initial = document.querySelector(".schedule-tabs [data-day].is-active");
    renderSchedule(initial ? initial.getAttribute("data-day") : "senin");
  }

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");
  var galleryItems = document.querySelectorAll("[data-full]");

  function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      openLightbox(item.getAttribute("data-full"));
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ---------- Toast ---------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 5000);
  }

  /* ---------- Booking form ---------- */
  var form = document.getElementById("bookingForm");

  function fieldOf(input) {
    return input.closest(".field");
  }

  function markError(input, on) {
    var field = fieldOf(input);
    if (field) field.classList.toggle("has-error", on);
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function isPhone(value) {
    var digits = value.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var invalid = [];

      var nama = form.querySelector("#nama");
      var email = form.querySelector("#email");
      var telepon = form.querySelector("#telepon");
      var program = form.querySelector("#program");

      if (!nama.value.trim()) invalid.push(nama);
      if (!isEmail(email.value.trim())) invalid.push(email);
      if (!isPhone(telepon.value.trim())) invalid.push(telepon);
      if (!program.value) invalid.push(program);

      [nama, email, telepon, program].forEach(function (input) {
        markError(input, invalid.indexOf(input) !== -1);
      });

      if (invalid.length) {
        invalid[0].focus();
        showToast("Periksa kembali data yang ditandai.");
        return;
      }

      var firstName = nama.value.trim().split(/\s+/)[0];
      showToast("Terima kasih, " + firstName + "! Tim kami menghubungimu dalam 1×24 jam.");
      form.reset();

      [nama, email, telepon, program].forEach(function (input) {
        markError(input, false);
      });
    });

    form.querySelectorAll("input, select, textarea").forEach(function (input) {
      input.addEventListener("input", function () {
        markError(input, false);
      });
      input.addEventListener("change", function () {
        markError(input, false);
      });
    });
  }

  /* ---------- Keyboard ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (lightbox && !lightbox.hidden) closeLightbox();
    if (nav && nav.classList.contains("is-open")) setNav(false);
  });

  /* ---------- Active nav link ---------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav a[href^="#"]:not(.nav-cta-mobile)')
  );

  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return { link: link, section: id.length > 1 ? document.querySelector(id) : null };
    })
    .filter(function (item) {
      return item.section;
    });

  if (sections.length) {
    var ticking = false;

    function updateActiveLink() {
      var offset = (header ? header.offsetHeight : 0) + 40;
      var current = null;

      sections.forEach(function (item) {
        if (item.section.getBoundingClientRect().top <= offset) current = item;
      });

      navLinks.forEach(function (link) {
        link.classList.toggle("is-active", current !== null && link === current.link);
      });

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateActiveLink);
        }
      },
      { passive: true }
    );

    updateActiveLink();
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
