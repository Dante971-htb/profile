const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

if (navToggle && navLinks) navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

if (navToggle && navLinks) document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !navLinks.classList.contains('open')) return;
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.focus();
});

/* ===== EVIDENCE BLOG SECTION START =====
   Carousel behaviour for #evidence-blog. Builds one dot per .blog-card found inside
   #blogTrack, wires the prev/next arrows, and keeps the active dot in sync while
   scrolling. No changes needed here when adding/removing blog entries in index.html.
   Rollback: delete this block, plus the marked <section> in index.html and the marked
   CSS block in styles.css. */

const blogTrack = document.getElementById('blogTrack');

if (blogTrack) {
  const blogCards = Array.from(blogTrack.querySelectorAll('.blog-card'));
  const blogDotsContainer = document.getElementById('blogDots');
  const blogPrevBtn = document.querySelector('.blog-carousel-prev');
  const blogNextBtn = document.querySelector('.blog-carousel-next');

  const blogDots = blogCards.map((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'blog-dot';
    dot.setAttribute('aria-label', `Go to entry ${index + 1} of ${blogCards.length}`);
    dot.addEventListener('click', () => {
      blogCards[index].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    });
    blogDotsContainer.appendChild(dot);
    return dot;
  });

  let activeBlogIndex = 0;

  const setActiveBlogIndex = (index) => {
    activeBlogIndex = index;
    blogDots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    if (blogPrevBtn) blogPrevBtn.disabled = index === 0;
    if (blogNextBtn) blogNextBtn.disabled = index === blogCards.length - 1;
  };

  setActiveBlogIndex(0);

  const blogObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          setActiveBlogIndex(blogCards.indexOf(entry.target));
        }
      });
    },
    { root: blogTrack, threshold: [0.6] }
  );

  blogCards.forEach((card) => blogObserver.observe(card));

  if (blogPrevBtn) {
    blogPrevBtn.addEventListener('click', () => {
      const target = Math.max(activeBlogIndex - 1, 0);
      blogCards[target].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    });
  }

  if (blogNextBtn) {
    blogNextBtn.addEventListener('click', () => {
      const target = Math.min(activeBlogIndex + 1, blogCards.length - 1);
      blogCards[target].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    });
  }
}

/* ===== EVIDENCE BLOG SECTION END ===== */

/* Portfolio V2: subtle reveal animation and active navigation state */
const revealTargets = document.querySelectorAll('.skill-card, .project-card, .timeline-item, .cert-card, .blog-card, .evidence-callout');
revealTargets.forEach((item) => item.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealTargets.forEach((item) => revealObserver.observe(item));

const sections = document.querySelectorAll('main section[id]');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('.nav-links a').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));
