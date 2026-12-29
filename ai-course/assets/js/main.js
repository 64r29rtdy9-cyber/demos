/* =========================================================
   Faceless AI Video Lab — scripts
   ========================================================= */

/* PLACEHOLDER: CHECKOUT LINK — change this ONE value.
   Every "Enroll" / "Get instant access" / "Join the course" button
   on the page uses it. Example: "https://buy.stripe.com/xxxxxxxx" */
const CHECKOUT_URL = "#checkout";

(function () {
  "use strict";

  // Point every CTA button at the single checkout link above.
  document.querySelectorAll("[data-checkout]").forEach(function (el) {
    el.setAttribute("href", CHECKOUT_URL);
  });

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el, i) {
      // small stagger for siblings in grids
      var parent = el.parentElement;
      if (parent && parent.children.length > 1) {
        var idx = Array.prototype.indexOf.call(parent.children, el);
        el.style.transitionDelay = Math.min(idx, 5) * 70 + "ms";
      }
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Sticky mobile CTA: show after scrolling past the hero, hide near pricing/final CTA
  var sticky = document.getElementById("stickyCta");
  var hero = document.querySelector(".hero");
  var pricing = document.getElementById("pricing");
  var finalCta = document.querySelector(".final-cta");
  if (sticky && hero) {
    var stickyLink = sticky.querySelector("a");
    var update = function () {
      var pastHero = window.scrollY > hero.offsetTop + hero.offsetHeight * 0.6;
      var vh = window.innerHeight;
      var inPricing = false;
      [pricing, finalCta].forEach(function (sec) {
        if (!sec) return;
        var r = sec.getBoundingClientRect();
        if (r.top < vh * 0.85 && r.bottom > vh * 0.15) inPricing = true;
      });
      var nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 40;
      var show = pastHero && !inPricing && !nearBottom;
      sticky.classList.toggle("is-visible", show);
      sticky.setAttribute("aria-hidden", show ? "false" : "true");
      if (stickyLink) stickyLink.setAttribute("tabindex", show ? "0" : "-1");
    };
    var ticking = false;
    var onScroll = function () {
      if (!ticking) {
        window.requestAnimationFrame(function () { update(); ticking = false; });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  // FAQ accordion: close others when one opens (optional, nicer on mobile)
  var items = document.querySelectorAll(".faq-item");
  items.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        items.forEach(function (other) { if (other !== item) other.open = false; });
      }
    });
  });
  // Scene videos: autoplay the hero and play examples only while visible.
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var videos = Array.prototype.slice.call(document.querySelectorAll("video[data-src]"));
  if (videos.length) {
    var visible = new Map();

    var syncVideo = function (v) {
      var shouldPlay = !motion.matches && (v.hasAttribute("data-video-auto") || visible.get(v) === true);
      if (motion.matches) {
        v.pause();
        v.removeAttribute("autoplay");
        if (v.hasAttribute("src")) {
          v.removeAttribute("src");
          v.load();
        }
        return;
      }
      if (v.hasAttribute("data-video-auto")) v.setAttribute("autoplay", "");
      if (!shouldPlay) {
        v.pause();
        return;
      }
      v.muted = true;
      v.defaultMuted = true;
      if (!v.hasAttribute("src")) v.setAttribute("src", v.getAttribute("data-src"));
      var promise = v.play();
      if (promise && promise.catch) promise.catch(function () { /* The poster remains if autoplay is unavailable. */ });
    };

    var lazyVideos = videos.filter(function (v) { return v.hasAttribute("data-video-lazy"); });
    if ("IntersectionObserver" in window) {
      var videoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible.set(entry.target, entry.isIntersecting && entry.intersectionRatio >= 0.25);
          syncVideo(entry.target);
        });
      }, { threshold: [0, 0.25] });
      lazyVideos.forEach(function (v) { videoObserver.observe(v); });
    }

    videos.forEach(function (v) {
      if (v.hasAttribute("data-video-auto")) syncVideo(v);
    });

    var onMotionChange = function () { videos.forEach(syncVideo); };
    if (motion.addEventListener) motion.addEventListener("change", onMotionChange);
    else if (motion.addListener) motion.addListener(onMotionChange);
  }

})();
