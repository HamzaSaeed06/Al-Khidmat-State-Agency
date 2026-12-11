/**
 * AL-KHIDMAT REAL ESTATE AGENCY
 * Main JavaScript
 * Clean & Organized
 */

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initFAQ();
  initMobileMenu();
  initScrollEffects();
  console.log('✅ Al-Khidmat Real Estate - Website Loaded');
});

/**
 * Navbar Scroll Effect
 */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.98)';
    } else {
      navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
    }
  });
}

/**
 * FAQ Accordion
 */
function initFAQ() {
  // Category switching
  const categories = document.querySelectorAll('.faq-category');
  const categoryContents = document.querySelectorAll('.faq-category-content');
  
  categories.forEach(category => {
    category.addEventListener('click', function() {
      const targetId = this.getAttribute('data-category');
      
      // Remove active from all
      categories.forEach(c => c.classList.remove('active'));
      categoryContents.forEach(content => content.classList.remove('active'));
      
      // Add active to clicked
      this.classList.add('active');
      document.getElementById(targetId).classList.add('active');
    });
  });
  
  // Question accordion
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const faqItem = this.parentElement;
      const isActive = faqItem.classList.contains('active');
      
      // Close all in same category
      const categoryContent = faqItem.closest('.faq-category-content');
      categoryContent.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });
      
      // Open clicked if wasn't active
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');
  
  if (!toggle || !menu) return;
  
  toggle.addEventListener('click', function() {
    menu.classList.toggle('active');
    this.classList.toggle('active');
  });
  
  // Close on link click
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      menu.classList.remove('active');
      toggle.classList.remove('active');
    });
  });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initScrollEffects() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Lazy Load Images (Optional Enhancement)
 */
if ('IntersectionObserver' in window) {
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
}

/**
 * Form Handler (For future contact form)
 */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  
  // Add your form handling logic here
  console.log('Form submitted', Object.fromEntries(formData));
  
  // Show success message
  alert('Thank you! We will contact you soon.');
  form.reset();
}

// Add event listener if contact form exists
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', handleFormSubmit);
}
