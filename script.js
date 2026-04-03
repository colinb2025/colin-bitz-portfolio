/* ================================================================
   Colin Bitz — Portfolio Script
   - Sticky nav (scrolled class)
   - Hamburger menu
   - Active nav link tracking
   - IntersectionObserver scroll-reveal
   - Smooth scroll (offset for fixed nav)
   ================================================================ */

(function () {
  'use strict';

  const header    = document.querySelector('.site-header');
  const hamburger = document.querySelector('.nav-hamburger');
  const navMenu   = document.getElementById('nav-menu');
  const hero      = document.querySelector('#hero');

  /* ---------------------------------------------------------------
     Sticky nav — add "scrolled" class once hero leaves viewport
  --------------------------------------------------------------- */
  const stickyObserver = new IntersectionObserver(
    ([entry]) => {
      header.classList.toggle('scrolled', !entry.isIntersecting);
    },
    { rootMargin: '-10px 0px 0px 0px' }
  );

  if (hero) stickyObserver.observe(hero);

  /* ---------------------------------------------------------------
     Hamburger toggle
  --------------------------------------------------------------- */
  function closeMenu() {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  function openMenu() {
    navMenu.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navMenu.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Close when a nav link is tapped
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) closeMenu();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------------------------------------------------------------
     Active nav link — highlight based on scroll position
  --------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const activeSectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    {
      rootMargin: '-40% 0px -45% 0px',
      threshold: 0
    }
  );

  sections.forEach(section => activeSectionObserver.observe(section));

  /* ---------------------------------------------------------------
     Scroll-reveal — stagger siblings when they enter the viewport
  --------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;

        // Calculate stagger delay based on position among pending siblings
        const pendingSiblings = Array.from(
          el.parentElement.querySelectorAll('.reveal:not(.visible)')
        );
        const index = pendingSiblings.indexOf(el);
        el.style.transitionDelay = index > 0 ? `${index * 90}ms` : '0ms';

        el.classList.add('visible');
        revealObserver.unobserve(el);
      });
    },
    {
      threshold: 0.07,
      rootMargin: '0px 0px -32px 0px'
    }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------------
     Smooth scroll — offset for fixed nav height
  --------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = header.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY;
      const scrollTo  = targetTop - navHeight - 8;

      window.scrollTo({ top: scrollTo, behavior: 'smooth' });
    });
  });

})();
