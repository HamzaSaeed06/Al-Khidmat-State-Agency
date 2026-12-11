/**
 * AL-KHIDMAT REAL ESTATE AGENCY
 * Navigation JavaScript
 * 
 * Handles navigation bar, mobile menu, and scroll behavior
 */

/**
 * Initialize Navigation
 */
function initNavigation() {
  handleScrollBehavior();
  initMobileMenu();
  handleActiveLinks();
}

/**
 * Handle Navbar Scroll Behavior
 * Adds shadow to navbar on scroll
 */
function handleScrollBehavior() {
  const navbar = document.querySelector('.navbar');
  
  if (!navbar) return;
  
  function updateNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  // Initial check
  updateNavbar();
  
  // Listen to scroll events (debounced for performance)
  window.addEventListener('scroll', debounce(updateNavbar, 10));
}

/**
 * Initialize Mobile Menu
 */
function initMobileMenu() {
  const menuToggle = document.querySelector('.navbar-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const body = document.body;
  
  if (!menuToggle || !mobileMenu) return;
  
  // Toggle mobile menu
  menuToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    toggleMobileMenu();
  });
  
  // Close menu when clicking on a link
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', function() {
      closeMobileMenu();
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (mobileMenu.classList.contains('active')) {
      if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMobileMenu();
      }
    }
  });
  
  // Close menu on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });
  
  // Prevent body scroll when menu is open
  function preventBodyScroll(prevent) {
    if (prevent) {
      body.style.overflow = 'hidden';
    } else {
      body.style.overflow = '';
    }
  }
  
  // Toggle function
  function toggleMobileMenu() {
    const isActive = mobileMenu.classList.toggle('active');
    preventBodyScroll(isActive);
    
    // Update toggle button icon
    updateToggleIcon(isActive);
  }
  
  // Close function
  function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    preventBodyScroll(false);
    updateToggleIcon(false);
  }
  
  // Update toggle icon
  function updateToggleIcon(isOpen) {
    const icon = menuToggle.querySelector('svg');
    if (!icon) return;
    
    if (isOpen) {
      icon.innerHTML = '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';
    } else {
      icon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
    }
  }
}

/**
 * Handle Active Navigation Links
 * Highlights the current page in navigation
 */
function handleActiveLinks() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  // Desktop navigation
  const navLinks = document.querySelectorAll('.navbar-link');
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    
    if (linkHref === currentPage || 
        (linkHref === 'index.html' && currentPage === '') ||
        (linkHref === './' && currentPage === '')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
  
  // Mobile navigation
  const mobileLinks = document.querySelectorAll('.mobile-menu-link');
  mobileLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    
    if (linkHref === currentPage || 
        (linkHref === 'index.html' && currentPage === '') ||
        (linkHref === './' && currentPage === '')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Smooth Scroll to Section
 */
function scrollToSection(sectionId) {
  const section = document.querySelector(sectionId);
  const navbar = document.querySelector('.navbar');
  
  if (section && navbar) {
    const navHeight = navbar.offsetHeight;
    const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - navHeight;
    
    window.scrollTo({
      top: sectionTop,
      behavior: 'smooth'
    });
  }
}

/**
 * Handle Navbar Transparency (for pages with hero sections)
 */
function handleNavbarTransparency() {
  const navbar = document.querySelector('.navbar');
  const hero = document.querySelector('.hero');
  
  if (!navbar || !hero) return;
  
  function updateTransparency() {
    const heroHeight = hero.offsetHeight;
    const scrollY = window.scrollY;
    
    if (scrollY < heroHeight - 100) {
      navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    } else {
      navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    }
  }
  
  window.addEventListener('scroll', debounce(updateTransparency, 10));
}

/**
 * Keyboard Navigation Support
 * Improves accessibility
 */
function initKeyboardNavigation() {
  const navLinks = document.querySelectorAll('.navbar-link, .mobile-menu-link');
  
  navLinks.forEach((link, index) => {
    link.addEventListener('keydown', function(e) {
      let targetLink;
      
      // Arrow right or down: next link
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        targetLink = navLinks[index + 1] || navLinks[0];
        targetLink.focus();
      }
      
      // Arrow left or up: previous link
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        targetLink = navLinks[index - 1] || navLinks[navLinks.length - 1];
        targetLink.focus();
      }
      
      // Home: first link
      if (e.key === 'Home') {
        e.preventDefault();
        navLinks[0].focus();
      }
      
      // End: last link
      if (e.key === 'End') {
        e.preventDefault();
        navLinks[navLinks.length - 1].focus();
      }
    });
  });
}

/**
 * Initialize Sticky Navbar (alternative implementation)
 */
function initStickyNav() {
  const navbar = document.querySelector('.navbar');
  
  if (!navbar) return;
  
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      navbar.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling up
      navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }, false);
}

/**
 * Handle Navigation on Page Load
 */
document.addEventListener('DOMContentLoaded', function() {
  initNavigation();
  initKeyboardNavigation();
  
  // Optional: Uncomment to enable navbar hide on scroll down
  // initStickyNav();
});

/**
 * Close mobile menu on window resize
 */
window.addEventListener('resize', debounce(function() {
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (window.innerWidth >= 768 && mobileMenu) {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }
}, 250));
