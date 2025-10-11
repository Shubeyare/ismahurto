// Interactive functionality for the Ismahurto book launch page

document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling for anchor links
  const scrollLinks = document.querySelectorAll('a[href^="#"]');
  scrollLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Add click handlers for CTA buttons
  const primaryButton = document.querySelector(".cta-button.primary");
  const secondaryButton = document.querySelector(".cta-button.secondary");

  if (primaryButton) {
    primaryButton.addEventListener("click", function () {
      // Add your RSVP functionality here
      alert(
        "RSVP functionality would be implemented here. This could open a modal, redirect to a form, or integrate with an event management system."
      );
    });
  }

  if (secondaryButton) {
    secondaryButton.addEventListener("click", function () {
      // Smooth scroll to the event details section
      const eventDetailsSection = document.getElementById(
        "event-details-section"
      );
      if (eventDetailsSection) {
        eventDetailsSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }

  // Parallax effect for floating elements
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll(
      ".floating-star, .floating-pattern"
    );

    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + index * 0.1;
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });

  // Book cover 3D effect on hover
  const bookCover = document.querySelector(".book-cover");
  if (bookCover) {
    bookCover.addEventListener("mouseenter", function () {
      this.style.transform = "rotateY(-15deg) rotateX(5deg) scale(1.05)";
      this.style.transition = "transform 0.5s ease";
    });

    bookCover.addEventListener("mouseleave", function () {
      this.style.transform = "rotateY(-5deg) rotateX(0deg) scale(1)";
    });
  }

  // Add typing effect to the main title
  function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = "";

    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }

    type();
  }

  // Initialize typing effect for the main title (optional)
  // Uncomment the lines below if you want a typing effect

  const mainTitle = document.querySelector(".title-line-1");
  if (mainTitle) {
    const originalText = mainTitle.textContent;
    setTimeout(() => {
      typeWriter(mainTitle, originalText, 150);
    }, 1000);
  }

  // Enhanced entrance animations with staggered timing
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -80px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        entry.target.classList.add("animate-in");
      }
    });
  }, observerOptions);

  // Observe elements for animation with staggered delays
  const animatedElements = document.querySelectorAll(
    ".detail-item, .cta-button, .social-section"
  );
  animatedElements.forEach((element, index) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(24px)";
    element.style.transition = `opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
    observer.observe(element);
  });

  // Separate observer for copyright section with different settings
  const copyrightObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -20px 0px",
    }
  );

  const copyrightContent = document.querySelector(".copyright-content");
  if (copyrightContent) {
    copyrightContent.style.opacity = "0";
    copyrightContent.style.transform = "translateY(20px)";
    copyrightContent.style.transition =
      "opacity 0.6s ease, transform 0.6s ease";
    copyrightObserver.observe(copyrightContent);
  }

  // Remove problematic parallax effect that was causing overlapping
  // Keeping this section for future reference but disabled

  // Add ripple effect to buttons
  function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.classList.add("ripple");

    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  // Add ripple effect to all buttons
  const buttons = document.querySelectorAll(".cta-button");
  buttons.forEach((button) => {
    button.addEventListener("click", createRipple);
  });

  // Add CSS for ripple effect
  const style = document.createElement("style");
  style.textContent = `
        .cta-button {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);

  // Countdown timer functionality
  function updateCountdown() {
    const eventDate = new Date("October 16, 2025 18:30:00").getTime();
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance > 0) {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      const daysElement = document.getElementById('days');
      const hoursElement = document.getElementById('hours');
      const minutesElement = document.getElementById('minutes');
      const secondsElement = document.getElementById('seconds');

      if (daysElement) daysElement.textContent = String(days).padStart(2, '0');
      if (hoursElement) hoursElement.textContent = String(hours).padStart(2, '0');
      if (minutesElement) minutesElement.textContent = String(minutes).padStart(2, '0');
      if (secondsElement) secondsElement.textContent = String(seconds).padStart(2, '0');
    } else {
      const countdownElements = document.querySelectorAll('.countdown-number');
      countdownElements.forEach(element => {
        element.textContent = '00';
      });

      const countdownTimer = document.getElementById('countdown-timer');
      if (countdownTimer) {
        countdownTimer.innerHTML = '<div class="event-ended">Event has started!</div>';
      }
    }
  }

  // Update countdown every second
  setInterval(updateCountdown, 1000);
  updateCountdown(); // Initial call



  // Gallery orientation detection and lazy loading
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryItems.length) {
    galleryItems.forEach((item) => {
      const img = item.querySelector('img');
      if (img) {
        // Add lazy loading
        img.setAttribute('loading', 'lazy');
        img.setAttribute('decoding', 'async');
        
        const detectOrientation = () => {
          const width = img.naturalWidth || img.width;
          const height = img.naturalHeight || img.height;
          
          if (width && height) {
            // Remove existing orientation classes
            item.classList.remove('landscape', 'portrait');
            
            // Determine orientation based on aspect ratio
            const aspectRatio = width / height;
            if (aspectRatio > 1.2) {
              item.classList.add('landscape');
            } else if (aspectRatio < 0.8) {
              item.classList.add('portrait');
            }
            // Square images (0.8 <= ratio <= 1.2) get no class, use default styling
          }
        };

        if (img.complete && img.naturalWidth) {
          detectOrientation();
        } else {
          img.addEventListener('load', detectOrientation, { once: true });
        }
      }
    });
  }

  // Add keyboard navigation support
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      const focusedElement = document.activeElement;
      if (focusedElement.classList.contains("cta-button")) {
        e.preventDefault();
        focusedElement.click();
      }
    }
  });

  // Add loading animation
  window.addEventListener("load", function () {
    document.body.classList.add("loaded");
  });
});

// Add CSS for loading animation
const loadingStyle = document.createElement("style");
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(loadingStyle);
