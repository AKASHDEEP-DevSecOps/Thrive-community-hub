document.addEventListener("DOMContentLoaded", () => {
  const fullNameInput = document.getElementById("contactFullName");
  const emailInput = document.getElementById("contactEmail");
  const subjectInput = document.getElementById("contactSubject");
  const messageInput = document.getElementById("contactMessage");
  const submitBtnBox = document.getElementById("submitContactBtnBox");
  const feedbackEl = document.getElementById("contactFeedback");
  const loginBtnBox = document.getElementById("loginBtnBox");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const headerSearchBtn = document.getElementById("headerSearchBtn");

  function setFeedback(msg, isError = false) {
    if (!feedbackEl) return;
    feedbackEl.textContent = msg;
    feedbackEl.style.color = isError ? "#dc2626" : "#1d4ed8";
  }

  function handleContactSubmit() {
    const name = fullNameInput ? fullNameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const subject = subjectInput ? subjectInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    if (!name || !email || !subject || !message) {
      setFeedback("Please fill in your full name, email address, subject, and message.", true);
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      setFeedback("Please enter a valid email address.", true);
      return;
    }

    setFeedback(`Thank you, ${name}. Your message has been recorded for this front-end demo.`);
    if (fullNameInput) fullNameInput.value = "";
    if (emailInput) emailInput.value = "";
    if (subjectInput) subjectInput.value = "";
    if (messageInput) messageInput.value = "";
  }

  if (submitBtnBox) {
    submitBtnBox.addEventListener("click", handleContactSubmit);
    submitBtnBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") handleContactSubmit();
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

  if (headerSearchBtn) {
    headerSearchBtn.addEventListener("click", () => {
      window.location.href = "resources.html";
    });
  }
});