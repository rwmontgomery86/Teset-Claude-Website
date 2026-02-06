// Apply saved theme immediately (before DOM ready to prevent flash)
(function() {
  var saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();

document.addEventListener('DOMContentLoaded', function() {
  // Theme toggle
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.theme-btn');

  function updateLabels() {
    var isLight = root.getAttribute('data-theme') === 'light';
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].textContent = isLight ? 'Dark Mode' : 'Light Mode';
    }
  }

  function toggleTheme() {
    var isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
    updateLabels();
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', toggleTheme);
  }

  updateLabels();

  // Mobile nav toggle
  var hamburger = document.querySelector('.nav-hamburger');
  var mobileNav = document.querySelector('.nav-mobile');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function() {
      var isOpen = mobileNav.classList.toggle('is-open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    var links = mobileNav.querySelectorAll('a');
    for (var j = 0; j < links.length; j++) {
      links[j].addEventListener('click', function() {
        mobileNav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    }
  }

  // Active nav link
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var navLinks = document.querySelectorAll('.nav-links a');
  for (var k = 0; k < navLinks.length; k++) {
    var href = navLinks[k].getAttribute('href');
    if (href === currentPage) {
      navLinks[k].classList.add('active');
    } else {
      navLinks[k].classList.remove('active');
    }
  }

  // Nav background on scroll
  var nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 20) {
        nav.classList.add('nav-scrolled');
      } else {
        nav.classList.remove('nav-scrolled');
      }
    }, { passive: true });
  }
});
