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
    {
      icon: 'fas fa-graduation-cap', title: 'Education',
      desc: 'Scholarships and support for secondary and university students from vulnerable families.',
      img: 'images/Picture28-1024x502.jpg',
      longDesc: 'EDA\'s Education program bridges the gap between potential and opportunity for Rwanda\'s most vulnerable students. We fund school fees, provide scholastic materials, uniforms, and mentorship — ensuring no child misses out on education due to poverty. From primary school support to university scholarships, we walk alongside students every step of their academic journey.',
      activities: ['Secondary school scholarships', 'University bursaries', 'School supply kits', 'Mentorship & tutoring', 'Back-to-school campaigns']
    },
    {
      icon: 'fas fa-child', title: 'Orphans Program',
      desc: 'Providing shelter, education, healthcare, and emotional support for orphaned children.',
      img: 'images/Picture26.jpg',
      longDesc: 'Thousands of children in Rwanda have lost one or both parents. EDA\'s Orphans Program ensures these children do not face the world alone. We provide a nurturing environment, covering their basic needs — food, clothing, medical care — while investing in their education and emotional well-being to give them a hopeful future.',
      activities: ['Food & nutritional support', 'Educational sponsorship', 'Healthcare access', 'Psychosocial counselling', 'Safe housing support']
    },
    {
      icon: 'fas fa-heartbeat', title: 'Healthcare',
      desc: 'Ensuring access to quality medical care and health services for vulnerable populations.',
      img: 'images/895A0460-1024x487.jpg',
      longDesc: 'Good health is a right, not a privilege. EDA partners with local clinics and health workers to bring medical consultations, screenings, and treatment to families who cannot afford care. Our mobile health campaigns reach the most remote communities in Rwanda, providing critical services where they are needed most.',
      activities: ['Free medical consultations', 'Health screening camps', 'Medication support', 'Maternal & child health', 'Health education workshops']
    },
    {
      icon: 'fas fa-hand-holding-usd', title: 'Economic Empowerment',
      desc: 'Training programs and microfinance initiatives to build sustainable livelihoods.',
      img: 'images/MIBQ5453_yb1jF2W-1.jpg',
      longDesc: 'Breaking the cycle of poverty requires more than charity — it requires skills and opportunity. EDA\'s Economic Empowerment program trains individuals in income-generating trades, connects them to microfinance options, and supports small business startups so that families can build lasting financial independence.',
      activities: ['Vocational skills training', 'Microfinance access', 'Business startup support', 'Financial literacy workshops', 'Job placement assistance']
    },
    {
      icon: 'fas fa-female', title: 'Youth & Women Empowerment',
      desc: 'Vocational skills development and leadership training for youth and women.',
      img: 'images/Youth-Impowering-1024x614.jpg',
      longDesc: 'Women and youth are the backbone of Rwanda\'s future. EDA invests in them through targeted leadership programs, vocational training, and mentorship. By empowering women and young people with skills, confidence, and resources, we help create a generation of leaders who drive positive change in their communities.',
      activities: ['Leadership training', 'Tailoring & craft workshops', 'Youth entrepreneurship camps', 'Women\'s savings groups', 'Mentorship circles']
    },
    {
      icon: 'fas fa-tint', title: 'Water & Sanitation',
      desc: 'Clean water access and sanitation infrastructure for underserved communities.',
      img: 'images/umuganda-1-1024x768.jpg',
      longDesc: 'Access to clean water transforms entire communities. EDA works with local leaders and volunteers to build water points, improve sanitation facilities, and educate families on hygiene practices. Clean water means healthier children, more time for education, and a stronger community overall.',
      activities: ['Water point construction', 'Latrine installation', 'Hygiene education campaigns', 'Community clean-up days', 'Water quality testing']
    },
    {
      icon: 'fas fa-mosque', title: 'Dawat Project',
      desc: 'Promoting Islamic values, cultural respect, and spiritual development within communities.',
      img: 'images/seminer_n-1024x768.jpg',
      longDesc: 'The Dawat Project is EDA\'s spiritual outreach arm, promoting Islamic values of compassion, unity, and service. Through seminars, Quran education, and community gatherings, we nurture spiritual growth while reinforcing the social bonds that hold communities together. The project embraces all people in a spirit of respect and brotherhood.',
      activities: ['Quranic education classes', 'Islamic seminars & lectures', 'Community iftars', 'Youth spiritual retreats', 'Interfaith dialogue events']
    },
    {
      icon: 'fas fa-utensils', title: 'Seasonal Programs',
      desc: 'Iftar distribution, Udhiyat/Qurban, and other seasonal support initiatives.',
      img: 'images/Youth-Impowering-1-1024x614.jpg',
      longDesc: 'EDA marks every sacred season with acts of generosity. During Ramadan we distribute Iftar meals to hundreds of fasting individuals and families. At Eid al-Adha we organise Qurban/Udhiyat meat distribution to the most vulnerable. These seasonal programs remind us that giving is not a one-time act but a way of life.',
      activities: ['Ramadan Iftar distribution', 'Eid al-Adha Qurban', 'Food basket campaigns', 'Zakat collection & distribution', 'Holiday gift programmes']
    }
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
  logo: 'images/logo.png',
  contact: { address: 'Kigali, Rwanda', phone: '+250 788 539 102', email: 'espoireda@gmail.com' },
  partners: [
    { name: 'Rwanda Governance Board', logo: 'images/partners/rgb-logo.png'         },
    { name: 'UNHCR Rwanda',            logo: 'images/partners/unhcr-logo.svg'        },
    { name: 'UNICEF Rwanda',           logo: 'images/partners/unicef-logo.png'       },
    { name: 'Ministry of Education',   logo: 'images/partners/mineduc-logo.svg'      },
    { name: 'Local NGO Network',       logo: 'images/partners/ngo-network-logo.png'  }
  ]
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
  grid.innerHTML = data.programs.map((p, i) => `
    <div class="program-card">
      <div class="program-icon"><i class="${p.icon}"></i></div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="program-card-actions">
        <a href="program.html?id=${i}" class="card-link">Learn More <i class="fas fa-arrow-right"></i></a>
        <a href="donate.html?for=${encodeURIComponent(p.title)}#give" class="card-donate-btn"><i class="fas fa-heart"></i> Donate</a>
      </div>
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
  const partners = (data.partners || []).map(p => typeof p === 'string' ? { name: p, logo: '' } : p);
  row.innerHTML = partners.map(p => `
    <div class="partner-logo">
      ${p.logo
        ? `<img src="${p.logo}" alt="${p.name}" class="partner-logo-img-site" title="${p.name}" />`
        : `<span class="partner-logo-text">${p.name}</span>`}
    </div>
  `).join('');
}

function renderLogo(data) {
  const src = data.logo || 'images/logo.png';
  document.querySelectorAll('.logo-img').forEach(img => { img.src = src; });
}

function renderSocial(data) {
  const links = (data.social || [])
    .filter(s => s.enabled && s.url && s.url !== '#' && s.url !== '')
    .concat((data.social || []).filter(s => s.enabled && (s.url === '#' || s.url === '')))
    .filter(s => s.enabled);

  const html = (data.social || [])
    .filter(s => s.enabled)
    .map(s => `<a href="${s.url || '#'}" target="_blank" rel="noopener" title="${s.platform}"><i class="${s.icon}"></i></a>`)
    .join('');

  ['topbarSocial', 'contactSocial', 'footerSocial'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  });
}

// ===== INIT PAGE DATA =====
(function initData() {
  const data = getData();
  renderLogo(data);
  renderCarousel(data);
  renderStats(data);
  renderPrograms(data);
  renderGallery(data);
  renderSeasonal(data);
  renderAbout(data);
  renderContact(data);
  renderPartners(data);
  renderSocial(data);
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
  if (activeBtn && activeBtn.dataset.amount === 'custom') {
    const val = document.getElementById('customInput').value;
    if (!val || val <= 0) {
      alert('Please enter a valid donation amount.');
      return;
    }
    window.location.href = 'donate.html#give';
  } else {
    window.location.href = 'donate.html#give';
  }
});

// ===== CONTACT FORM =====
// ===== CONTACT FORM — WhatsApp + Gmail =====
function getContactFormData() {
  const name    = document.getElementById('formName').value.trim();
  const email   = document.getElementById('formEmail').value.trim();
  const subject = document.getElementById('formSubject').value.trim();
  const message = document.getElementById('formMessage').value.trim();
  return { name, email, subject, message };
}

function validateContactForm() {
  const { name, email, message } = getContactFormData();
  const msg = document.getElementById('formMsg');
  if (!name || !email || !message) {
    msg.textContent = 'Please fill in your name, email and message.';
    msg.className = 'form-msg error';
    setTimeout(() => { msg.textContent = ''; msg.className = 'form-msg'; }, 4000);
    return false;
  }
  return true;
}

function getContactSettings() {
  let waNumber = '250785310052';
  let toEmail  = 'espoireda@gmail.com';
  try {
    const saved = JSON.parse(localStorage.getItem('eda_data') || '{}');
    if (saved.contact) {
      if (saved.contact.whatsapp) waNumber = saved.contact.whatsapp.replace(/\D/g, '');
      if (saved.contact.email)    toEmail  = saved.contact.email;
    }
  } catch {}
  return { waNumber, toEmail };
}

document.getElementById('btnSendWA').addEventListener('click', () => {
  if (!validateContactForm()) return;
  const { name, email, subject, message } = getContactFormData();
  const { waNumber } = getContactSettings();
  const text = `*New Message from EDA Website*\n\n*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject}\n\n*Message:*\n${message}`;
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
  document.getElementById('contactForm').reset();
});

document.getElementById('btnSendGmail').addEventListener('click', () => {
  if (!validateContactForm()) return;
  const { name, email, subject, message } = getContactFormData();
  const { toEmail } = getContactSettings();
  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(toEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
  document.getElementById('contactForm').reset();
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
