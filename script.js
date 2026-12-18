const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  menuBtn.textContent = navLinks.classList.contains("active")
    ? "✕"
    : "☰";
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function(link) {
  link.addEventListener("click", function() {
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});

// Reveal sections when scrolling
const sections = document.querySelectorAll(
  ".intro, .destinations, .culture-section"
);

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

sections.forEach(function(section) {
  section.classList.add("reveal");
  observer.observe(section);
});