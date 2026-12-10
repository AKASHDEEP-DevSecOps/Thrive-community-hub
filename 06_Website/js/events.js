document.addEventListener("DOMContentLoaded", () => {
  const featuredGridEl = document.getElementById("featuredEventsGrid");
  const upcomingGridEl = document.getElementById("upcomingEventsGrid");
  const statusEl = document.getElementById("eventsResultStatus");
  const searchForm = document.getElementById("eventSearchForm");
  const searchInput = document.getElementById("eventSearchInput");
  const clearFiltersBtn = document.getElementById("clearEventFiltersBtn");
  const filterCheckboxes = Array.from(
    document.querySelectorAll('#eventFilterOptions input[type="checkbox"]')
  );

  // Modern Date Picker Popover elements
  const pickerWrapper = document.getElementById("eventDatePickerWrapper");
  const datePickerTrigger = document.getElementById("datePickerTrigger");
  const selectedDateDisplay = document.getElementById("selectedDateDisplay");
  const clearDateFilterBtn = document.getElementById("clearDateFilterBtn");
  const calendarPopover = document.getElementById("calendarPopover");
  const calendarMonthLabel = document.getElementById("calendarMonthLabel");
  const calendarDaysGrid = document.getElementById("calendarDaysGrid");
  const prevMonthBtn = document.getElementById("prevMonthBtn");
  const nextMonthBtn = document.getElementById("nextMonthBtn");
  const selectedDatePreview = document.getElementById("selectedDateEventPreview");

  const FALLBACK_EVENTS = [
    {
      id: "community-yoga",
      title: "Community yoga",
      shortTitle: "Community Yoga",
      section: "featured",
      category: "Fitness",
      month: "JAN",
      day: "18",
      dateLabel: "18 January 2027",
      time: "10:00 AM - 11:00 AM",
      description: "Enjoy a relaxing yoga session suitable for all fitness levels.",
      bookingUrl: "booking.html?event=community-yoga"
    },
    {
      id: "wellbeing-workshop",
      title: "Wellbeing Workshop",
      shortTitle: "Wellbeing Workshop",
      section: "featured",
      category: "Health",
      month: "JAN",
      day: "20",
      dateLabel: "20 January 2027",
      time: "2:00 PM - 3:00 PM",
      description: "Learn simple ways to improve your mental health and wellbeing.",
      bookingUrl: "booking.html?event=wellbeing-workshop"
    },
    {
      id: "family-fun-day",
      title: "Family Fun Day",
      shortTitle: "Family Fun Day",
      section: "featured",
      category: "Family",
      month: "JAN",
      day: "25",
      dateLabel: "25 January 2027",
      time: "11:00 AM - 4:00 PM",
      description: "Enjoy fun activities, games and quality time with your family.",
      bookingUrl: "booking.html?event=family-fun-day"
    },
    {
      id: "community-gardening",
      title: "Community Gardening",
      shortTitle: "Community Gardening",
      section: "upcoming",
      category: "Community",
      month: "JAN",
      day: "28",
      dateLabel: "28 January 2027",
      time: "10:00 AM - 12:00 PM",
      description: "Help grow a greener community while learning gardening skills and meeting new people.",
      bookingUrl: "booking.html?event=community-gardening"
    },
    {
      id: "youth-skills-workshops",
      title: "Youth Skills Workshops",
      shortTitle: "Youth Skills",
      section: "upcoming",
      category: "Education",
      month: "FEB",
      day: "02",
      dateLabel: "2 February 2027",
      time: "1:00 PM - 3:00 PM",
      description: "Build confidence, develop practical skills and connect with other young people.",
      bookingUrl: "booking.html?event=youth-skills-workshops"
    },
    {
      id: "community-walking-group",
      title: "Community Walking Group",
      shortTitle: "Walking Group",
      section: "upcoming",
      category: "Fitness",
      month: "FEB",
      day: "05",
      dateLabel: "5 February 2027",
      time: "9:30 AM - 10:30 AM",
      description: "Enjoy a refreshing walk, stay active and meet friendly people in your community.",
      bookingUrl: "booking.html?event=community-walking-group"
    }
  ];

  const MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const MONTH_SHORT = [
    "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
    "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
  ];

  let allEvents = [...FALLBACK_EVENTS];
  let currentYear = 2027;
  let currentMonthIndex = 0; // January 2027
  let selectedDateKey = null; // e.g., "2027-JAN-18"

  function openPopover() {
    if (!calendarPopover || !datePickerTrigger) return;
    calendarPopover.removeAttribute("hidden");
    datePickerTrigger.setAttribute("aria-expanded", "true");
  }

  function closePopover() {
    if (!calendarPopover || !datePickerTrigger) return;
    calendarPopover.setAttribute("hidden", "");
    datePickerTrigger.setAttribute("aria-expanded", "false");
  }

  function getSelectedCategories() {
    return filterCheckboxes
      .filter((cb) => cb.checked)
      .map((cb) => cb.value.toLowerCase());
  }

  function createEventCard(ev) {
    const card = document.createElement("article");
    card.className = "event-card";
    card.innerHTML = `
      <div>
        <div class="event-card-top">
          <div class="event-date-badge">
            <span class="event-date-month">${ev.month}</span>
            <span class="event-date-day">${ev.day}</span>
          </div>
          <h3 class="event-card-title">${ev.title}</h3>
        </div>
        <p class="event-card-desc">"${ev.description}"</p>
      </div>
      <div class="event-card-footer">
        <a href="${ev.bookingUrl || "booking.html"}" class="book-pill-btn">Book Now →</a>
        <div class="event-meta">
          <span class="event-meta-line">
            <img src="img/icon-5.svg" alt="" class="meta-cal-icon" />
            <span>${ev.dateLabel}</span>
          </span>
          <span class="event-meta-line">
            <span class="meta-clock-glyph" aria-hidden="true">◷</span>
            <span>${ev.time}</span>
          </span>
        </div>
      </div>
    `;
    return card;
  }

  function renderEventLists() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const selectedCategories = getSelectedCategories();

    const filtered = allEvents.filter((ev) => {
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes((ev.category || "").toLowerCase());

      const matchesQuery =
        !query ||
        (ev.title || "").toLowerCase().includes(query) ||
        (ev.category || "").toLowerCase().includes(query) ||
        (ev.description || "").toLowerCase().includes(query) ||
        (ev.dateLabel || "").toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });

    if (statusEl) {
      if (selectedCategories.length === 0 && !query) {
        statusEl.textContent = `Showing all ${filtered.length} community events.`;
      } else {
        statusEl.textContent = `Showing ${filtered.length} matching event${filtered.length === 1 ? "" : "s"}.`;
      }
    }

    const featured = filtered.filter((ev) => ev.section === "featured");
    const upcoming = filtered.filter((ev) => ev.section !== "featured");

    if (featuredGridEl) {
      featuredGridEl.innerHTML = "";
      if (featured.length === 0) {
        featuredGridEl.innerHTML = `<div class="empty-events-box">No featured events match your current search or filter.</div>`;
      } else {
        featured.forEach((ev) => featuredGridEl.appendChild(createEventCard(ev)));
      }
    }

    if (upcomingGridEl) {
      upcomingGridEl.innerHTML = "";
      if (upcoming.length === 0) {
        upcomingGridEl.innerHTML = `<div class="empty-events-box">No upcoming events match your current search or filter.</div>`;
      } else {
        upcoming.forEach((ev) => upcomingGridEl.appendChild(createEventCard(ev)));
      }
    }
  }

  function updateSelectedDatePreview(dayNumber, shortMonthCode, yearNum, matchingEvents) {
    if (!selectedDatePreview) return;

    const fullDateText = `${dayNumber} ${MONTH_NAMES[currentMonthIndex]} ${yearNum}`;
    if (selectedDateDisplay) {
      selectedDateDisplay.textContent = fullDateText;
    }
    if (clearDateFilterBtn) {
      clearDateFilterBtn.removeAttribute("hidden");
    }

    if (matchingEvents.length > 0) {
      const ev = matchingEvents[0];
      selectedDatePreview.innerHTML = `
        <div>
          <strong>${fullDateText}: ${ev.title}</strong>
          <div style="color: #475569; font-size: 0.9rem; margin-top: 4px;">
            ${ev.time} · ${ev.description}
          </div>
        </div>
        <a href="${ev.bookingUrl || "booking.html"}" class="book-pill-btn">Book This Event →</a>
      `;
    } else {
      selectedDatePreview.innerHTML = `
        <div>
          <strong>${fullDateText}</strong>
          <div style="color: #475569; font-size: 0.9rem; margin-top: 4px;">
            No scheduled group event on this date — you can still request a 1-to-1 wellbeing slot.
          </div>
        </div>
        <a href="booking.html" class="book-pill-btn">Book 1-to-1 Slot →</a>
      `;
    }
    selectedDatePreview.removeAttribute("hidden");
  }

  function renderCalendar() {
    if (!calendarDaysGrid || !calendarMonthLabel) return;

    calendarMonthLabel.textContent = `${MONTH_NAMES[currentMonthIndex]} ${currentYear}`;
    calendarDaysGrid.innerHTML = "";

    const firstOfMonth = new Date(currentYear, currentMonthIndex, 1);
    const startWeekday = (firstOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonthIndex, 0).getDate();

    const shortMonthCode = MONTH_SHORT[currentMonthIndex];
    const monthEvents = allEvents.filter(
      (ev) => (ev.month || "").toUpperCase() === shortMonthCode
    );

    const totalCells = startWeekday + daysInMonth > 35 ? 42 : 35;

    for (let i = 0; i < totalCells; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "popover-day-btn";

      let dayNumber = 0;
      let isOutside = false;

      if (i < startWeekday) {
        dayNumber = daysInPrevMonth - startWeekday + i + 1;
        isOutside = true;
      } else if (i >= startWeekday + daysInMonth) {
        dayNumber = i - (startWeekday + daysInMonth) + 1;
        isOutside = true;
      } else {
        dayNumber = i - startWeekday + 1;
      }

      btn.textContent = String(dayNumber);

      if (isOutside) {
        btn.classList.add("outside-month");
        btn.disabled = true;
      } else {
        const paddedDay = String(dayNumber).padStart(2, "0");
        const dateKey = `${currentYear}-${shortMonthCode}-${paddedDay}`;
        const matchingEvents = monthEvents.filter(
          (ev) => String(ev.day).padStart(2, "0") === paddedDay
        );

        if (matchingEvents.length > 0) {
          btn.classList.add("has-event");
          btn.title = `${matchingEvents[0].title} (${matchingEvents[0].time})`;
        }

        if (selectedDateKey === dateKey) {
          btn.classList.add("is-selected");
        }

        btn.addEventListener("click", () => {
          selectedDateKey = dateKey;
          renderCalendar();
          updateSelectedDatePreview(dayNumber, shortMonthCode, currentYear, matchingEvents);
          closePopover();
        });
      }

      calendarDaysGrid.appendChild(btn);
    }
  }

  function resetFiltersAndSearch() {
    filterCheckboxes.forEach((cb) => {
      cb.checked = false;
    });
    if (searchInput) {
      searchInput.value = "";
    }
    renderEventLists();
  }

  async function loadEventsData() {
    try {
      const response = await fetch("data/events.json");
      if (!response.ok) throw new Error("Failed to load events.json");
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        allEvents = data;
      }
    } catch (error) {
      allEvents = [...FALLBACK_EVENTS];
    }

    renderEventLists();
    renderCalendar();
  }

  // Toggle calendar popover on button click
  if (datePickerTrigger && calendarPopover) {
    datePickerTrigger.addEventListener("click", () => {
      const isHidden = calendarPopover.hasAttribute("hidden");
      if (isHidden) {
        openPopover();
      } else {
        closePopover();
      }
    });
  }

  if (clearDateFilterBtn) {
    clearDateFilterBtn.addEventListener("click", () => {
      selectedDateKey = null;
      if (selectedDateDisplay) {
        selectedDateDisplay.textContent = "Select Event Date (Jan 2027)";
      }
      clearDateFilterBtn.setAttribute("hidden", "");
      if (selectedDatePreview) {
        selectedDatePreview.setAttribute("hidden", "");
      }
      renderCalendar();
    });
  }

  // Close popover when clicking outside or pressing Escape
  document.addEventListener("click", (event) => {
    if (pickerWrapper && !pickerWrapper.contains(event.target)) {
      closePopover();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePopover();
    }
  });

  filterCheckboxes.forEach((cb) => {
    cb.addEventListener("change", renderEventLists);
  });

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      renderEventLists();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", renderEventLists);
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", resetFiltersAndSearch);
  }

  if (prevMonthBtn) {
    prevMonthBtn.addEventListener("click", () => {
      currentMonthIndex -= 1;
      if (currentMonthIndex < 0) {
        currentMonthIndex = 11;
        currentYear -= 1;
      }
      renderCalendar();
    });
  }

  if (nextMonthBtn) {
    nextMonthBtn.addEventListener("click", () => {
      currentMonthIndex += 1;
      if (currentMonthIndex > 11) {
        currentMonthIndex = 0;
        currentYear += 1;
      }
      renderCalendar();
    });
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
    { keywords: ["book", "booking", "appointment", "slot"], url: "booking.html", label: "Booking Page" },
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
        headerSearchStatus.textContent = `No direct page match for "${headerSearchInput.value.trim()}". Try "home", "services", or "booking".`;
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
      alert("Member Login is a front-end prototype preview. To book a session without logging in, click 'Book Now →' on any event or visit 'Booking'.");
    });
  }

  loadEventsData();
});