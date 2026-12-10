document.addEventListener("DOMContentLoaded", () => {
  const eventCardsContainer = document.getElementById("eventCardsContainer");
  const calendarMonthLabel = document.getElementById("calendarMonthLabel");
  const calendarGrid = document.getElementById("calendarGrid");
  const calendarHelperText = document.getElementById("calendarHelperText");
  const prevMonthBtn = document.getElementById("prevMonthBtn");
  const nextMonthBtn = document.getElementById("nextMonthBtn");
  const timeSlotsContainer = document.getElementById("timeSlotsContainer");

  const bookingForm = document.getElementById("bookingForm");
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("emailAddress");
  const phoneInput = document.getElementById("phoneNumber");
  const notesInput = document.getElementById("additionalNotes");

  const fullNameError = document.getElementById("fullNameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");

  const selectionSummary = document.getElementById("selectionSummary");
  const confirmationSection = document.getElementById("confirmationSection");
  const bookingReference = document.getElementById("bookingReference");
  const confirmedDetailsBox = document.getElementById("confirmedDetailsBox");
  const confirmedEventLine = document.getElementById("confirmedEventLine");
  const confirmedVisitorLine = document.getElementById("confirmedVisitorLine");

  const stepItems = Array.from(document.querySelectorAll(".step-item"));
  const stepLines = Array.from(document.querySelectorAll(".step-line"));

  const FALLBACK_EVENTS = [
    {
      id: "community-yoga",
      title: "Community yoga",
      category: "Fitness",
      month: "JAN",
      day: "18",
      dateLabel: "18 January 2027",
      time: "10:00 AM - 11:00 AM",
      description: "Enjoy a relaxing yoga session suitable for all fitness levels."
    },
    {
      id: "wellbeing-workshop",
      title: "Wellbeing Workshop",
      category: "Health",
      month: "JAN",
      day: "20",
      dateLabel: "20 January 2027",
      time: "2:00 PM - 3:00 PM",
      description: "Learn simple ways to improve your mental health and wellbeing."
    },
    {
      id: "family-fun-day",
      title: "Family Fun Day",
      category: "Family",
      month: "JAN",
      day: "25",
      dateLabel: "25 January 2027",
      time: "11:00 AM - 4:00 PM",
      description: "Enjoy fun activities, games and quality time with your family."
    },
    {
      id: "community-gardening",
      title: "Community Gardening",
      category: "Community",
      month: "JAN",
      day: "28",
      dateLabel: "28 January 2027",
      time: "10:00 AM - 12:00 PM",
      description: "Help grow a greener community while learning gardening skills and meeting new people."
    },
    {
      id: "youth-skills-workshops",
      title: "Youth Skills Workshops",
      category: "Education",
      month: "FEB",
      day: "02",
      dateLabel: "2 February 2027",
      time: "1:00 PM - 3:00 PM",
      description: "Build confidence, develop practical skills and connect with other young people."
    },
    {
      id: "community-walking-group",
      title: "Community Walking Group",
      category: "Fitness",
      month: "FEB",
      day: "05",
      dateLabel: "5 February 2027",
      time: "9:30 AM - 10:30 AM",
      description: "Enjoy a refreshing walk, stay active and meet friendly people in your community."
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

  let eventsData = [...FALLBACK_EVENTS];
  let selectedEvent = null;
  let selectedDateStr = "";
  let selectedTimeSlot = "";
  let currentYear = 2027;
  let currentMonthIndex = 0; // January 2027

  function updateStepper(activeStep) {
    stepItems.forEach((item) => {
      const stepNum = Number(item.dataset.step);
      item.classList.toggle("is-active", stepNum <= activeStep);
      item.classList.toggle("is-completed", stepNum < activeStep);
    });
    stepLines.forEach((line) => {
      const lineNum = Number(line.dataset.line);
      line.classList.toggle("is-active", lineNum < activeStep);
    });
  }

  function updateSelectionSummary() {
    if (!selectionSummary) return;

    if (!selectedEvent && !selectedDateStr && !selectedTimeSlot) {
      selectionSummary.textContent =
        "Selected: None yet — choose an event, date, and time slot.";
      return;
    }

    const evName = selectedEvent ? selectedEvent.title : "No event chosen";
    const dtText = selectedDateStr || "No date chosen";
    const tmText = selectedTimeSlot || "No time chosen";
    selectionSummary.textContent = `Selected: ${evName} • ${dtText} • ${tmText}`;
  }

  function renderTimeSlots() {
    if (!timeSlotsContainer) return;
    timeSlotsContainer.innerHTML = "";

    const primarySlot =
      selectedEvent && selectedEvent.time ? selectedEvent.time : "10:00 AM - 11:00 AM";
    const slots = [primarySlot, "12:30 PM - 1:30 PM", "3:30 PM - 4:30 PM"];

    slots.forEach((slot) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "time-slot-btn";
      if (selectedTimeSlot === slot) {
        btn.classList.add("is-selected");
      }
      btn.textContent = slot;

      btn.addEventListener("click", () => {
        selectedTimeSlot = slot;
        timeSlotsContainer.querySelectorAll(".time-slot-btn").forEach((b) => {
          b.classList.toggle("is-selected", b.textContent === slot);
        });
        updateSelectionSummary();
        updateStepper(3);
      });

      timeSlotsContainer.appendChild(btn);
    });
  }

  function renderCalendar() {
    if (!calendarGrid || !calendarMonthLabel) return;

    calendarMonthLabel.textContent = `${MONTH_NAMES[currentMonthIndex]} ${currentYear}`;
    calendarGrid.innerHTML = "";

    const firstDay = new Date(currentYear, currentMonthIndex, 1);
    const startWeekday = (firstDay.getDay() + 6) % 7; // Mon = 0
    const daysInMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();

    const shortCode = MONTH_SHORT[currentMonthIndex];
    const monthEvents = eventsData.filter(
      (ev) => (ev.month || "").toUpperCase() === shortCode
    );

    if (calendarHelperText) {
      if (monthEvents.length === 0) {
        calendarHelperText.textContent =
          "No events scheduled in this month. Use the arrows to return to January or February 2027.";
      } else {
        calendarHelperText.textContent =
          "Highlighted dates have scheduled events available to select.";
      }
    }

    for (let i = 0; i < startWeekday; i++) {
      const emptyCell = document.createElement("div");
      emptyCell.className = "cal-day is-empty";
      calendarGrid.appendChild(emptyCell);
    }

    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      const paddedDay = String(dayNum).padStart(2, "0");
      const fullDate = `${dayNum} ${MONTH_NAMES[currentMonthIndex]} ${currentYear}`;

      const dayBtn = document.createElement("button");
      dayBtn.type = "button";
      dayBtn.className = "cal-day";
      dayBtn.textContent = String(dayNum);

      const hasEvent = monthEvents.some(
        (ev) => String(ev.day).padStart(2, "0") === paddedDay
      );

      if (hasEvent) {
        dayBtn.classList.add("has-event");
      }
      if (selectedDateStr === fullDate) {
        dayBtn.classList.add("is-selected");
      }

      dayBtn.addEventListener("click", () => {
        selectedDateStr = fullDate;
        renderCalendar();
        updateSelectionSummary();
        updateStepper(3);
      });

      calendarGrid.appendChild(dayBtn);
    }
  }

  function selectEvent(ev) {
    selectedEvent = ev;

    if (ev.month) {
      const idx = MONTH_SHORT.indexOf(String(ev.month).toUpperCase());
      if (idx !== -1) {
        currentMonthIndex = idx;
      }
    }
    if (ev.dateLabel) {
      selectedDateStr = ev.dateLabel;
    }
    if (ev.time) {
      selectedTimeSlot = ev.time;
    }

    if (eventCardsContainer) {
      eventCardsContainer.querySelectorAll(".event-select-card").forEach((card) => {
        card.classList.toggle("is-selected", card.dataset.eventId === ev.id);
      });
    }

    renderCalendar();
    renderTimeSlots();
    updateSelectionSummary();
    updateStepper(2);
  }

  function renderEventCards() {
    if (!eventCardsContainer) return;
    eventCardsContainer.innerHTML = "";

    eventsData.forEach((ev) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "event-select-card";
      card.dataset.eventId = ev.id;
      if (selectedEvent && selectedEvent.id === ev.id) {
        card.classList.add("is-selected");
      }

      card.innerHTML = `
        <div class="event-card-top">
          <span class="event-badge">${ev.month} ${ev.day}</span>
          <span class="event-category">${ev.category || "Community"}</span>
        </div>
        <h3 class="event-card-title">${ev.title}</h3>
        <p class="event-card-meta">${ev.dateLabel} · ${ev.time}</p>
        <p class="event-card-desc">${ev.description || ""}</p>
      `;

      card.addEventListener("click", () => selectEvent(ev));
      eventCardsContainer.appendChild(card);
    });
  }

  async function initBookingData() {
    try {
      const response = await fetch("data/events.json");
      if (!response.ok) throw new Error("Could not fetch events.json");
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        eventsData = data;
      }
    } catch (error) {
      eventsData = [...FALLBACK_EVENTS];
    }

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("event");
    const initialEvent =
      eventsData.find((ev) => ev.id === requestedId) || eventsData[0];

    renderEventCards();
    if (initialEvent) {
      selectEvent(initialEvent);
    } else {
      renderCalendar();
      renderTimeSlots();
      updateSelectionSummary();
    }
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

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (fullNameError) fullNameError.textContent = "";
      if (emailError) emailError.textContent = "";
      if (phoneError) phoneError.textContent = "";

      const fullName = fullNameInput ? fullNameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const notes = notesInput ? notesInput.value.trim() : "";

      let isValid = true;

      if (!fullName) {
        if (fullNameError) fullNameError.textContent = "Please enter your full name.";
        isValid = false;
      }
      if (!email || !email.includes("@")) {
        if (emailError) emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }
      if (!phone) {
        if (phoneError) phoneError.textContent = "Please enter your phone number.";
        isValid = false;
      }
      if (!selectedEvent || !selectedDateStr || !selectedTimeSlot) {
        alert("Please make sure an event, date, and time slot are selected.");
        isValid = false;
      }

      if (!isValid) return;

      const randomNum = String(Math.floor(1000 + Math.random() * 9000));
      if (bookingReference) {
        bookingReference.textContent = `Booking Reference : THC-2027-${randomNum}`;
      }

      if (confirmedEventLine) {
        confirmedEventLine.innerHTML = `<strong>Booked Event:</strong> ${selectedEvent.title} on <strong>${selectedDateStr}</strong> (${selectedTimeSlot})`;
      }

      if (confirmedVisitorLine) {
        const notesSuffix = notes ? ` • Notes: ${notes}` : "";
        confirmedVisitorLine.innerHTML = `<strong>Attendee:</strong> ${fullName} (${email}, ${phone})${notesSuffix}`;
      }

      if (confirmedDetailsBox) {
        confirmedDetailsBox.removeAttribute("hidden");
      }

      updateStepper(4);

      if (confirmationSection) {
        confirmationSection.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  // Header Search Drawer, Mobile Menu & Login Demo
  const searchToggleBtn = document.getElementById("searchToggleBtn");
  const searchDrawer = document.getElementById("searchDrawer");
  const siteSearchForm = document.getElementById("siteSearchForm");
  const siteSearchInput = document.getElementById("siteSearchInput");
  const searchResultText = document.getElementById("searchResultText");

  const PAGE_ROUTES = [
    { keywords: ["home", "news", "garden"], url: "index.html" },
    { keywords: ["service", "mental", "family", "support"], url: "services.html" },
    { keywords: ["event", "yoga", "workshop", "calendar"], url: "events.html" },
    { keywords: ["resource", "guide", "article", "pdf"], url: "resources.html" },
    { keywords: ["faq", "question", "help"], url: "faq.html" },
    { keywords: ["contact", "email", "phone", "location"], url: "contact.html" }
  ];

  if (searchToggleBtn && searchDrawer) {
    searchToggleBtn.addEventListener("click", () => {
      const isHidden = searchDrawer.hasAttribute("hidden");
      if (isHidden) {
        searchDrawer.removeAttribute("hidden");
        if (siteSearchInput) siteSearchInput.focus();
      } else {
        searchDrawer.setAttribute("hidden", "");
      }
    });
  }

  if (siteSearchForm && siteSearchInput) {
    siteSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const q = siteSearchInput.value.trim().toLowerCase();
      const match = PAGE_ROUTES.find((r) => r.keywords.some((w) => q.includes(w)));
      if (match) {
        window.location.href = match.url;
      } else if (searchResultText) {
        searchResultText.textContent = `No page match for "${siteSearchInput.value.trim()}".`;
      }
    });
  }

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
      alert("Member Login is a front-end prototype preview. Complete Steps 1–3 below to book without logging in.");
    });
  }

  initBookingData();
});