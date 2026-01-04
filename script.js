// script.js

// ===== Navigation Toggle (for mobile menus) =====
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.createElement("button");
  navToggle.textContent = "☰";
  navToggle.classList.add("nav-toggle");

  const nav = document.querySelector("nav");
  nav.insertBefore(navToggle, nav.firstChild);

  navToggle.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("show");
  });
});

// ===== Contact Form Submission =====
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // prevent page reload
      alert("Thank you for contacting Bishop Cipriano Kihangire SSS! We will get back to you soon.");
      form.reset();
    });
  }
});

// ===== Gallery Image Modal =====
document.addEventListener("DOMContentLoaded", () => {
  const galleryImages = document.querySelectorAll(".gallery-grid img");

  if (galleryImages.length > 0) {
    // Create modal elements
    const modal = document.createElement("div");
    modal.classList.add("modal");
    modal.innerHTML = `
      <span class="close">&times;</span>
      <img class="modal-content" id="modal-img">
    `;
    document.body.appendChild(modal);

    const modalImg = document.getElementById("modal-img");
    const closeBtn = modal.querySelector(".close");

    galleryImages.forEach(img => {
      img.addEventListener("click", () => {
        modal.style.display = "block";
        modalImg.src = img.src;
      });
    });

    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });

    // Close modal when clicking outside image
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });
  }
});

// ===== Home Page Button Interaction =====
document.addEventListener("DOMContentLoaded", () => {
  const heroButton = document.querySelector(".hero button");
  if (heroButton) {
    heroButton.addEventListener("mouseover", () => {
      heroButton.style.transform = "scale(1.1)";
    });
    heroButton.addEventListener("mouseout", () => {
      heroButton.style.transform = "scale(1)";
    });
  }
});
