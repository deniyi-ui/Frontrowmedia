/* ===================================================
   FRONTROWMEDIA — Interactivity & Animations
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // -----------------------------------------------
  // 1. Scroll-triggered reveal animations
  // -----------------------------------------------
  const revealTargets = [
    // Hero
    '.nav',
    '.hero__heading',
    '.hero__description',
    '.hero__client-card',
    // Showreel
    '.showreel .section-label',
    '.showreel__description',
    '.showreel__viewer',
    '.showreel__thumb',
    // About
    '.about .section-label',
    '.about__heading',
    '.about__copy',
    '.about__image',
    '.about__stat',
    // Services
    '.services .section-label',
    '.services__item',
    '.services__divider',
    // Rental
    '.rental__heading',
    '.rental__info',
    // Contact
    '.contact__heading',
    '.contact__copy',
    '.contact__links',
    '.contact__copyright',
  ];

  const elements = [];
  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal');
      elements.push(el);
    });
  });

  // Stagger siblings that share the same parent
  const staggerGroups = [
    '.hero__client-card',
    '.showreel__thumb',
    '.services__item',
    '.about__stat',
  ];

  staggerGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      const delayClass = `reveal-delay-${Math.min(i + 1, 4)}`;
      el.classList.add(delayClass);
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  // Start observing all elements
  elements.forEach(el => revealObserver.observe(el));

  // Force reveal for contact footer elements immediately
  document.querySelectorAll('.contact__links, .contact__copyright').forEach(el => {
    el.classList.add('revealed');
  });


  // -----------------------------------------------
  // 2. Counter animation for stats
  // -----------------------------------------------
  const statNumbers = document.querySelectorAll('.about__stat-number');

  function animateCounter(el) {
    const text = el.textContent.trim();
    const hasPlus = text.includes('+');
    const target = parseInt(text.replace(/\D/g, ''), 10);
    const duration = 1800;
    const startTime = performance.now();

    el.classList.add('counting');

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out quart
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(target * eased);

      el.textContent = current + (hasPlus ? '+' : '');

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.classList.remove('counting');
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => counterObserver.observe(el));


  // -----------------------------------------------
  // 3. Smooth scroll for nav links
  // -----------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  // -----------------------------------------------
  // 4. Parallax on hero background
  // -----------------------------------------------
  const heroBg = document.querySelector('.hero__bg img');
  if (heroBg) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const heroHeight = document.querySelector('.hero').offsetHeight;
          if (scrollY < heroHeight) {
            heroBg.style.transform = `translateY(${scrollY * 0.25}px) scale(1.05)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  }


  // -----------------------------------------------
  // 5. Showreel thumbnail switching
  // -----------------------------------------------
  const mainImg = document.getElementById('showreel-main-img');
  const mainTitle = document.getElementById('showreel-main-title');
  const thumbs = document.querySelectorAll('.showreel__thumb');

  if (mainImg && thumbs.length) {
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        const newSrc = thumb.dataset.src;
        const newTitle = thumb.dataset.title;

        // Skip if already active
        if (thumb.classList.contains('showreel__thumb--active')) return;

        // Fade out current image
        mainImg.classList.add('fade-out');

        // After fade completes, swap src and fade back in
        setTimeout(() => {
          mainImg.src = newSrc;
          mainImg.alt = `Now playing - ${newTitle}`;
          mainTitle.textContent = newTitle;

          // Wait for image to load before fading in
          mainImg.onload = () => {
            mainImg.classList.remove('fade-out');
            mainImg.onload = null;
          };
        }, 400);

        // Update active thumb
        thumbs.forEach(t => t.classList.remove('showreel__thumb--active'));
        thumb.classList.add('showreel__thumb--active');
      });
    });
  }

});
