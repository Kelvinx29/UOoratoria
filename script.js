// Minimal site JS: mobile menu, smooth scroll, and Swiper init

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close mobile menu if open
      const nav = document.querySelector('.nav-links');
      const menu = document.querySelector('.menu-toggle');
      if (nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        if (menu) menu.textContent = '☰';
      }
    }
  });
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      toggle.textContent = nav.classList.contains('active') ? '✕' : '☰';
    });
  }

  // Init Swiper carousel (if library loaded)
  if (window.Swiper) {
    try {
      new Swiper('.carousel-swiper', {
        loop: true,
        autoplay: { delay: 4000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        slidesPerView: 1,
        spaceBetween: 16,
        breakpoints: {
          768: { slidesPerView: 1 },
          1024: { slidesPerView: 1 }
        }
      });
    } catch (err) {
      console.warn('Swiper init failed:', err);
    }
  }
});
