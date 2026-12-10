document.addEventListener("DOMContentLoaded", () => {
  const FALLBACK_STORIES = [
    {
      id: "finding-confidence",
      category: "featured",
      title: "Finding Confidence Through Community",
      summary: "Mary joined our wellness workshops and says it has completely changed her life.",
      fullStory: "Mary joined our wellness workshops and says it has completely changed her life. By attending weekly sessions at Thrive Community Hub, she built steady routines, connected with supportive neighbours, and felt more confident in her day-to-day wellbeing."
    },
    {
      id: "building-stronger-network",
      category: "featured",
      title: "Building a Stronger Support Network",
      summary: "After attending our community events, James found new friends and support in his local area.",
      fullStory: "After attending our community events, James found new friends and support in his local area. What started as a single drop-in visit grew into lasting local connections and a welcoming support network right on his doorstep."
    },
    {
      id: "healthier-happier-life",
      category: "story",
      title: "A Healthier, Happier Life",
      summary: "Thanks to our services, Sarah has improved her mental health and wellbeing.",
      fullStory: "Thanks to our services, Sarah has improved her mental health and wellbeing. Having accessible guidance and a calm space to talk helped her feel more grounded and supported."
    },
    {
      id: "staying-active-later-life",
      category: "story",
      title: "Staying Active in Later Life",
      summary: "Our senior activities have helped David stay active, build friendships and feel more connected to his community.",
      fullStory: "Our senior activities have helped David stay active, build friendships and feel more connected to his community. Regular group sessions gave him new energy and a friendly routine to look forward to each week."
    },
    {
      id: "brighter-future-kids",
      category: "story",
      title: "A Brighter Future for Our Kids",
      summary: "Community support has helped Emma build confidence, succeed at school and enjoy a brighter future.",
      fullStory: "Community support has helped Emma build confidence, succeed at school and enjoy a brighter future. Encouragement and practical activities through the hub helped her grow in confidence both in and out of class."
    }
  ];

  let storiesData = [...FALLBACK_STORIES];

  const modalBackdrop = document.getElementById("storyModalBackdrop");
  const modalTitle = document.getElementById("storyModalTitle");
  const modalBody = document.getElementById("storyModalBody");
  const closeModalBtn = document.getElementById("closeStoryModalBtn");

  const shareStoryInput = document.getElementById("shareStoryInput");
  const submitStoryBtnBox = document.getElementById("submitStoryBtnBox");
  const loginBtnBox = document.getElementById("loginBtnBox");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const headerSearchBtn = document.getElementById("headerSearchBtn");

  function openStoryModal(storyId) {
    const story = storiesData.find((s) => s.id === storyId);
    if (!story || !modalBackdrop || !modalTitle || !modalBody) return;
    modalTitle.textContent = story.title;
    modalBody.textContent = story.fullStory || story.summary;
    modalBackdrop.removeAttribute("hidden");
  }

  function closeStoryModal() {
    if (modalBackdrop) {
      modalBackdrop.setAttribute("hidden", "");
    }
  }

  document.querySelectorAll("[data-story-id]").forEach((el) => {
    const trigger = () => openStoryModal(el.dataset.storyId);
    el.addEventListener("click", trigger);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") trigger();
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeStoryModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeStoryModal();
    });
  }

  function handleShareSubmit() {
    const text = (shareStoryInput ? shareStoryInput.value : "").trim();
    if (!text) {
      alert("Please write your story before submitting.");
      return;
    }
    alert("Thank you for sharing your story with Thrive Community Hub! (Front-end demo preview)");
    if (shareStoryInput) shareStoryInput.value = "";
  }

  if (submitStoryBtnBox) {
    submitStoryBtnBox.addEventListener("click", handleShareSubmit);
    submitStoryBtnBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") handleShareSubmit();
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

  async function initStories() {
    try {
      const response = await fetch("data/stories.json");
      if (!response.ok) throw new Error("Failed to load stories.json");
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        storiesData = data;
      }
    } catch (_) {
      storiesData = [...FALLBACK_STORIES];
    }
  }

  initStories();
});