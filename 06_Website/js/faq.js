document.addEventListener("DOMContentLoaded", () => {
  const faqSearchForm = document.getElementById("faqSearchForm");
  const faqSearchInput = document.getElementById("faqSearchInput");
  const faqResultStatus = document.getElementById("faqResultStatus");
  const faqAccordionList = document.getElementById("faqAccordionList");
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));

  // Accordion expand / collapse behavior
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question-btn");
    const panel = item.querySelector(".faq-answer-panel");
    if (!btn || !panel) return;

    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isExpanded));
      item.classList.toggle("is-open", !isExpanded);

      if (isExpanded) {
        panel.setAttribute("hidden", "");
      } else {
        panel.removeAttribute("hidden");
      }
    });
  });

  // Live FAQ search filtering
  function filterFaqs() {
    const query = (faqSearchInput ? faqSearchInput.value : "").trim().toLowerCase();
    let visibleCount = 0;

    faqItems.forEach((item) => {
      const questionText = (
        item.querySelector(".faq-question-text")?.textContent || ""
      ).toLowerCase();
      const answerText = (
        item.querySelector(".faq-answer-panel")?.textContent || ""
      ).toLowerCase();
      const keywords = (item.getAttribute("data-keywords") || "").toLowerCase();

      const matches =
        !query ||
        questionText.includes(query) ||
        answerText.includes(query) ||
        keywords.includes(query);

      item.style.display = matches ? "" : "none";
      if (matches) {
        visibleCount += 1;
      }
    });

    const existingEmpty = document.getElementById("faqEmptyNotice");
    if (existingEmpty) {
      existingEmpty.remove();
    }

    if (faqResultStatus) {
      if (!query) {
        faqResultStatus.textContent = `Showing all ${faqItems.length} frequently asked questions.`;
      } else {
        faqResultStatus.textContent = `Showing ${visibleCount} matching question${visibleCount === 1 ? "" : "s"} for "${faqSearchInput.value.trim()}".`;
      }
    }

    if (visibleCount === 0 && faqAccordionList) {
      const emptyBox = document.createElement("div");
      emptyBox.id = "faqEmptyNotice";
      emptyBox.className = "empty-faq-box";
      emptyBox.textContent = `No FAQs matched "${faqSearchInput.value.trim()}". Try searching for "booking", "free", "support", "cancel", or "online".`;
      faqAccordionList.appendChild(emptyBox);
    }
  }

  if (faqSearchForm) {
    faqSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      filterFaqs();
    });
  }

  if (faqSearchInput) {
    faqSearchInput.addEventListener("input", filterFaqs);
  }

  // Header Search Drawer & Navigation Routing
  const headerSearchToggleBtn = document.getElementById("headerSearchToggleBtn");
  const headerSearchDrawer = document.getElementById("headerSearchDrawer");
  const headerSearchForm = document.getElementById("headerSearchForm");
  const headerSearchInput = document.getElementById("headerSearchInput");
  const headerSearchStatus = document.getElementById("headerSearchStatus");

  const PAGE_ROUTES = [
    { keywords: ["home", "news", "garden"], url: "index.html", label: "Home Page" },
    { keywords: ["service", "mental", "family", "support"], url: "services.html", label: "Services Page" },
    { keywords: ["event", "yoga", "workshop", "calendar"], url: "events.html", label: "Events Page" },
    { keywords: ["book", "booking", "appointment", "slot"], url: "booking.html", label: "Booking Page" },
    { keywords: ["resource", "guide", "article", "pdf"], url: "resources.html", label: "Resources Page" },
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
        headerSearchStatus.textContent = `No direct page match for "${headerSearchInput.value.trim()}". Try "home", "services", or "events".`;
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
      alert("Member Login is a front-end prototype preview. To book a session without logging in, visit 'Booking'.");
    });
  }
});