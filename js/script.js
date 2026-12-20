(() => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  const greetingEl = document.getElementById("dynamicGreeting");
  const yearEl = document.getElementById("year");

  // Footer year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Dynamic time-based greeting
  if (greetingEl) {
    const hour = new Date().getHours();
    if (hour < 12) greetingEl.textContent = "Good morning";
    else if (hour < 18) greetingEl.textContent = "Good afternoon";
    else greetingEl.textContent = "Good evening";
  }

  // Theme switcher with localStorage persistence
  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    }
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });

  // Mobile navigation toggle
  menuToggle?.addEventListener("click", () => {
    const isOpen = siteNav?.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Project filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.style.display = matches ? "" : "none";
      });
    });
  });

  // Project modal
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalTech = document.getElementById("modalTech");
  const modalSummary = document.getElementById("modalSummary");
  const closeModalBtn = document.getElementById("closeModal");
  const modalBackdrop = document.getElementById("modalBackdrop");

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll(".open-modal").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      if (!card || !modal) return;
      modalTitle.textContent = card.dataset.title || "";
      modalTech.textContent = `Stack: ${card.dataset.tech || ""}`;
      modalSummary.textContent = card.dataset.summary || "";
      modal.hidden = false;
    });
  });

  closeModalBtn?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Client-side contact form validation
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formStatus = document.getElementById("formStatus");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const msgVal = messageInput.value.trim();

    if (nameVal.length < 2) {
      nameError.textContent = "Please enter at least 2 characters.";
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      emailError.textContent = "Please enter a valid email address.";
      valid = false;
    }

    if (msgVal.length < 10) {
      messageError.textContent = "Message should be at least 10 characters.";
      valid = false;
    }

    if (valid) {
      formStatus.textContent = "Message validated locally (no backend connected).";
      form.reset();
    }
  });
})();
