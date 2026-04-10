// ===== DEFAULT DATA =====
const DEFAULT_DATA = {
  carousel: [
    { img: 'images/895A0569-1024x495.jpg',   title: 'Empowering Communities<br>Through Education', subtitle: 'Helping vulnerable people overcome poverty since 2014',                btn1: 'Donate Now', btn1Link: '#donate', btn2: 'Learn More',    btn2Link: '#about'    },
    { img: 'images/895A0460-1024x487.jpg',   title: 'Healthcare for<br>Every Rwandan',            subtitle: 'Providing access to quality medical care for vulnerable families',       btn1: 'Donate Now', btn1Link: '#donate', btn2: 'Our Programs', btn2Link: '#programs' },
    { img: 'images/MIBQ5453_yb1jF2W-1.jpg', title: 'Together for Our<br>Better Future',          subtitle: 'Unity, empowerment, and innovation for sustainable development',          btn1: 'Donate Now', btn1Link: '#donate', btn2: 'About Us',     btn2Link: '#about'    },
    { img: 'images/895A0551-1024x624.jpg',   title: 'Building Sustainable<br>Communities',        subtitle: 'Official NGO recognized by Rwanda Governance Board since 2018',          btn1: 'Donate Now', btn1Link: '#donate', btn2: 'Our Programs', btn2Link: '#programs' }
  ],
  stats: [
    { icon: 'fas fa-users',          count: 5000, label: 'People Helped'         },
    { icon: 'fas fa-graduation-cap', count: 800,  label: 'Scholarships Given'    },
    { icon: 'fas fa-heartbeat',      count: 1200, label: 'Medical Consultations' },
    { icon: 'fas fa-hands-helping',  count: 320,  label: 'Volunteers'            }
  ],
  programs: [
    { icon: 'fas fa-graduation-cap',   title: 'Education',                desc: 'Scholarships and support for secondary and university students from vulnerable families.'         },
    { icon: 'fas fa-child',            title: 'Orphans Program',          desc: 'Providing shelter, education, healthcare, and emotional support for orphaned children.'           },
    { icon: 'fas fa-heartbeat',        title: 'Healthcare',               desc: 'Ensuring access to quality medical care and health services for vulnerable populations.'          },
    { icon: 'fas fa-hand-holding-usd', title: 'Economic Empowerment',     desc: 'Training programs and microfinance initiatives to build sustainable livelihoods.'                },
    { icon: 'fas fa-female',           title: 'Youth & Women Empowerment',desc: 'Vocational skills development and leadership training for youth and women.'                      },
    { icon: 'fas fa-tint',             title: 'Water & Sanitation',       desc: 'Clean water access and sanitation infrastructure for underserved communities.'                   },
    { icon: 'fas fa-mosque',           title: 'Dawat Project',            desc: 'Promoting Islamic values, cultural respect, and spiritual development within communities.'        },
    { icon: 'fas fa-utensils',         title: 'Seasonal Programs',        desc: 'Iftar distribution, Udhiyat/Qurban, and other seasonal support initiatives.'                    }
  ],
  gallery: [
    { src: 'images/Picture6-300x199.jpg',   alt: 'Community Activity'        },
    { src: 'images/Picture7-300x206.jpg',   alt: 'Community Activity'        },
    { src: 'images/Picture13-300x253.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture15-300x245.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture16-300x261.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture18-300x163.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture19-300x183.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture20-300x182.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture21-300x186.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture22-300x200.jpg',  alt: 'Secondary Student Seminar' },
    { src: 'images/Picture24-300x222.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture26-300x199.jpg',  alt: 'Youth Empowerment'         },
    { src: 'images/Picture27-300x214.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture31-300x209.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture34-300x215.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture36-300x220.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture38-300x200.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture40-300x247.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture41-300x225.jpg',  alt: 'Community Activity'        },
    { src: 'images/Picture42-1024x768.jpg', alt: 'Community Activity'        },
    { src: 'images/Picture46-300x199.jpg',  alt: 'Community Activity'        }
  ],
  seasonal: [
    { img: 'images/seminer_n-1024x768.jpg',         title: 'Iftar for the Fasting', desc: 'Providing iftar meals to fasting individuals and families during the holy month of Ramadan.' },
    { img: 'images/umuganda-1-1024x768.jpg',         title: 'Udhiyat / Qurban',     desc: 'Distributing meat from animal sacrifice to vulnerable families during Eid al-Adha.'          },
    { img: 'images/Youth-Impowering-1-1024x614.jpg', title: 'Best Days',             desc: 'Community support initiatives aligned with the best days of the Islamic calendar.'           }
  ],
  about: {
    img: 'images/895A0551-1024x624.jpg',
    badgeYear: '2014',
    title: "Espoir De L'Avenir \u2013 Hope for the Future",
    p1: 'Founded in 2014 and officially recognized by the Rwanda Governance Board in 2018, EDA is dedicated to empowering Rwandan communities through education, innovation, and vocational training.',
    p2: 'Our mission is to help vulnerable people overcome poverty through education, empowerment, healthcare, and social development \u2014 driven by integrity, compassion, and a vision for sustainable change.',
    values: ['Integrity & Transparency', 'Compassion & Service', 'Empowerment & Innovation', 'Unity & Cultural Respect']
  },
  contact: { address: 'Kigali, Rwanda', phone: '+250 788 539 102', email: 'espoireda@gmail.com' },
  partners: ['Rwanda Governance Board', 'UNHCR Rwanda', 'UNICEF Rwanda', 'Ministry of Education', 'Local NGO Network']
};

function getData() {
  try {
    const saved = localStorage.getItem('eda_data');
    return saved ? JSON.parse(saved) : DEFAULT_DATA;
  } catch { return DEFAULT_DATA; }
}

function renderCarousel(data) {
  const container = document.getElementById('carouselInner');
  if (!container) return;
  container.innerHTML = data.carousel.map((s, i) => `
    <div class="carousel-slide${i === 0 ? ' active' : ''}" style="background-image:url('${s.img}')">
      <div class="carousel-caption">
        <h1>${s.title}</h1>
        <p>${s.subtitle}</p>
        <a href="${s.btn1Link}" class="btn btn-primary">${s.btn1}</a>
        <a href="${s.btn2Link}" class="btn btn-outline">${s.btn2}</a>
      </div>
    </div>
  `).join('');
}

function renderStats(data) {
  const grid = document.getElementById('statsGrid');
  if (!grid) return;
  grid.innerHTML = data.stats.map(s => `
    <div class="stat-item">
      <i class="${s.icon}"></i>
      <h3 class="count" data-target="${s.count}">0</h3>
      <p>${s.label}</p>
    </div>
  `).join('');
}

function renderPrograms(data) {
  const grid = document.getElementById('programsGrid');
  if (!grid) return;
  grid.innerHTML = data.programs.map(p => `
    <div class="program-card">
      <div class="program-icon"><i class="${p.icon}"></i></div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <a href="#" class="card-link">Read More <i class="fas fa-arrow-right"></i></a>
    </div>
  `).join('');
}

function renderGallery(data) {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = data.gallery.map(g => `
    <div class="gallery-item">
      <img src="${g.src}" alt="${g.alt}" />
      <div class="gallery-overlay"><i class="fas fa-search-plus"></i></div>
    </div>
  `).join('');
  // Re-bind lightbox
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').getAttribute('src');
      const fullSrc = src.includes('unsplash') ? src.replace(/w=\d+/, 'w=1200') : src;
      document.getElementById('lightboxImg').setAttribute('src', fullSrc);
      document.getElementById('lightbox').classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
}

function renderSeasonal(data) {
  const grid = document.getElementById('seasonalGrid');
  if (!grid) return;
  grid.innerHTML = data.seasonal.map(s => `
    <div class="seasonal-card">
      <div class="seasonal-img" style="background-image:url('${s.img}')"></div>
      <div class="seasonal-body">
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <a href="#donate" class="btn btn-primary">Support This</a>
      </div>
    </div>
  `).join('');
}

function renderAbout(data) {
  const a = data.about;
  const img = document.getElementById('about-img');
  const badge = document.getElementById('about-badge-year');
  const title = document.getElementById('about-title');
  const p1 = document.getElementById('about-p1');
  const p2 = document.getElementById('about-p2');
  const vals = document.getElementById('about-values');
  if (img) img.src = a.img;
  if (badge) badge.textContent = a.badgeYear;
  if (title) title.textContent = a.title;
  if (p1) p1.textContent = a.p1;
  if (p2) p2.textContent = a.p2;
  if (vals) vals.innerHTML = a.values.map(v => `<div class="value-item"><i class="fas fa-check-circle"></i> ${v}</div>`).join('');
}

function renderContact(data) {
  const c = data.contact;
  const addr = document.getElementById('contact-address');
  const phone = document.getElementById('contact-phone');
  const email = document.getElementById('contact-email');
  if (addr) addr.textContent = c.address;
  if (phone) phone.textContent = c.phone;
  if (email) email.textContent = c.email;
}

function renderPartners(data) {
  const row = document.getElementById('partnersRow');
  if (!row) return;
  row.innerHTML = data.partners.map(p => `<div class="partner-logo">${p}</div>`).join('');
}

// ===== INIT PAGE DATA =====
(function initData() {
  const data = getData();
  renderCarousel(data);
  renderStats(data);
  renderPrograms(data);
  renderGallery(data);
  renderSeasonal(data);
  renderAbout(data);
  renderContact(data);
  renderPartners(data);
})();

// ===== CAROUSEL =====
let current = 0;
let autoplayTimer;
const dotsContainer = document.getElementById('carouselDots');

function buildDots() {
  const slides = document.querySelectorAll('.carousel-slide');
  dotsContainer.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = dotsContainer.children;
  if (!slides.length) return;
  slides[current].classList.remove('active');
  if (dots[current]) dots[current].classList.remove('active');
  current = (index + slides.length) % slides.length;
  slides[current].classList.add('active');
  if (dots[current]) dots[current].classList.add('active');
  resetAutoplay();
}

function resetAutoplay() {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(() => goToSlide(current + 1), 5000);
}

buildDots();
document.getElementById('prevBtn').addEventListener('click', () => goToSlide(current - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToSlide(current + 1));
resetAutoplay();

// ===== HAMBURGER / MOBILE NAV =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Mobile dropdowns toggle
document.querySelectorAll('.dropdown > a').forEach(link => {
  link.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const parent = link.parentElement;
      parent.classList.toggle('open');
    }
  });
});

// Close nav on outside click
document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links > li > a');

function setActiveNav() {
  let scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${id}`) a.classList.add('active');
      });
    }
  });
}
window.addEventListener('scroll', setActiveNav);

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.count').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let cnt = 0;
    const timer = setInterval(() => {
      cnt = Math.min(cnt + step, target);
      el.textContent = Math.floor(cnt).toLocaleString() + '+';
      if (cnt >= target) clearInterval(timer);
    }, 16);
  });
}

// Trigger counters when stats section is visible
const statsSection = document.querySelector('.stats-banner');
let countersTriggered = false;
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersTriggered) {
      countersTriggered = true;
      animateCounters();
    }
  });
}, { threshold: 0.3 });
if (statsSection) observer.observe(statsSection);

// ===== GALLERY LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lightboxImg.setAttribute('src', '');
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// ===== DONATE AMOUNT BUTTONS =====
const amountBtns = document.querySelectorAll('.amount-btn');
const customAmountDiv = document.getElementById('customAmount');

amountBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    amountBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    customAmountDiv.style.display = btn.dataset.amount === 'custom' ? 'block' : 'none';
  });
});

document.getElementById('donateBtn').addEventListener('click', (e) => {
  e.preventDefault();
  const activeBtn = document.querySelector('.amount-btn.active');
  let amount;
  if (activeBtn.dataset.amount === 'custom') {
    amount = document.getElementById('customInput').value;
    if (!amount || amount <= 0) {
      alert('Please enter a valid donation amount.');
      return;
    }
    amount = '$' + amount;
  } else {
    amount = '$' + activeBtn.dataset.amount;
  }
  alert(`Thank you for your generous donation of ${amount}!\n\nYou will be redirected to our secure payment page.`);
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  msg.textContent = 'Sending your message...';
  msg.className = 'form-msg';

  setTimeout(() => {
    msg.textContent = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
    msg.className = 'form-msg success';
    e.target.reset();
    setTimeout(() => { msg.textContent = ''; }, 5000);
  }, 1200);
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });
});

// ===== SCROLL REVEAL ANIMATION =====
function applyReveal() {
  const revealEls = document.querySelectorAll(
    '.program-card, .seasonal-card, .gallery-item, .stat-item, .about-grid, .contact-grid'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });
}

applyReveal();
