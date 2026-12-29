(function () {
  "use strict";
  var list = document.getElementById("tools-list");
  fetch("../links.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("Links unavailable"); return r.json(); })
    .then(function (links) {
      list.replaceChildren();
      // The newest appended links appear first.
      links.slice().reverse().forEach(function (item) {
        try {
          var url = new URL(item.url);
          if (url.protocol !== "https:" && url.protocol !== "http:") return;
          var li = document.createElement("li");
          var a = document.createElement("a");
          a.href = url.href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = item.title + " ↗";
          li.appendChild(a);
          if (item.description) {
            var p = document.createElement("p");
            p.textContent = item.description;
            li.appendChild(p);
          }
          list.appendChild(li);
        } catch (e) { /* Ignore invalid entries. */ }
      });
    })
    .catch(function () {
      list.replaceChildren();
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "https://higgsfield.ai/";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "Higgsfield ↗";
      li.appendChild(a);
      list.appendChild(li);
    });

  var status = document.getElementById("copy-status");
  document.querySelectorAll(".copy-btn").forEach(function (button) {
    button.addEventListener("click", async function () {
      var value = button.getAttribute("data-copy") || "";
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          throw new Error("Clipboard unavailable");
        }
      } catch (e) {
        var area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (err) {}
        area.remove();
        button.focus();
        if (!ok) {
          button.textContent = "Select and copy";
          status.textContent = "Copying failed. Select the text and copy it manually.";
          return;
        }
      }
      button.textContent = "Copied!";
      status.textContent = "Copied to clipboard.";
      setTimeout(function () { button.textContent = "Copy"; }, 1800);
    });
  });

  var tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function activate(tab, focus) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", selected ? "true" : "false");
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activate(tab, false);
      history.replaceState(null, "", "#" + tab.getAttribute("aria-controls"));
    });
    tab.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        activate(tabs[(index + 1) % tabs.length], true);
      }
    });
  });
  function syncHash() {
    if (!tabs.length) return;
    var id = location.hash.slice(1);
    var course = id.indexOf("basic-") === 0 ? "basic" : (id.indexOf("plus-") === 0 ? "plus" : null);
    if (course) {
      activate(document.getElementById("tab-" + course), false);
      var target = document.getElementById(id);
      if (target) requestAnimationFrame(function () { target.scrollIntoView({ behavior: "instant" }); });
    }
  }
  window.addEventListener("hashchange", syncHash);
  syncHash();

  document.querySelectorAll(".checklist input").forEach(function (box, index) {
    var key = "ai-money-2027-action-plan-" + index;
    try { box.checked = localStorage.getItem(key) === "1"; } catch (e) {}
    box.addEventListener("change", function () {
      try { localStorage.setItem(key, box.checked ? "1" : "0"); } catch (e) {}
    });
  });
})();
