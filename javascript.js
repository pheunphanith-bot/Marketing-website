// <!-- JavaScript for Mobile Menu (Slide Right) -->

const btn = document.getElementById("mobile-menu-btn");
const closeBtn = document.getElementById("mobile-menu-close");
const menu = document.getElementById("mobile-menu");
const backdrop = document.getElementById("mobile-backdrop");

// Function to open the menu
function openMenu() {
  menu.classList.remove("translate-x-full");
  menu.classList.add("translate-x-0");
  backdrop.classList.remove("opacity-0", "pointer-events-none");
  backdrop.classList.add("opacity-100", "pointer-events-auto");
  document.body.style.overflow = "hidden"; // Prevent background scrolling
}

// Function to close the menu
function closeMenu() {
  menu.classList.add("translate-x-full");
  menu.classList.remove("translate-x-0");
  backdrop.classList.add("opacity-0", "pointer-events-none");
  backdrop.classList.remove("opacity-100", "pointer-events-auto");
  document.body.style.overflow = ""; // Restore background scrolling
}

// Event Listeners
btn.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);
backdrop.addEventListener("click", closeMenu);

// Close menu when a link is clicked (good for single-page apps or smooth transitions)
const menuLinks = menu.querySelectorAll("a");
menuLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// <!-- Language Switcher Script -->

(function () {
  let currentLang = localStorage.getItem("astroship-lang") || "en";

  const langButtons = document.querySelectorAll(
    "#lang-toggle-desktop, #lang-toggle-mobile",
  );
  const langLabels = document.querySelectorAll(".lang-label");

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("astroship-lang", lang);
    document.documentElement.lang = lang === "km" ? "km" : "en";

    if (lang === "km") {
      document.body.classList.add("lang-km");
    } else {
      document.body.classList.remove("lang-km");
    }

    // Update all elements with data-en / data-km
    document.querySelectorAll("[data-en][data-km]").forEach((el) => {
      const text = el.getAttribute(`data-${lang}`);
      if (text) {
        if (text.includes("<br")) {
          el.innerHTML = text;
        } else {
          el.textContent = text;
        }
      }
    });

    // Update button label to show the language you can switch TO
    langLabels.forEach((label) => {
      label.textContent = lang === "en" ? "ខ្មែរ" : "English";
    });
  }

  // Toggle on button click
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "km" : "en";
      applyLanguage(nextLang);
    });
  });

  // Initialize saved language
  applyLanguage(currentLang);
})();
