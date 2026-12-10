document.addEventListener("DOMContentLoaded", () => {
  const pageRoot = document.getElementById("homePageRoot");
  const newsGrid = document.getElementById("communityNewsGrid");

  // Fallback news items if opened via file:// without a local HTTP server
  const FALLBACK_NEWS = [
    {
      id: "new-community-garden",
      title: "New Community Garden Opens",
      date: "Dec 10, 2026",
      image: "img/rectangle-184.png",
      link: "events.html"
    },
    {
      id: "free-health-wellbeing-workshop",
      title: "Free Health and Wellbeing Workshop",
      date: "Dec 21, 2026",
      image: "img/rectangle-188.png",
      link: "events.html"
    },
    {
      id: "volunteers-make-a-difference",
      title: "Volunteers Make a Difference",
      date: "Dec 29, 2026",
      image: "img/rectangle-189.png",
      link: "resources.html"
    }
  ];

  // 1. Render Community News cards from data/news.json
  function renderNewsCards(items) {
    if (!newsGrid) return;
    newsGrid.innerHTML = "";

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card news-card";
      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="news-image" />
        <div class="news-body">
          <h3 class="news-title">${item.title}</h3>
          <p class="news-date">🗓️ ${item.date}</p>
          <a href="${item.link || "events.html"}" class="btn-small">Learn More →</a>
        </div>
      `;
      newsGrid.appendChild(card);
    });
  }

  async function loadCommunityNews() {
    try {
      const response = await fetch("data/news.json");
      if (!response.ok) throw new Error("Failed to load news.json");
      const data = await response.json();
      renderNewsCards(Array.isArray(data) && data.length ? data : FALLBACK_NEWS);
    } catch (error) {
      renderNewsCards(FALLBACK_NEWS);
    }
  }

  loadCommunityNews();

  // 2. Accessibility Tools (A-, A+, Dark Mode)
  const decreaseFontBtn = document.getElementById("decreaseFontBtn");
  const increaseFontBtn = document.getElementById("increaseFontBtn");
  const darkModeToggleBtn = document.getElementById("darkModeToggleBtn");

  let fontScale = parseFloat(localStorage.getItem("thriveFontScale")) || 1;
  let isDarkMode = localStorage.getItem("thriveDarkMode") === "true";

  function applyAccessibilitySettings() {
    document.documentElement.style.setProperty("--home-font-scale", fontScale.toFixed(2));
    if (pageRoot) {
      pageRoot.classList.toggle("dark-mode", isDarkMode);
    }
    if (darkModeToggleBtn) {
      darkModeToggleBtn.setAttribute("aria-checked", String(isDarkMode));
    }
  }

  applyAccessibilitySettings();

  if (decreaseFontBtn) {
    decreaseFontBtn.addEventListener("click", () => {
      fontScale = Math.max(0.85, +(fontScale - 0.08).toFixed(2));
      localStorage.setItem("thriveFontScale", String(fontScale));
      applyAccessibilitySettings();
    });
  }

  if (increaseFontBtn) {
    increaseFontBtn.addEventListener("click", () => {
      fontScale = Math.min(1.25, +(fontScale + 0.08).toFixed(2));
      localStorage.setItem("thriveFontScale", String(fontScale));
      applyAccessibilitySettings();
    });
  }

  if (darkModeToggleBtn) {
    darkModeToggleBtn.addEventListener("click", () => {
      isDarkMode = !isDarkMode;
      localStorage.setItem("thriveDarkMode", String(isDarkMode));
      applyAccessibilitySettings();
    });
  }

  // 3. Header Search Drawer & Navigation Routing
  const headerSearchToggleBtn = document.getElementById("headerSearchToggleBtn");
  const headerSearchDrawer = document.getElementById("headerSearchDrawer");
  const headerSearchForm = document.getElementById("headerSearchForm");
  const headerSearchInput = document.getElementById("headerSearchInput");
  const headerSearchStatus = document.getElementById("headerSearchStatus");

  const PAGE_ROUTES = [
    { keywords: ["book", "booking", "appointment", "slot", "yoga"], url: "booking.html", label: "Booking Page" },
    { keywords: ["service", "mental", "family", "fitness", "support"], url: "services.html", label: "Services Page" },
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
        headerSearchStatus.textContent = `No direct page match for "${headerSearchInput.value.trim()}". Try "services", "events", or "booking".`;
      }
    });
  }

  // 4. "Search Services" Bar on Home Page
  const serviceSearchForm = document.getElementById("serviceSearchForm");
  const serviceSearchInput = document.getElementById("serviceSearchInput");
  const serviceSearchFeedback = document.getElementById("serviceSearchFeedback");

  if (serviceSearchForm && serviceSearchInput) {
    serviceSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = serviceSearchInput.value.trim();
      if (!query) {
        if (serviceSearchFeedback) {
          serviceSearchFeedback.textContent = "Type a service name (e.g., Mental Health, Family Support, Physical Activities) to search.";
        }
        return;
      }
      window.location.href = `services.html?q=${encodeURIComponent(query)}`;
    });
  }

  // 5. Mobile Menu & Login Button Demo Feedback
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
      alert("Member Login is a front-end prototype preview. To book a session without logging in, click 'Book Event'.");
    });
  }
});