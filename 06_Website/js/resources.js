document.addEventListener("DOMContentLoaded", () => {
  const FALLBACK_RESOURCES = [
    {
      id: "mental-health-resources",
      section: "category",
      title: "Mental Health Resources",
      actionLabel: "View Resources",
      targetUrl: "services.html",
      description: "Support guides, coping tools, and wellbeing services for everyday mental health."
    },
    {
      id: "family-support-resources",
      section: "category",
      title: "Family Support  Resources",
      actionLabel: "View Resources",
      targetUrl: "services.html",
      description: "Guidance and local family support options for parents, carers, and households."
    },
    {
      id: "fitness-guides",
      section: "category",
      title: "Fitness Guides",
      actionLabel: "View Resources",
      targetUrl: "events.html",
      description: "Beginner-friendly movement routines, walking groups, and active living sessions."
    },
    {
      id: "community-support",
      section: "category",
      title: "Community Support",
      actionLabel: "View Resources",
      targetUrl: "events.html",
      description: "Local workshops, gardening groups, and community connection programmes."
    },
    {
      id: "pdf-guide",
      section: "downloadable",
      title: "PDF Guide",
      actionLabel: "Download",
      fileName: "thrive-community-pdf-guide.txt",
      content: "Thrive Community Hub – PDF Guide\n\nPractical overview of community support, wellbeing habits, and hub sessions.\nContact: thrivecommunity@gmail.com | +44 1234 565069"
    },
    {
      id: "information-packs",
      section: "downloadable",
      title: "Information Packs",
      actionLabel: "Download",
      fileName: "thrive-community-information-packs.txt",
      content: "Thrive Community Hub – Information Packs\n\nHelpful information packs covering hub programmes, local support, and guidance.\nContact: thrivecommunity@gmail.com | +44 1234 565069"
    },
    {
      id: "care-resources",
      section: "downloadable",
      title: "Care Resources",
      actionLabel: "Download",
      fileName: "thrive-community-care-resources.txt",
      content: "Thrive Community Hub – Care Resources\n\nSupport notes and care resources for individuals and families in the community.\nContact: thrivecommunity@gmail.com | +44 1234 565069"
    },
    {
      id: "wellbeing-book",
      section: "downloadable",
      title: "Wellbeing book",
      actionLabel: "Download",
      fileName: "thrive-community-wellbeing-book.txt",
      content: "Thrive Community Hub – Wellbeing Book\n\nEveryday reflections and practical steps for personal and community wellbeing.\nContact: thrivecommunity@gmail.com | +44 1234 565069"
    }
  ];

  let resourcesData = [...FALLBACK_RESOURCES];

  const searchInput = document.getElementById("resourceSearchInput");
  const searchIconBtn = document.getElementById("resourceSearchIconBtn");
  const headerSearchBtn = document.getElementById("headerSearchBtn");
  const loginBtnBox = document.getElementById("loginBtnBox");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");

  function applySearchFilter() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const targets = Array.from(document.querySelectorAll("[data-resource-id]"));

    targets.forEach((el) => {
      const id = el.dataset.resourceId;
      const item = resourcesData.find((r) => r.id === id);
      const text = `${item ? item.title : ""} ${item ? item.description || "" : ""} ${el.textContent}`.toLowerCase();
      const matches = !query || text.includes(query);
      el.classList.toggle("is-filtered-out", !matches);
    });
  }

  function triggerResourceDownload(id) {
    const item = resourcesData.find((r) => r.id === id);
    const filename = (item && item.fileName) || `${id || "thrive-resource"}.txt`;
    const bodyText =
      (item && item.content) ||
      `Thrive Community Hub – ${(item && item.title) || "Resource"}\n\nDownloaded from Thrive Community Hub.`;

    const blob = new Blob([bodyText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  document.querySelectorAll("[data-download-id]").forEach((btn) => {
    const handleDownload = (e) => {
      e.preventDefault();
      triggerResourceDownload(btn.dataset.downloadId);
    };
    btn.addEventListener("click", handleDownload);
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") handleDownload(e);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applySearchFilter);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applySearchFilter();
      }
    });
  }

  if (searchIconBtn) {
    searchIconBtn.addEventListener("click", () => {
      if (searchInput) searchInput.focus();
      applySearchFilter();
    });
  }

  if (headerSearchBtn) {
    headerSearchBtn.addEventListener("click", () => {
      if (searchInput) {
        searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
        searchInput.focus();
      }
    });
  }

  if (loginBtnBox) {
    loginBtnBox.addEventListener("click", () => {
      alert("Member Login is a front-end prototype preview.");
    });
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }

  async function initResources() {
    try {
      const response = await fetch("data/resources.json");
      if (!response.ok) throw new Error("Failed to fetch resources.json");
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        resourcesData = data;
      }
    } catch (_) {
      resourcesData = [...FALLBACK_RESOURCES];
    }
    applySearchFilter();
  }

  initResources();
});