// =====================================
// CAMPUS CONNECT - JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. MOBILE NAVIGATION MENU
  // =====================================

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );

    });

    navigation.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute(
          "aria-label",
          "Open navigation menu"
        );

      });

    });

  }


  // =====================================
  // 2. LIGHT AND DARK THEME
  // =====================================

  const themeButton = document.querySelector(".theme-toggle");

  const savedTheme = localStorage.getItem("campusConnectTheme");

  if (savedTheme === "dark") {

    document.body.classList.add("dark-theme");

  }

  if (themeButton) {

    themeButton.addEventListener("click", () => {

      document.body.classList.toggle("dark-theme");

      const currentTheme =
        document.body.classList.contains("dark-theme")
          ? "dark"
          : "light";

      localStorage.setItem(
        "campusConnectTheme",
        currentTheme
      );

      themeButton.setAttribute(
        "aria-label",
        currentTheme === "dark"
          ? "Switch to light theme"
          : "Switch to dark theme"
      );

    });

  }


  // =====================================
  // 3. EVENT CATEGORY FILTER
  // =====================================

  const filterButtons =
    document.querySelectorAll(".filter-button");

  const eventCards =
    document.querySelectorAll(".event-card");

  const emptyState =
    document.querySelector("#empty-state");

  if (filterButtons.length && eventCards.length) {

    filterButtons.forEach((button) => {

      button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        let visibleCount = 0;

        // Update active filter button
        filterButtons.forEach((item) => {

          const selected = item === button;

          item.classList.toggle("active", selected);

          item.setAttribute(
            "aria-pressed",
            String(selected)
          );

        });

        // Show matching events
        eventCards.forEach((card) => {

          const shouldShow =
            selectedCategory === "all" ||
            card.dataset.category === selectedCategory;

          card.hidden = !shouldShow;

          if (shouldShow) {
            visibleCount++;
          }

        });

        // Display message if no events match
        if (emptyState) {

          emptyState.hidden = visibleCount !== 0;

        }

      });

    });

  }


  // =====================================
  // 4. MEMBERSHIP FORM VALIDATION
  // =====================================

  const membershipForm =
    document.querySelector("#membership-form");

  if (membershipForm) {

    membershipForm.addEventListener("submit", (event) => {

      // Prevent normal form submission
      event.preventDefault();

      // Get form elements
      const name = document.querySelector("#full-name");

      const email = document.querySelector("#student-email");

      const programme = document.querySelector("#programme");

      const year = document.querySelector("#year");

      const consent = document.querySelector("#consent");

      const status = document.querySelector("#form-status");

      // Clear previous error messages
      document.querySelectorAll(".field-error").forEach((item) => {

        item.textContent = "";

      });

      status.textContent = "";

      let isValid = true;


      // Validate full name
      if (name.value.trim().length < 2) {

        document.querySelector("#name-error").textContent =
          "Please enter your full name.";

        isValid = false;

      }


      // Validate email
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {

        document.querySelector("#email-error").textContent =
          "Please enter a valid email address.";

        isValid = false;

      }


      // Validate programme
      if (!programme.value.trim()) {

        document.querySelector("#programme-error").textContent =
          "Please enter your programme.";

        isValid = false;

      }


      // Validate year of study
      if (!year.value) {

        document.querySelector("#year-error").textContent =
          "Please select your year of study.";

        isValid = false;

      }


      // Validate consent checkbox
      if (!consent.checked) {

        document.querySelector("#consent-error").textContent =
          "Please agree before submitting.";

        isValid = false;

      }


      // Display submission result
      if (isValid) {

        status.style.color = "#247448";

        status.textContent =
          "Thank you, " + name.value.trim() +
          "! Your form passed validation.";

        // Clear the form
        membershipForm.reset();

      } else {

        status.style.color = "#b33c36";

        status.textContent =
          "Please correct the highlighted fields.";

      }

    });

  }

});