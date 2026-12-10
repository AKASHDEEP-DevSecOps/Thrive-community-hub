document.addEventListener("DOMContentLoaded", () => {
  const detailListEl = document.getElementById("servicesDetailList");
  const statusEl = document.getElementById("servicesResultStatus");
  const searchForm = document.getElementById("serviceSearchForm");
  const searchInput = document.getElementById("serviceSearchInput");
  const clearFiltersBtn = document.getElementById("clearFiltersBtn");
  const filterCheckboxes = Array.from(
    document.querySelectorAll('#serviceFilterOptions input[type="checkbox"]')
  );

  const FALLBACK_SERVICES = [
    {
      id: "mental-health-services",
      title: "Mental Health Services",
      category: "Mental Health",
      description: "Access community support and wellbeing workshops to support your mental health.",
      image: "img/rectangle-198.png",
      link: "booking.html"
    },
    {
      id: "family-support-services",
      title: "Family Support Services",
      category: "Family Support",
      description: "Find guidance, parenting support and family activities to help families grow stronger together.",
      image: "img/rectangle-201.png",
      link: "booking.html"
    },
    {
      id: "physical-activities",
      title: "Physical Activities",
      category: "Physical Activities",
      description: "Stay active and healthy with our community yoga sessions and fitness programmes.",
      image: "img/rectangle-205.png",
      link: "booking.html"
    }
  ];

  let allServices = [...FALLBACK_SERVICES];

  function getSelectedCategories() {
    return filterCheckboxes
      .filter((cb) => cb.checked)
      .map((cb) => cb.value.toLowerCase());
  }

  function renderServices() {
    if (!detailListEl) return;

    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const selectedCategories = getSelectedCategories();

    const filtered = allServices.filter((service) => {
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes((service.category || "").toLowerCase());

      const matchesQuery =
        !query ||
        (service.title || "").toLowerCase().includes(query) ||
        (service.category || "").toLowerCase().includes(query) ||
        (service.description || "").toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });

    if (statusEl) {
      if (selectedCategories.length === 0 && !query) {
        statusEl.textContent = `Showing all ${filtered.length} listed services.`;
      } else {
        statusEl.textContent = `Showing ${filtered.length} matching service${filtered.length === 1 ? "" : "s"}.`;
      }
    }

    detailListEl.innerHTML = "";

    if (filtered.length === 0) {
      detailListEl.innerHTML = `
        <div class="empty-services-card">
          <h3>No matching services found</h3>
          <p>Try clearing your search text or selecting another filter category.</p>
          <button type="button" class="btn-small" id="emptyResetBtn">Reset Search &amp; Filters</button>
        </div>
      `;

      const emptyResetBtn = document.getElementById("emptyResetBtn");
      if (emptyResetBtn) {
        emptyResetBtn.addEventListener("click", resetFiltersAndSearch);
      }
      return;
    }

    filtered.forEach((service, index) => {
      const row = document.createElement("article");
      row.className = "service-detail-row";
      const pillExtraClass = index === 0 ? " mono-label" : "";

      row.innerHTML = `
        <div class="service-detail-copy">
          <h3 class="service-detail-title">${service.title}</h3>
          <p class="service-detail-desc">${service.description}</p>
          <a href="${service.link || "booking.html"}" class="pill-btn${pillExtraClass}">Learn More →</a>
        </div>
        <img src="${service.image}" alt="${service.title}" class="service-detail-image" />
      `;
      detailListEl.appendChild(row);
    });
  }

  function resetFiltersAndSearch() {
    filterCheckboxes.forEach((cb) => {
      cb.checked = false;
    });
    if (searchInput) {
      searchInput.value = "";
    }
    renderServices();
  }

  async function loadServicesData() {
    try {
      const response = await fetch("data/services.json");
      if (!response.ok) throw new Error("Failed to load services.json");
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        allServices = data;
      }
    } catch (error) {
      allServices = [...FALLBACK_SERVICES];
    }

    // Apply ?q= query string if arriving from Home page search
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q");
    if (initialQuery && searchInput) {
      searchInput.value = initialQuery;
    }

    renderServices();
  }

  filterCheckboxes.forEach((cb) => {
    cb.addEventListener("change", renderServices);
  });

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      renderServices();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", renderServices);
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", resetFiltersAndSearch);
  }

  // Clicking "Learn More →" on top Explore cards filters & scrolls to matching section
  document.querySelectorAll("[data-jump-category]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetCat = link.getAttribute("data-jump-category");
      filterCheckboxes.forEach((cb) => {
        cb.checked = cb.value === targetCat;
      });
      renderServices();
    });
  });

  // Header Search Drawer & Navigation Routing
  const headerSearchToggleBtn = document.getElementById("headerSearchToggleBtn");
  const headerSearchDrawer = document.getElementById("headerSearchDrawer");
  const headerSearchForm = document.getElementById("headerSearchForm");
  const headerSearchInput = document.getElementById("headerSearchInput");
  const headerSearchStatus = document.getElementById("headerSearchStatus");

  const PAGE_ROUTES = [
    { keywords: ["home", "news", "garden"], url: "index.html", label: "Home Page" },
    { keywords: ["book", "booking", "appointment", "slot", "yoga"], url: "booking.html", label: "Booking Page" },
    { keywords: ["event", "workshop", "calendar", "activity"], url: "events.html", label: "Events Page" },
    { keywords: ["resource", "guide", "article", "pdf"], url: "resources.html", label: "Resources Page" },
    { keywords: ["faq", "question", "help"], url: "faq.html", label: "FAQ Page" },
    { keywords: ["contact", "email", "phone", "address", "location"], url: "contact.html", label: "Contact Page" }
  ];

  if (headerSearchToggleBtn && headerSearchDrawer) {
    headerSearchToggleBtn.addEventListener("click", () => {
      const isHidden = headerSearchDrawer.hasAttribute("hidden");
      if (isHidden) {
        headerSearchDrawer.removeAttribute("hidden");
        if (headerSearchInput) headerSearchInput.focus();
      } else {
        headerSearchDrawer.setAttribute("hidden", "");
      }
    });
  }

  if (headerSearchForm && headerSearchInput) {
    headerSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = headerSearchInput.value.trim().toLowerCase();
      if (!query) {
        if (headerSearchStatus) headerSearchStatus.textContent = "Please enter a search term.";
        return;
      }

      const match = PAGE_ROUTES.find((route) =>
        route.keywords.some((word) => query.includes(word))
      );

      if (match) {
        window.location.href = match.url;
      } else if (headerSearchStatus) {
        headerSearchStatus.textContent = `No direct page match for "${headerSearchInput.value.trim()}". Try "home", "events", or "booking".`;
      }
    });
  }

  // Mobile Menu & Login Button Demo Feedback
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.querySelector(".nav-links");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("is-open");
    });
  }

  const loginDemoBtn = document.getElementById("loginDemoBtn");
  if (loginDemoBtn) {
    loginDemoBtn.addEventListener("click", () => {
      alert("Member Login is a front-end prototype preview. To book a session without logging in, click 'Learn More →' on a service or visit 'Events'.");
    });
  }

  loadServicesData();
});