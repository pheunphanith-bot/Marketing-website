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
