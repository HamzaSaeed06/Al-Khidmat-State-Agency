/**
 * AL-KHIDMAT REAL ESTATE AGENCY
 * Interactions JavaScript
 * 
 * Handles scroll reveal animations, form handling, and user interactions
 */

/**
 * Initialize Scroll Reveal Animations
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  if (revealElements.length === 0) return;
  
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    // If user prefers reduced motion, show all elements immediately
    revealElements.forEach(el => el.classList.add('active'));
    return;
  }
  
  // Intersection Observer for scroll reveal
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Optional: unobserve after reveal (one-time animation)
        // revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * Initialize Form Handling
 */
function initFormHandling() {
  const contactForm = document.querySelector('.contact-form form') || document.querySelector('#contactForm');
  
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', handleFormSubmit);
  
  // Real-time validation
  const inputs = contactForm.querySelectorAll('.form-input, .form-textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });
    
    input.addEventListener('input', function() {
      // Clear error on input
      if (this.classList.contains('error')) {
        this.classList.remove('error');
        const errorMsg = this.parentElement.querySelector('.form-error');
        if (errorMsg) errorMsg.classList.remove('visible');
      }
    });
  });
}

/**
 * Handle Form Submission
 */
function handleFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const formData = new FormData(form);
  const submitButton = form.querySelector('.form-submit') || form.querySelector('button[type="submit"]');
  const messageContainer = form.querySelector('.form-message');
  
  // Validate all fields
  const isValid = validateForm(form);
  
  if (!isValid) {
    showFormMessage(messageContainer, 'Please fill in all required fields correctly.', 'error');
    return;
  }
  
  // Set loading state
  if (submitButton) {
    setLoadingState(submitButton, true);
    submitButton.textContent = 'Sending...';
  }
  
  // Simulate form submission (since there's no backend)
  setTimeout(() => {
    // Reset loading state
    if (submitButton) {
      setLoadingState(submitButton, false);
      submitButton.textContent = 'Send Message';
    }
    
    // Show success message
    showFormMessage(
      messageContainer,
      'Thank you for your message! We will contact you soon via email or WhatsApp.',
      'success'
    );
    
    // Reset form
    form.reset();
    
    // Optional: Store form data in localStorage for reference
    storeFormSubmission(formData);
    
    // Hide message after 8 seconds
    setTimeout(() => {
      if (messageContainer) {
        messageContainer.style.display = 'none';
      }
    }, 8000);
    
  }, 1500);
}

/**
 * Validate Entire Form
 */
function validateForm(form) {
  const inputs = form.querySelectorAll('.form-input, .form-textarea');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!validateField(input)) {
      isValid = false;
    }
  });
  
  return isValid;
}

/**
 * Validate Individual Field
 */
function validateField(field) {
  const value = field.value.trim();
  const fieldName = field.name || field.id;
  const errorElement = field.parentElement.querySelector('.form-error');
  let errorMessage = '';
  let isValid = true;
  
  // Required field check
  if (field.hasAttribute('required') && value === '') {
    errorMessage = 'This field is required.';
    isValid = false;
  }
  
  // Email validation
  else if (field.type === 'email' && value !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      errorMessage = 'Please enter a valid email address.';
      isValid = false;
    }
  }
  
  // Phone validation (optional)
  else if (field.type === 'tel' && value !== '') {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(value)) {
      errorMessage = 'Please enter a valid phone number.';
      isValid = false;
    }
  }
  
  // Minimum length check
  else if (field.hasAttribute('minlength')) {
    const minLength = parseInt(field.getAttribute('minlength'));
    if (value.length < minLength) {
      errorMessage = `Minimum ${minLength} characters required.`;
      isValid = false;
    }
  }
  
  // Show/hide error message
  if (!isValid) {
    field.classList.add('error');
    if (errorElement) {
      errorElement.textContent = errorMessage;
      errorElement.classList.add('visible');
    }
  } else {
    field.classList.remove('error');
    if (errorElement) {
      errorElement.classList.remove('visible');
    }
  }
  
  return isValid;
}

/**
 * Show Form Message
 */
function showFormMessage(container, message, type = 'success') {
  if (!container) return;
  
  container.textContent = message;
  container.className = 'form-message ' + type;
  container.style.display = 'block';
}

/**
 * Store Form Submission in localStorage
 */
function storeFormSubmission(formData) {
  const submission = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
    timestamp: new Date().toISOString()
  };
  
  // Get existing submissions
  const submissions = storage.get('contactSubmissions') || [];
  submissions.push(submission);
  
  // Store (keep last 10 only)
  storage.set('contactSubmissions', submissions.slice(-10));
}

/**
 * Initialize Property Card Interactions
 */
function initPropertyCards() {
  const propertyCards = document.querySelectorAll('.property-card');
  
  propertyCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.zIndex = '1';
    });
  });
}

/**
 * Initialize Area Cards Interactions
 */
function initAreaCards() {
  const areaCards = document.querySelectorAll('.area-card');
  
  areaCards.forEach(card => {
    card.addEventListener('click', function() {
      const areaName = this.querySelector('h3').textContent;
      console.log('Area selected:', areaName);
      
      // Could implement filtering or navigation here
      // For now, just visual feedback
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 200);
    });
  });
}

/**
 * Initialize Image Loading
 */
function initImageLoading() {
  const images = document.querySelectorAll('img');
  
  images.forEach(img => {
    // Add loading state
    img.addEventListener('loadstart', function() {
      this.style.opacity = '0';
    });
    
    // Remove loading state when loaded
    img.addEventListener('load', function() {
      this.style.transition = 'opacity 0.3s ease';
      this.style.opacity = '1';
    });
    
    // Handle loading errors
    img.addEventListener('error', function() {
      this.style.opacity = '0.5';
      console.warn('Image failed to load:', this.src);
    });
  });
}

/**
 * Initialize Hover Effects
 */
function initHoverEffects() {
  // Property card hover effects are handled by CSS
  // But we can add additional JavaScript-based effects here if needed
  
  const cards = document.querySelectorAll('.property-card, .partner-card, .value-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function(e) {
      // Calculate mouse position for subtle tilt effect (optional)
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const percentX = (x - centerX) / centerX;
      const percentY = (y - centerY) / centerY;
      
      // Apply subtle rotation (optional - can be removed for simpler effect)
      // this.style.transform = `perspective(1000px) rotateY(${percentX * 2}deg) rotateX(${-percentY * 2}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', function() {
      // this.style.transform = '';
    });
  });
}

/**
 * Initialize Tooltips (if needed)
 */
function initTooltips() {
  const tooltipElements = document.querySelectorAll('[data-tooltip]');
  
  tooltipElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
      const tooltipText = this.getAttribute('data-tooltip');
      const tooltip = document.createElement('div');
      tooltip.className = 'tooltip';
      tooltip.textContent = tooltipText;
      document.body.appendChild(tooltip);
      
      const rect = this.getBoundingClientRect();
      tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
      tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
      
      this._tooltip = tooltip;
    });
    
    element.addEventListener('mouseleave', function() {
      if (this._tooltip) {
        this._tooltip.remove();
        this._tooltip = null;
      }
    });
  });
}

/**
 * Initialize Back to Top Button (optional)
 */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  
  if (!backToTopBtn) return;
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  backToTopBtn.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Initialize Dynamic Property Loading (for future expansion)
 */
function loadFeaturedProperties() {
  // This function can be expanded to dynamically load properties
  // from the properties.js data file
  
  if (typeof getProperties === 'function') {
    const properties = getFeaturedProperties();
    // Could render properties dynamically here
    console.log('Featured properties loaded:', properties.length);
  }
}

/**
 * Initialize All Interactions
 */
document.addEventListener('DOMContentLoaded', function() {
  initScrollReveal();
  initFormHandling();
  initPropertyCards();
  initAreaCards();
  initImageLoading();
  initHoverEffects();
  initFAQ();
  
  // Optional features
  // initTooltips();
  // initBackToTop();
  // loadFeaturedProperties();
});

/**
 * Initialize FAQ Accordion
 */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', function() {
      const isActive = item.classList.contains('active');
      
      // Close all FAQ items
      faqItems.forEach(faq => faq.classList.remove('active'));
      
      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/**
 * Handle Window Resize
 */
window.addEventListener('resize', debounce(function() {
  // Recalculate any size-dependent features
  console.log('Window resized');
}, 250));

/**
 * Handle Visibility Change (tab switching)
 */
document.addEventListener('visibilitychange', function() {
  if (document.hidden) {
    // Page is hidden
    console.log('Page hidden');
  } else {
    // Page is visible
    console.log('Page visible');
  }
});
