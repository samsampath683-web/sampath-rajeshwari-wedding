(() => {
  const languageButtons = document.querySelectorAll("[data-language]");
  const translatable = document.querySelectorAll("[data-ta][data-en]");

  function setLanguage(language) {
    const key = language === "en" ? "en" : "ta";
    document.documentElement.lang = key;
    translatable.forEach((element) => {
      element.textContent = element.dataset[key];
    });
    languageButtons.forEach((button) => {
      const active = button.dataset.language === key;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.title = key === "en"
      ? "J. Sampath & D. Rajeshwari | Wedding Invitation"
      : "ஜெ. சம்பத் & டி. ராஜேஸ்வரி · திருமண அழைப்பிதழ்";
    try { localStorage.setItem("wedding-language", key); } catch {}
  }

  let savedLanguage = "ta";
  try { savedLanguage = localStorage.getItem("wedding-language") || "ta"; } catch {}
  setLanguage(savedLanguage);
  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -48px 0px" });
    revealItems.forEach((item, index) => {
      item.style.setProperty("--reveal-order", index % 4);
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const weddingDate = new Date("2027-01-28T07:30:00+05:30").getTime();
  const countdownNodes = {
    days: document.getElementById("count-days"),
    hours: document.getElementById("count-hours"),
    minutes: document.getElementById("count-minutes"),
    seconds: document.getElementById("count-seconds")
  };
  function updateCountdown() {
    const remaining = Math.max(0, weddingDate - Date.now());
    countdownNodes.days.textContent = String(Math.floor(remaining / 86400000)).padStart(2, "0");
    countdownNodes.hours.textContent = String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0");
    countdownNodes.minutes.textContent = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0");
    countdownNodes.seconds.textContent = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  let scrollFrame = 0;
  function updateScrollProgress() {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? window.scrollY / range : 0;
      document.documentElement.style.setProperty("--page-progress", progress);
      scrollFrame = 0;
    });
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canTilt) {
    document.querySelectorAll(".portrait-frame, .person-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        card.style.setProperty("--tilt-x", (x * 8).toFixed(2) + "deg");
        card.style.setProperty("--tilt-y", (-y * 7).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  const petalField = document.getElementById("petal-field");
  if (petalField && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const petals = ["✿", "❋", "✽"];
    for (let i = 0; i < 12; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.textContent = petals[i % petals.length];
      petal.style.left = (4 + Math.random() * 92) + "%";
      petal.style.setProperty("--fall-delay", (-Math.random() * 18) + "s");
      petal.style.setProperty("--fall-duration", (16 + Math.random() * 12) + "s");
      petal.style.setProperty("--drift", (-50 + Math.random() * 100) + "px");
      petalField.appendChild(petal);
    }
  }
})();
