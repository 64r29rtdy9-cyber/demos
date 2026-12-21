/* EagleRock Builders — Interactive Navigation, Gallery Lightbox, Consultation Form */
(function () {
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileNavClose');
  const openMobile = () => { mobileNav.classList.add('is-open'); document.body.style.overflow = 'hidden'; };
  const closeMobile = () => { mobileNav.classList.remove('is-open'); document.body.style.overflow = ''; };
  if (navToggle) navToggle.addEventListener('click', openMobile);
  if (mobileClose) mobileClose.addEventListener('click', closeMobile);
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));

  // Gallery Filtering
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  let visibleCards = cards;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      cards.forEach(card => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('is-hidden', !match);
      });
      visibleCards = cards.filter(c => !c.classList.contains('is-hidden'));
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCat = document.getElementById('lightboxCat');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');
  let currentIdx = 0;

  const showLightboxAt = (idx) => {
    if (!visibleCards.length) return;
    currentIdx = (idx + visibleCards.length) % visibleCards.length;
    const card = visibleCards[currentIdx];
    const img = card.querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCat.textContent = card.dataset.label || '';
    lbTitle.textContent = card.dataset.title || '';
  };

  cards.forEach(card => {
    card.addEventListener('click', () => {
      visibleCards = cards.filter(c => !c.classList.contains('is-hidden'));
      const idx = visibleCards.indexOf(card);
      showLightboxAt(idx >= 0 ? idx : 0);
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => showLightboxAt(currentIdx - 1));
  lbNext.addEventListener('click', () => showLightboxAt(currentIdx + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxAt(currentIdx - 1);
    if (e.key === 'ArrowRight') showLightboxAt(currentIdx + 1);
  });

  // Consultation Form (honest client-side confirmation + pre-filled mailto link)
  const form = document.getElementById('consultationForm');
  const confirmBox = document.getElementById('formConfirmation');
  const mailtoBtn = document.getElementById('mailtoSummaryBtn');
  const resetBtn = document.getElementById('resetFormBtn');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const service = (data.get('service') || '').toString().trim();
      const area = (data.get('area') || '').toString().trim();
      const budget = (data.get('budget') || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();

      const subject = encodeURIComponent('EagleRock Builders Consultation Request — ' + name);
      const body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Email: ' + email + '\n' +
        'Project Type: ' + service + '\n' +
        'Target Area: ' + area + '\n' +
        'Estimated Range: ' + budget + '\n\n' +
        'Project Details:\n' + message
      );
      mailtoBtn.href = 'mailto:bermanmike@yahoo.com?subject=' + subject + '&body=' + body;
      form.style.display = 'none';
      confirmBox.classList.add('is-visible');
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.style.display = 'block';
      confirmBox.classList.remove('is-visible');
    });
  }

  // Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }
})();
