/* =========================================================
   Faceless AI Video Lab — scripts
   ========================================================= */

/* PLACEHOLDER: CHECKOUT LINKS — replace each value with the payment link
   for that plan, configured with a 7-day free trial.
   Example: "https://buy.stripe.com/xxxxxxxx" */
const CHECKOUT_BASIC_MONTHLY = "#checkout";
const CHECKOUT_BASIC_ANNUAL = "#checkout";
const CHECKOUT_PLUS_MONTHLY = "#checkout";
const CHECKOUT_PLUS_ANNUAL = "#checkout";

(function () {
  "use strict";

  // Monthly / annual pricing and plan-specific checkout links.
  var checkoutLinks = {
    basic: { monthly: CHECKOUT_BASIC_MONTHLY, annual: CHECKOUT_BASIC_ANNUAL },
    plus: { monthly: CHECKOUT_PLUS_MONTHLY, annual: CHECKOUT_PLUS_ANNUAL }
  };
  var billingButtons = document.querySelectorAll("[data-billing-choice]");
  var setBilling = function (period, announce) {
    billingButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-billing-choice") === period ? "true" : "false");
    });
    document.querySelectorAll(".plan-card [data-monthly]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + period);
    });
    document.querySelectorAll("[data-sticky-monthly]").forEach(function (el) {
      el.textContent = el.getAttribute("data-sticky-" + period);
    });
    document.querySelectorAll("[data-billing]").forEach(function (el) {
      el.hidden = el.getAttribute("data-billing") !== period;
    });
    document.querySelectorAll("[data-plan-checkout]").forEach(function (el) {
      var plan = el.getAttribute("data-plan-checkout");
      el.setAttribute("href", checkoutLinks[plan][period]);
    });
    var status = document.getElementById("billingStatus");
    if (status && announce) {
      status.textContent = period === "annual"
        ? "Showing annual pricing. Both plans are $0.00 today. After your 7-day free trial, Basic is $399 per year and Plus is $899 per year."
        : "Showing monthly pricing. Both plans are $0.00 today. After your 7-day free trial, Basic is $39.99 per month and Plus is $89.99 per month.";
    }
  };
  billingButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setBilling(button.getAttribute("data-billing-choice"), true);
    });
  });
  setBilling("monthly", false);

  // Footer year  // Footer year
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
})();
