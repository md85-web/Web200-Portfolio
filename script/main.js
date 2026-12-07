/* Site-wide JavaScript: theme toggle, back-to-top, project filter, zone selector, form validation */
(function () {
  "use strict";

  /* 1. Dark / light theme toggle, remembered with localStorage */
  var root = document.documentElement;
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  var saved = safeGet("theme");
  if (saved) { root.setAttribute("data-bs-theme", saved); }
  var toggle = document.getElementById("themeToggle");
  function updateToggle() {
    if (!toggle) return;
    var dark = root.getAttribute("data-bs-theme") === "dark";
    toggle.textContent = dark ? "Light mode" : "Dark mode";
    toggle.setAttribute("aria-pressed", String(dark));
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-bs-theme", next);
      safeSet("theme", next);
      updateToggle();
    });
    updateToggle();
  }

  /* 2. Back-to-top button appears after scrolling */
  var back = document.getElementById("backTop");
  if (back) {
    window.addEventListener("scroll", function () {
      back.style.display = window.scrollY > 300 ? "block" : "none";
    });
    back.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* 3. Project filter (projects.html) */
  var filterBtns = document.querySelectorAll("[data-filter]");
  var items = document.querySelectorAll("[data-category]");
  var count = document.getElementById("projectCount");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      var shown = 0;
      filterBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      items.forEach(function (it) {
        var match = f === "all" || it.getAttribute("data-category").split(" ").indexOf(f) !== -1;
        it.classList.toggle("d-none", !match);
        if (match) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? " project shown" : " projects shown");
    });
  });

  /* 4. Dive zone selector (hilo-bay.html) */
  var zones = {
    A: { name: "Zone A: Carlsmith / Four Mile", text: "Shallow, sheltered shoreline area on the Hilo side of the bay. Good for testing basic swimming controls and fish behavior." },
    B: { name: "Zone B: Onekahakaha", text: "Reef flat with tide-pool style terrain, chosen where several habitat types meet in a small footprint." },
    C: { name: "Zone C: Puhi Bay", text: "Deeper terrain with more varied depth, used to test lighting, visibility fog and the photo-hunt challenge at range." },
    D: { name: "Zone D: Blonde Reef", text: "Offshore reef with interesting structure, selected for coral variety from the NOAA habitat layer." }
  };
  var zoneBtns = document.querySelectorAll("[data-zone]");
  var zoneOut = document.getElementById("zoneOutput");
  zoneBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var z = zones[btn.getAttribute("data-zone")];
      zoneBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      if (z && zoneOut) { zoneOut.innerHTML = "<h3 class='h5'></h3><p class='mb-0'></p>"; zoneOut.querySelector("h3").textContent = z.name; zoneOut.querySelector("p").textContent = z.text; }
    });
  });

  /* 5. Contact form validation (contact.html) */
  var form = document.getElementById("contactForm");
  if (form) {
    var msg = document.getElementById("message");
    var counter = document.getElementById("charCount");
    if (msg && counter) {
      msg.addEventListener("input", function () { counter.textContent = msg.value.length + " / 500"; });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = form.checkValidity();
      form.classList.add("was-validated");
      var result = document.getElementById("formResult");
      if (ok) {
        var name = document.getElementById("fullName").value.trim();
        result.className = "alert alert-success mt-3";
        result.textContent = "Thanks, " + name + "! This demo form runs in your browser only, so nothing was sent.";
        form.reset();
        form.classList.remove("was-validated");
        if (counter) counter.textContent = "0 / 500";
      } else {
        result.className = "alert alert-danger mt-3";
        result.textContent = "Please fix the highlighted fields and try again.";
      }
    });
  }
  /* 6. Photo lightbox (hab.html): click a prototype photo to enlarge it */
  var modalEl = document.getElementById("imgModal");
  if (modalEl && window.bootstrap) {
    var modal = new bootstrap.Modal(modalEl);
    var mImg = document.getElementById("imgModalImg");
    var mCap = document.getElementById("imgModalCaption");
    document.querySelectorAll(".gallery-img").forEach(function (img) {
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      function open() {
        mImg.src = img.getAttribute("src");
        mImg.alt = img.getAttribute("alt");
        mCap.textContent = img.getAttribute("data-caption") || "";
        modal.show();
      }
      img.addEventListener("click", open);
      img.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }
})();
