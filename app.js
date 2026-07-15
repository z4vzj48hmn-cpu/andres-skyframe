const revealTargets = document.querySelectorAll(".section-reveal");
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const videos = document.querySelectorAll("video");
const saveData = Boolean(navigator.connection?.saveData);

if (motionQuery.matches) {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
  videos.forEach((video) => {
    video.removeAttribute("autoplay");
    video.pause();
  });
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const heroVideo = document.querySelector("#hero-video");
const videoToggle = document.querySelector(".video-toggle");

if (heroVideo && videoToggle) {
  if (motionQuery.matches) {
    videoToggle.textContent = "Play video";
    videoToggle.setAttribute("aria-pressed", "true");
  }

  videoToggle.addEventListener("click", () => {
    if (heroVideo.paused) {
      heroVideo.play();
      videoToggle.textContent = "Pause video";
      videoToggle.setAttribute("aria-pressed", "false");
    } else {
      heroVideo.pause();
      videoToggle.textContent = "Play video";
      videoToggle.setAttribute("aria-pressed", "true");
    }
  });
}

const secondaryVideos = Array.from(videos).filter((video) => video !== heroVideo);

secondaryVideos.forEach((video) => {
  video.controls = true;

  if (saveData) {
    video.removeAttribute("autoplay");
    video.preload = "none";
    video.pause();
  }
});

if (!motionQuery.matches && !saveData && "IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;

        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.18 }
  );

  secondaryVideos.forEach((video) => videoObserver.observe(video));
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const leadForm = document.querySelector(".lead-form");
const formNote = document.querySelector("#form-note");

if (leadForm && formNote) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent = "Prototype only: the form is ready visually, but it is not connected yet. For now, use the Instagram link on this page to send the project details.";
  });
}

const btsCarousel = document.querySelector(".bts-carousel");

if (btsCarousel) {
  const slides = Array.from(btsCarousel.querySelectorAll("figure"));
  const previousButton = btsCarousel.querySelector(".previous");
  const nextButton = btsCarousel.querySelector(".next");
  const carouselStatus = btsCarousel.querySelector(".carousel-status");
  let currentSlide = 0;

  const showSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === currentSlide);
    });

    if (carouselStatus) {
      carouselStatus.textContent = `${currentSlide + 1} of ${slides.length}`;
    }
  };

  previousButton?.addEventListener("click", () => showSlide(currentSlide - 1));
  nextButton?.addEventListener("click", () => showSlide(currentSlide + 1));
}
