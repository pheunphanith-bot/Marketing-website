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

// <!-- Modern Scroll, Navbar & Reveal Animations Script -->
// <>
// 1. Sticky Navbar Glassmorphism on Scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    navbar.classList.add(
      "bg-white/85",
      "backdrop-blur-md",
      "shadow-sm",
      "border-gray-200/70",
      "py-4",
    );
    navbar.classList.remove("py-5", "border-transparent");
  } else {
    navbar.classList.remove(
      "bg-white/85",
      "backdrop-blur-md",
      "shadow-sm",
      "border-gray-200/70",
      "py-4",
    );
    navbar.classList.add("py-5", "border-transparent");
  }
});

// 2. IntersectionObserver for Scroll Reveal
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  },
);

revealElements.forEach((el) => revealObserver.observe(el));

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

    // Update text elements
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

    // Update form placeholders if any exist
    document
      .querySelectorAll("[data-placeholder-en][data-placeholder-km]")
      .forEach((input) => {
        const placeholder = input.getAttribute(`data-placeholder-${lang}`);
        if (placeholder) {
          input.setAttribute("placeholder", placeholder);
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
