// ===================================================
//  EDA ADMIN PANEL — admin.js
// ===================================================

const ADMIN_PASSWORD = 'eda@admin2024';
const STORAGE_KEY = 'eda_data';

// ===== DEFAULT DATA =====
const DEFAULT_DATA = {
  carousel: [
    { img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&q=80', title: 'Empowering Communities<br>Through Education', subtitle: 'Helping vulnerable people overcome poverty since 2014', btn1: 'Donate Now', btn1Link: '#donate', btn2: 'Learn More', btn2Link: '#about' },
    { img: 'https://images.unsplash.com/photo-1576765608622-067973a79f53?w=1400&q=80', title: 'Healthcare for<br>Every Rwandan', subtitle: 'Providing access to quality medical care for vulnerable families', btn1: 'Donate Now', btn1Link: '#donate', btn2: 'Our Programs', btn2Link: '#programs' },
    { img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1400&q=80', title: 'Together for Our<br>Better Future', subtitle: 'Unity, empowerment, and innovation for sustainable development', btn1: 'Donate Now', btn1Link: '#donate', btn2: 'About Us', btn2Link: '#about' }
  ],
  stats: [
    { icon: 'fas fa-users', count: 5000, label: 'People Helped' },
    { icon: 'fas fa-graduation-cap', count: 800, label: 'Scholarships Given' },
    { icon: 'fas fa-heartbeat', count: 1200, label: 'Medical Consultations' },
    { icon: 'fas fa-hands-helping', count: 320, label: 'Volunteers' }
  ],
  programs: [
    { icon: 'fas fa-graduation-cap',   title: 'Education',                 desc: 'Scholarships and support for secondary and university students from vulnerable families.',      img: 'images/Picture28-1024x502.jpg',        longDesc: 'EDA\'s Education program bridges the gap between potential and opportunity for Rwanda\'s most vulnerable students.',        activities: ['Secondary school scholarships','University bursaries','School supply kits','Mentorship & tutoring','Back-to-school campaigns'] },
    { icon: 'fas fa-child',            title: 'Orphans Program',           desc: 'Providing shelter, education, healthcare, and emotional support for orphaned children.',        img: 'images/Picture26.jpg',                 longDesc: 'EDA\'s Orphans Program ensures orphaned children do not face the world alone, covering food, clothing, medical care and education.', activities: ['Food & nutritional support','Educational sponsorship','Healthcare access','Psychosocial counselling','Safe housing support'] },
    { icon: 'fas fa-heartbeat',        title: 'Healthcare',                desc: 'Ensuring access to quality medical care and health services for vulnerable populations.',       img: 'images/895A0460-1024x487.jpg',         longDesc: 'EDA partners with local clinics to bring medical consultations, screenings, and treatment to families who cannot afford care.',       activities: ['Free medical consultations','Health screening camps','Medication support','Maternal & child health','Health education workshops'] },
    { icon: 'fas fa-hand-holding-usd', title: 'Economic Empowerment',      desc: 'Training programs and microfinance initiatives to build sustainable livelihoods.',             img: 'images/MIBQ5453_yb1jF2W-1.jpg',       longDesc: 'EDA trains individuals in income-generating trades and connects them to microfinance so families build lasting financial independence.',  activities: ['Vocational skills training','Microfinance access','Business startup support','Financial literacy workshops','Job placement assistance'] },
    { icon: 'fas fa-female',           title: 'Youth & Women Empowerment', desc: 'Vocational skills development and leadership training for youth and women.',                   img: 'images/Youth-Impowering-1024x614.jpg', longDesc: 'EDA invests in women and youth through targeted leadership programs, vocational training, and mentorship for lasting change.',         activities: ['Leadership training','Tailoring & craft workshops','Youth entrepreneurship camps','Women\'s savings groups','Mentorship circles'] },
    { icon: 'fas fa-tint',             title: 'Water & Sanitation',        desc: 'Clean water access and sanitation infrastructure for underserved communities.',                img: 'images/umuganda-1-1024x768.jpg',       longDesc: 'EDA builds water points, improves sanitation facilities, and educates families on hygiene practices for healthier communities.',         activities: ['Water point construction','Latrine installation','Hygiene education campaigns','Community clean-up days','Water quality testing'] },
    { icon: 'fas fa-mosque',           title: 'Dawat Project',             desc: 'Promoting Islamic values, cultural respect, and spiritual development within communities.',     img: 'images/seminer_n-1024x768.jpg',        longDesc: 'The Dawat Project promotes Islamic values of compassion, unity, and service through seminars, Quran education and community gatherings.',  activities: ['Quranic education classes','Islamic seminars & lectures','Community iftars','Youth spiritual retreats','Interfaith dialogue events'] },
    { icon: 'fas fa-utensils',         title: 'Seasonal Programs',         desc: 'Iftar distribution, Udhiyat/Qurban, and other seasonal support initiatives.',                 img: 'images/Youth-Impowering-1-1024x614.jpg',longDesc: 'EDA marks every sacred season with acts of generosity — Ramadan Iftar meals, Eid Qurban distribution, and holiday gift programmes.',   activities: ['Ramadan Iftar distribution','Eid al-Adha Qurban','Food basket campaigns','Zakat collection & distribution','Holiday gift programmes'] }
  ],
  gallery: [
    { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&q=80', alt: 'Community Education' },
    { src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&q=80', alt: 'Community Support' },
    { src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80', alt: 'Empowerment Programs' },
    { src: 'https://images.unsplash.com/photo-1576765608622-067973a79f53?w=400&q=80', alt: 'Healthcare Services' },
    { src: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400&q=80', alt: 'Seasonal Programs' },
    { src: 'https://images.unsplash.com/photo-1524117074681-31bd4de22ad3?w=400&q=80', alt: 'Community Activities' }
  ],
  seasonal: [
    { img: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600&q=80', title: 'Iftar for the Fasting', desc: 'Providing iftar meals to fasting individuals and families during the holy month of Ramadan.' },
    { img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80', title: 'Udhiyat / Qurban', desc: 'Distributing meat from animal sacrifice to vulnerable families during Eid al-Adha.' },
    { img: 'https://images.unsplash.com/photo-1524117074681-31bd4de22ad3?w=600&q=80', title: 'Best Days', desc: 'Community support initiatives aligned with the best days of the Islamic calendar.' }
  ],
  about: {
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80',
    badgeYear: '2014',
    title: "Espoir De L'Avenir \u2013 Hope for the Future",
    p1: 'Founded in 2014 and officially recognized by the Rwanda Governance Board in 2018, EDA is dedicated to empowering Rwandan communities through education, innovation, and vocational training.',
    p2: 'Our mission is to help vulnerable people overcome poverty through education, empowerment, healthcare, and social development \u2014 driven by integrity, compassion, and a vision for sustainable change.',
    values: ['Integrity & Transparency', 'Compassion & Service', 'Empowerment & Innovation', 'Unity & Cultural Respect']
  },
  contact: { address: 'Kigali, Rwanda', phone: '+250 788 539 102', email: 'espoireda@gmail.com', whatsapp: '+250 785 310 052' },
  chatbot: {
    name: 'EDA Assistant',
    greeting: "Hello! 👋 I'm your EDA Assistant. How can I help you today?",
    customQA: []
  },
  social: [
    { platform: 'Facebook',   icon: 'fab fa-facebook-f',   url: '#', enabled: true  },
    { platform: 'Instagram',  icon: 'fab fa-instagram',    url: '#', enabled: true  },
    { platform: 'Twitter / X',icon: 'fab fa-x-twitter',    url: '#', enabled: true  },
    { platform: 'YouTube',    icon: 'fab fa-youtube',      url: '',  enabled: false },
    { platform: 'TikTok',     icon: 'fab fa-tiktok',       url: '',  enabled: false },
    { platform: 'LinkedIn',   icon: 'fab fa-linkedin-in',  url: '',  enabled: false },
    { platform: 'WhatsApp',   icon: 'fab fa-whatsapp',     url: '',  enabled: false }
  ],
  logo: 'images/logo.png',
  partners: [
    { name: 'Rwanda Governance Board', logo: 'images/partners/rgb-logo.png'         },
    { name: 'UNHCR Rwanda',            logo: 'images/partners/unhcr-logo.svg'        },
    { name: 'UNICEF Rwanda',           logo: 'images/partners/unicef-logo.png'       },
    { name: 'Ministry of Education',   logo: 'images/partners/mineduc-logo.svg'      },
    { name: 'Local NGO Network',       logo: 'images/partners/ngo-network-logo.png'  }
  ],
  donate: {
    hero: {
      img: 'images/895A0569-1024x495.jpg',
      label: 'Make a Difference',
      title: 'Donate Here',
      subtitle: 'Every contribution — big or small — transforms lives in Rwandan communities through education, healthcare, and empowerment.'
    },
    tiers: [
      {
        amount: 10,
        badge: 'Most Popular',
        badgeStyle: '',
        iconBg: 'linear-gradient(135deg,#fff200,#f9c80e)',
        iconClass: 'fas fa-hand-holding-heart',
        iconColor: '#1a1a1a',
        title: 'Provide Essential Support',
        featured: false,
        items: ['School supplies for a child', 'Hygiene kits for a family', 'Clean water for a week', 'Iftar meal for someone fasting']
      },
      {
        amount: 50,
        badge: 'Best Value',
        badgeStyle: 'red',
        iconBg: 'linear-gradient(135deg,#e63946,#c1121f)',
        iconClass: 'fas fa-users',
        iconColor: '#fff',
        title: 'Empower a Family',
        featured: true,
        items: ['School uniform & scholastic materials', 'Medical treatment for a patient', 'Monthly food support for a family', 'Sanitation project contribution']
      },
      {
        amount: 200,
        badge: 'Max Impact',
        badgeStyle: 'dark',
        iconBg: 'linear-gradient(135deg,#1a1a2e,#16213e)',
        iconClass: 'fas fa-star',
        iconColor: '#fff200',
        title: 'Transform a Life',
        featured: false,
        items: ['Full education sponsorship', 'Annual healthcare coverage', 'Vocational training program', 'Quranic education support']
      }
    ],
    bank: {
      name: 'Bank of Kigali Plc',
      accountName: "ESPOIR DE L'AVENIR",
      accountNo: '100010064826',
      iban: 'RW74 0401 0001 0064 8268 40',
      swift: 'BKIGRWRW',
      currency: 'USD (United States Dollar)'
    },
    momo: {
      contact: '+250 788 539 102'
    },
    contact: {
      phone: '+250 788 539 102',
      whatsapp: '+250 785 310 052',
      email: 'espoireda@gmail.com',
      address: 'Kigali, Rwanda'
    },
    impact: [
      { img: 'images/Picture28-1024x502.jpg', icon: 'fas fa-graduation-cap', title: 'Education', desc: 'Educate vulnerable children, fund scholarships, and provide school materials for students in need.' },
      { img: 'images/895A0460-1024x487.jpg', icon: 'fas fa-heartbeat', title: 'Healthcare', desc: 'Provide medical care, health screenings, and medication access to vulnerable families.' },
      { img: 'images/Youth-Impowering-1024x614.jpg', icon: 'fas fa-female', title: 'Youth & Women', desc: 'Empower youth and women with vocational training, leadership skills, and economic opportunities.' },
      { img: 'images/seminer_n-1024x768.jpg', icon: 'fas fa-child', title: 'Orphan Care', desc: 'Support orphans with essentials: food, shelter, clothing, education, and emotional care.' },
      { img: 'images/umuganda-1-1024x768.jpg', icon: 'fas fa-tint', title: 'Clean Water', desc: 'Deliver clean water infrastructure and sanitation solutions to underserved communities.' },
      { img: 'images/DAWA.jpg', icon: 'fas fa-star-and-crescent', title: 'Seasonal Relief', desc: 'Offer Iftar meals, Qurban meat distribution, and support during important religious seasons.' }
    ],
    cta: {
      title: 'Ready to Make a Difference?',
      subtitle: 'Together for our better future — your generosity changes lives in Rwanda today.'
    }
  }
};

// ===== DATA HELPERS =====
function getData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    const parsed = JSON.parse(saved);
    // Merge to ensure all keys exist
    return Object.assign({}, DEFAULT_DATA, parsed);
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  showToast('Changes saved successfully!');
}

// ===== TOAST =====
function showToast(msg, isError = false) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  toastMsg.textContent = msg;
  toast.style.background = isError ? '#c62828' : '#2e7d32';
  toast.querySelector('i').className = isError ? 'fas fa-exclamation-circle' : 'fas fa-check-circle';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== FILE READER (base64 upload) =====
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function bindImageUpload(fileInputId, urlInputId, previewId) {
  const fileInput = document.getElementById(fileInputId);
  const urlInput = document.getElementById(urlInputId);
  const preview = previewId ? document.getElementById(previewId) : null;

  if (!fileInput || !urlInput) return;

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    if (!file) return;
    try {
      const base64 = await readFileAsBase64(file);
      urlInput.value = base64;
      if (preview) { preview.src = base64; preview.style.display = 'block'; }
    } catch {
      showToast('Failed to read image file.', true);
    }
  });

  urlInput.addEventListener('input', () => {
    if (preview && urlInput.value) { preview.src = urlInput.value; preview.style.display = 'block'; }
  });
}

// ===== AUTH =====
let isLoggedIn = false;

function checkLogin() {
  isLoggedIn = sessionStorage.getItem('eda_admin_auth') === 'true';
  if (isLoggedIn) showAdmin();
}

function showAdmin() {
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('adminWrap').style.display = 'flex';
  renderSection('dashboard');
}

function doLogout() {
  sessionStorage.removeItem('eda_admin_auth');
  isLoggedIn = false;
  document.getElementById('adminWrap').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('loginPassword').value = '';
  document.getElementById('loginError').textContent = '';
}

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const pw = document.getElementById('loginPassword').value;
  if (pw === ADMIN_PASSWORD) {
    sessionStorage.setItem('eda_admin_auth', 'true');
    isLoggedIn = true;
    showAdmin();
  } else {
    const err = document.getElementById('loginError');
    err.textContent = 'Incorrect password. Please try again.';
    document.getElementById('loginPassword').value = '';
    document.getElementById('loginPassword').focus();
    setTimeout(() => { err.textContent = ''; }, 3000);
  }
});

document.getElementById('togglePw').addEventListener('click', () => {
  const input = document.getElementById('loginPassword');
  const icon = document.getElementById('togglePw').querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
});

document.getElementById('logoutBtn').addEventListener('click', doLogout);

// ===== SIDEBAR TOGGLE =====
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');

document.getElementById('sidebarOpen').addEventListener('click', () => {
  sidebar.classList.add('open');
  overlay.classList.add('show');
});

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
}

document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);

// ===== NAV ROUTING =====
let activeSection = 'dashboard';

document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const section = item.getAttribute('data-section');
    navigateTo(section);
    closeSidebar();
  });
});

function navigateTo(section) {
  activeSection = section;
  document.querySelectorAll('.sidebar-nav .nav-item').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-section') === section);
  });
  const titles = {
    dashboard: 'Dashboard',
    carousel: 'Carousel Slides',
    stats: 'Stats',
    programs: 'Programs',
    gallery: 'Gallery',
    seasonal: 'Seasonal Programs',
    about: 'About',
    contact: 'Contact',
    partners: 'Partners',
    social: 'Social Media',
    chatbot: 'Chatbot Settings',
    donate: 'Donate Page'
  };
  document.getElementById('topbarTitle').textContent = titles[section] || section;
  renderSection(section);
}

function renderSection(section) {
  const content = document.getElementById('adminContent');
  const data = getData();
  switch (section) {
    case 'dashboard': content.innerHTML = renderDashboard(data); bindDashboard(); break;
    case 'carousel':  content.innerHTML = renderCarouselSection(data); bindCarousel(data); break;
    case 'stats':     content.innerHTML = renderStatsSection(data); bindStats(); break;
    case 'programs':  content.innerHTML = renderProgramsSection(data); bindPrograms(data); break;
    case 'gallery':   content.innerHTML = renderGallerySection(data); bindGallery(data); break;
    case 'seasonal':  content.innerHTML = renderSeasonalSection(data); bindSeasonal(); break;
    case 'about':     content.innerHTML = renderAboutSection(data); bindAbout(); break;
    case 'contact':   content.innerHTML = renderContactSection(data); bindContact(); break;
    case 'partners':  content.innerHTML = renderPartnersSection(data); bindPartners(data); break;
    case 'social':    content.innerHTML = renderSocialSection(data); bindSocial(); break;
    case 'chatbot':   content.innerHTML = renderChatbotSection(data); bindChatbot(); break;
    case 'donate':    content.innerHTML = renderDonateSection(data); bindDonate(); break;
    default: content.innerHTML = '<p>Section not found.</p>';
  }
}

// ===================================================
//  DASHBOARD
// ===================================================
function renderDashboard(data) {
  return `
    <div class="section-title">Dashboard</div>
    <div class="section-desc">Overview of your website content.</div>

    <div class="dashboard-grid">
      <div class="dash-card">
        <div class="dash-icon red"><i class="fas fa-images"></i></div>
        <div class="dash-info">
          <h3>${data.carousel.length}</h3>
          <p>Carousel Slides</p>
        </div>
      </div>
      <div class="dash-card">
        <div class="dash-icon blue"><i class="fas fa-hands-helping"></i></div>
        <div class="dash-info">
          <h3>${data.programs.length}</h3>
          <p>Programs</p>
        </div>
      </div>
      <div class="dash-card">
        <div class="dash-icon green"><i class="fas fa-photo-film"></i></div>
        <div class="dash-info">
          <h3>${data.gallery.length}</h3>
          <p>Gallery Photos</p>
        </div>
      </div>
      <div class="dash-card">
        <div class="dash-icon orange"><i class="fas fa-chart-bar"></i></div>
        <div class="dash-info">
          <h3>${data.stats.length}</h3>
          <p>Stats</p>
        </div>
      </div>
      <div class="dash-card">
        <div class="dash-icon purple"><i class="fas fa-handshake"></i></div>
        <div class="dash-info">
          <h3>${data.partners.length}</h3>
          <p>Partners</p>
        </div>
      </div>
    </div>

    <div class="quick-actions">
      <h3>Quick Navigation</h3>
      <div class="quick-grid">
        <button class="quick-item" data-goto="carousel"><i class="fas fa-images"></i>Carousel</button>
        <button class="quick-item" data-goto="stats"><i class="fas fa-chart-bar"></i>Stats</button>
        <button class="quick-item" data-goto="programs"><i class="fas fa-hands-helping"></i>Programs</button>
        <button class="quick-item" data-goto="gallery"><i class="fas fa-photo-film"></i>Gallery</button>
        <button class="quick-item" data-goto="seasonal"><i class="fas fa-star-and-crescent"></i>Seasonal</button>
        <button class="quick-item" data-goto="about"><i class="fas fa-info-circle"></i>About</button>
        <button class="quick-item" data-goto="contact"><i class="fas fa-envelope"></i>Contact</button>
        <button class="quick-item" data-goto="partners"><i class="fas fa-handshake"></i>Partners</button>
      </div>
    </div>
  `;
}

function bindDashboard() {
  document.querySelectorAll('.quick-item[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-goto')));
  });
}

// ===================================================
//  CAROUSEL
// ===================================================
function renderCarouselSection(data) {
  const slides = data.carousel.map((s, i) => `
    <div class="slide-item" data-index="${i}">
      <div class="slide-num">${i + 1}</div>
      <img class="img-preview" src="${s.img}" alt="Slide ${i+1}" onerror="this.src='https://via.placeholder.com/80x56?text=IMG'" />
      <div class="slide-info">
        <strong>${s.title.replace(/<br>/gi, ' ')}</strong>
        <span>${s.subtitle}</span>
      </div>
      <div class="slide-actions">
        <button class="btn btn-edit btn-edit-slide" data-index="${i}"><i class="fas fa-pen"></i> Edit</button>
        <button class="btn btn-delete btn-delete-slide" data-index="${i}"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');

  return `
    <div class="section-title">Carousel Slides</div>
    <div class="section-desc">Manage the hero carousel slides shown on the homepage.</div>

    <div class="card">
      <div class="card-title"><i class="fas fa-list"></i> Current Slides</div>
      <div class="slide-list" id="slideList">${slides}</div>
      <button class="btn btn-add" id="btnAddSlide"><i class="fas fa-plus"></i> Add New Slide</button>
    </div>

    <div id="slideFormWrap"></div>
  `;
}

function buildSlideForm(slide, index) {
  const isEdit = index !== null && index !== undefined;
  return `
    <div class="edit-form-wrap" id="slideFormInner">
      <div class="edit-form-title">
        <i class="fas fa-pen"></i>
        ${isEdit ? `Edit Slide ${index + 1}` : 'Add New Slide'}
      </div>
      <div class="form-group">
        <label>Background Image</label>
        <div class="upload-row">
          <input type="text" id="sfImg" placeholder="https://... or upload file" value="${slide ? slide.img : ''}" />
          <label class="btn-upload" for="sfImgFile"><i class="fas fa-upload"></i> Upload</label>
          <input type="file" id="sfImgFile" class="hidden-file" accept="image/*" />
        </div>
        <img id="sfImgPreview" class="img-preview-lg" src="${slide ? slide.img : ''}" style="${slide ? '' : 'display:none'}" onerror="this.style.display='none'" />
      </div>
      <div class="form-group">
        <label>Title (use &lt;br&gt; for line break)</label>
        <input type="text" id="sfTitle" placeholder="Title with <br> for line break" value="${slide ? slide.title : ''}" />
      </div>
      <div class="form-group">
        <label>Subtitle</label>
        <input type="text" id="sfSubtitle" placeholder="Subtitle text" value="${slide ? slide.subtitle : ''}" />
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Button 1 Text</label>
          <input type="text" id="sfBtn1" placeholder="e.g. Donate Now" value="${slide ? slide.btn1 : 'Donate Now'}" />
        </div>
        <div class="form-group">
          <label>Button 1 Link</label>
          <input type="text" id="sfBtn1Link" placeholder="#donate" value="${slide ? slide.btn1Link : '#donate'}" />
        </div>
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Button 2 Text</label>
          <input type="text" id="sfBtn2" placeholder="e.g. Learn More" value="${slide ? slide.btn2 : 'Learn More'}" />
        </div>
        <div class="form-group">
          <label>Button 2 Link</label>
          <input type="text" id="sfBtn2Link" placeholder="#about" value="${slide ? slide.btn2Link : '#about'}" />
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveSlide" data-index="${isEdit ? index : 'new'}">
          <i class="fas fa-save"></i> ${isEdit ? 'Save Changes' : 'Add Slide'}
        </button>
        <button class="btn btn-cancel" id="btnCancelSlide"><i class="fas fa-times"></i> Cancel</button>
      </div>
    </div>
  `;
}

function bindCarousel(data) {
  document.getElementById('btnAddSlide').addEventListener('click', () => {
    document.getElementById('slideFormWrap').innerHTML = buildSlideForm(null, null);
    bindSlideForm(data);
    document.getElementById('slideFormWrap').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('.btn-edit-slide').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.getAttribute('data-index'));
      document.getElementById('slideFormWrap').innerHTML = buildSlideForm(data.carousel[i], i);
      bindSlideForm(data);
      document.getElementById('slideFormWrap').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.btn-delete-slide').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.getAttribute('data-index'));
      if (data.carousel.length <= 1) { showToast('Must have at least 1 slide.', true); return; }
      if (!confirm(`Delete slide ${i + 1}?`)) return;
      const d = getData();
      d.carousel.splice(i, 1);
      saveData(d);
      renderSection('carousel');
    });
  });
}

function bindSlideForm(data) {
  bindImageUpload('sfImgFile', 'sfImg', 'sfImgPreview');

  document.getElementById('btnCancelSlide').addEventListener('click', () => {
    document.getElementById('slideFormWrap').innerHTML = '';
  });

  document.getElementById('btnSaveSlide').addEventListener('click', () => {
    const img = document.getElementById('sfImg').value.trim();
    const title = document.getElementById('sfTitle').value.trim();
    const subtitle = document.getElementById('sfSubtitle').value.trim();
    const btn1 = document.getElementById('sfBtn1').value.trim();
    const btn1Link = document.getElementById('sfBtn1Link').value.trim();
    const btn2 = document.getElementById('sfBtn2').value.trim();
    const btn2Link = document.getElementById('sfBtn2Link').value.trim();

    if (!img || !title || !subtitle) { showToast('Image, title and subtitle are required.', true); return; }

    const slide = { img, title, subtitle, btn1: btn1 || 'Donate Now', btn1Link: btn1Link || '#donate', btn2: btn2 || 'Learn More', btn2Link: btn2Link || '#about' };
    const indexAttr = document.getElementById('btnSaveSlide').getAttribute('data-index');
    const d = getData();

    if (indexAttr === 'new') {
      d.carousel.push(slide);
    } else {
      d.carousel[parseInt(indexAttr)] = slide;
    }
    saveData(d);
    renderSection('carousel');
  });
}

// ===================================================
//  STATS
// ===================================================
function renderStatsSection(data) {
  const rows = data.stats.map((s, i) => `
    <div class="stat-row">
      <div class="stat-row-num">${i + 1}</div>
      <div class="form-group" style="margin:0">
        <label>Icon Class</label>
        <input type="text" class="stat-icon" data-index="${i}" value="${s.icon}" placeholder="fas fa-users" />
      </div>
      <div class="form-group" style="margin:0">
        <label>Count</label>
        <input type="number" class="stat-count" data-index="${i}" value="${s.count}" placeholder="5000" min="0" />
      </div>
      <div class="form-group" style="margin:0">
        <label>Label</label>
        <input type="text" class="stat-label" data-index="${i}" value="${s.label}" placeholder="People Helped" />
      </div>
    </div>
  `).join('');

  return `
    <div class="section-title">Stats</div>
    <div class="section-desc">Edit the 4 statistics shown in the red banner. Icon classes are from FontAwesome 6 (e.g. <code>fas fa-users</code>).</div>

    <div class="card">
      <div class="card-title"><i class="fas fa-chart-bar"></i> Statistics Editor</div>
      <div class="stats-editor">${rows}</div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveStats"><i class="fas fa-save"></i> Save Changes</button>
      </div>
    </div>
  `;
}

function bindStats() {
  document.getElementById('btnSaveStats').addEventListener('click', () => {
    const d = getData();
    document.querySelectorAll('.stat-row').forEach((row, i) => {
      if (!d.stats[i]) d.stats[i] = {};
      d.stats[i].icon = row.querySelector('.stat-icon').value.trim() || d.stats[i].icon;
      d.stats[i].count = parseInt(row.querySelector('.stat-count').value) || 0;
      d.stats[i].label = row.querySelector('.stat-label').value.trim() || d.stats[i].label;
    });
    saveData(d);
  });
}

// ===================================================
//  PROGRAMS
// ===================================================
function renderProgramsSection(data) {
  const list = data.programs.map((p, i) => `
    <div class="program-row" data-index="${i}">
      <div class="program-icon-preview"><i class="${p.icon}"></i></div>
      <div class="program-info">
        <strong>${p.title}</strong>
        <span>${p.desc}</span>
      </div>
      <div class="program-actions">
        <button class="btn btn-edit btn-edit-program" data-index="${i}"><i class="fas fa-pen"></i> Edit</button>
        <button class="btn btn-delete btn-delete-program" data-index="${i}"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');

  return `
    <div class="section-title">Programs</div>
    <div class="section-desc">Manage the programs shown on the homepage.</div>

    <div class="card">
      <div class="card-title"><i class="fas fa-hands-helping"></i> Programs List</div>
      <div class="programs-list" id="programsList">${list}</div>
      <button class="btn btn-add" id="btnAddProgram"><i class="fas fa-plus"></i> Add New Program</button>
    </div>

    <div id="programFormWrap"></div>
  `;
}

const ICON_PICKER_ICONS = [
  { cls: 'fas fa-graduation-cap',   label: 'Education'        },
  { cls: 'fas fa-child',            label: 'Orphans'          },
  { cls: 'fas fa-heartbeat',        label: 'Healthcare'       },
  { cls: 'fas fa-hand-holding-usd', label: 'Economic'         },
  { cls: 'fas fa-female',           label: 'Women'            },
  { cls: 'fas fa-tint',             label: 'Water'            },
  { cls: 'fas fa-mosque',           label: 'Dawat'            },
  { cls: 'fas fa-utensils',         label: 'Food'             },
  { cls: 'fas fa-users',            label: 'Community'        },
  { cls: 'fas fa-hands-helping',    label: 'Helping'          },
  { cls: 'fas fa-star-and-crescent',label: 'Seasonal'         },
  { cls: 'fas fa-heart',            label: 'Care'             },
  { cls: 'fas fa-home',             label: 'Shelter'          },
  { cls: 'fas fa-book',             label: 'Learning'         },
  { cls: 'fas fa-globe',            label: 'Global'           },
  { cls: 'fas fa-seedling',         label: 'Growth'           },
  { cls: 'fas fa-sun',              label: 'Hope'             },
  { cls: 'fas fa-tools',            label: 'Vocational'       },
  { cls: 'fas fa-stethoscope',      label: 'Medical'          },
  { cls: 'fas fa-baby',             label: 'Children'         },
  { cls: 'fas fa-leaf',             label: 'Environment'      },
  { cls: 'fas fa-hand-holding-heart',label:'Charity'          },
  { cls: 'fas fa-school',           label: 'School'           },
  { cls: 'fas fa-hospital',         label: 'Hospital'         },
  { cls: 'fas fa-pray',             label: 'Prayer'           },
  { cls: 'fas fa-piggy-bank',       label: 'Finance'          },
  { cls: 'fas fa-water',            label: 'Water (alt)'      },
  { cls: 'fas fa-shield-alt',       label: 'Protection'       },
  { cls: 'fas fa-lightbulb',        label: 'Innovation'       },
  { cls: 'fas fa-star',             label: 'Excellence'       },
];

function buildIconPicker(currentIcon) {
  const grid = ICON_PICKER_ICONS.map(ic => `
    <button type="button" class="icon-pick-btn ${currentIcon === ic.cls ? 'selected' : ''}"
      data-icon="${ic.cls}" title="${ic.label}">
      <i class="${ic.cls}"></i>
    </button>
  `).join('');

  return `
    <div class="form-group">
      <label>Icon</label>
      <div class="icon-picker-wrap" id="iconPickerWrap">
        <div class="icon-picker-trigger" id="iconPickerTrigger">
          <div class="picker-icon-preview"><i class="${currentIcon || 'fas fa-circle'}" id="pickerPreviewIcon"></i></div>
          <span class="picker-label" id="pickerLabel">${ICON_PICKER_ICONS.find(i=>i.cls===currentIcon)?.label || (currentIcon || 'Click to choose icon')}</span>
          <i class="fas fa-chevron-down picker-chevron"></i>
        </div>
        <div class="icon-picker-dropdown" id="iconPickerDropdown" style="display:none">
          <input type="text" class="icon-picker-search" id="iconSearch" placeholder="Search icons..." />
          <div class="icon-picker-grid" id="iconGrid">${grid}</div>
        </div>
        <input type="hidden" id="pfIcon" value="${currentIcon || 'fas fa-circle'}" />
      </div>
    </div>
  `;
}

function buildProgramForm(prog, index) {
  const isEdit = index !== null && index !== undefined;
  return `
    <div class="edit-form-wrap">
      <div class="edit-form-title">
        <i class="fas fa-pen"></i> ${isEdit ? 'Edit Program' : 'Add New Program'}
      </div>
      ${buildIconPicker(prog ? prog.icon : '')}
      <div class="form-group">
        <label>Title</label>
        <input type="text" id="pfTitle" placeholder="Program Title" value="${prog ? prog.title : ''}" />
      </div>
      <div class="form-group">
        <label>Short Description <span style="font-weight:400;color:var(--gray-600)">(shown on homepage card)</span></label>
        <textarea id="pfDesc" rows="2" placeholder="Short description...">${prog ? prog.desc : ''}</textarea>
      </div>
      <div class="form-group">
        <label>Program Image <span style="font-weight:400;color:var(--gray-600)">(shown on detail page)</span></label>
        <div class="upload-row">
          <input type="text" id="pfImg" placeholder="https://... or upload" value="${prog && prog.img ? prog.img : ''}" />
          <label class="btn-upload" for="pfImgFile"><i class="fas fa-upload"></i> Upload</label>
          <input type="file" id="pfImgFile" class="hidden-file" accept="image/*" />
        </div>
        <img id="pfImgPreview" class="img-preview-lg" src="${prog && prog.img ? prog.img : ''}" style="${prog && prog.img ? '' : 'display:none'}" onerror="this.style.display='none'" />
      </div>
      <div class="form-group">
        <label>Full Description <span style="font-weight:400;color:var(--gray-600)">(shown on detail page)</span></label>
        <textarea id="pfLongDesc" rows="4" placeholder="Detailed program description...">${prog && prog.longDesc ? prog.longDesc : ''}</textarea>
      </div>
      <div class="form-group">
        <label>Key Activities <span style="font-weight:400;color:var(--gray-600)">(one per line — shown as bullet list)</span></label>
        <textarea id="pfActivities" rows="5" placeholder="Activity one&#10;Activity two&#10;Activity three">${prog && prog.activities ? prog.activities.join('\n') : ''}</textarea>
      </div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveProgram" data-index="${isEdit ? index : 'new'}">
          <i class="fas fa-save"></i> ${isEdit ? 'Save Changes' : 'Add Program'}
        </button>
        <button class="btn btn-cancel" id="btnCancelProgram"><i class="fas fa-times"></i> Cancel</button>
      </div>
    </div>
  `;
}

function bindIconPicker() {
  const trigger  = document.getElementById('iconPickerTrigger');
  const dropdown = document.getElementById('iconPickerDropdown');
  const hidden   = document.getElementById('pfIcon');
  const search   = document.getElementById('iconSearch');
  if (!trigger) return;

  trigger.addEventListener('click', () => {
    const open = dropdown.style.display === 'block';
    dropdown.style.display = open ? 'none' : 'block';
    if (!open) search.focus();
  });

  // Close when clicking outside
  document.addEventListener('mousedown', function closePicker(e) {
    if (!document.getElementById('iconPickerWrap')?.contains(e.target)) {
      dropdown.style.display = 'none';
      document.removeEventListener('mousedown', closePicker);
    }
  });

  // Search filter
  search.addEventListener('input', () => {
    const q = search.value.toLowerCase();
    document.querySelectorAll('.icon-pick-btn').forEach(btn => {
      const label = btn.getAttribute('title').toLowerCase();
      const cls   = btn.getAttribute('data-icon').toLowerCase();
      btn.style.display = (label.includes(q) || cls.includes(q)) ? '' : 'none';
    });
  });

  // Icon selection
  document.getElementById('iconGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('.icon-pick-btn');
    if (!btn) return;
    const cls   = btn.getAttribute('data-icon');
    const label = btn.getAttribute('title');
    hidden.value = cls;
    document.getElementById('pickerPreviewIcon').className = cls;
    document.getElementById('pickerLabel').textContent = label;
    document.querySelectorAll('.icon-pick-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    dropdown.style.display = 'none';
  });
}

function bindPrograms(data) {
  document.getElementById('btnAddProgram').addEventListener('click', () => {
    document.getElementById('programFormWrap').innerHTML = buildProgramForm(null, null);
    bindProgramForm(data);
    document.getElementById('programFormWrap').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('.btn-edit-program').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.getAttribute('data-index'));
      document.getElementById('programFormWrap').innerHTML = buildProgramForm(data.programs[i], i);
      bindProgramForm(data);
      document.getElementById('programFormWrap').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.btn-delete-program').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.getAttribute('data-index'));
      if (!confirm('Delete this program?')) return;
      const d = getData();
      d.programs.splice(i, 1);
      saveData(d);
      renderSection('programs');
    });
  });
}

function bindProgramForm(data) {
  bindIconPicker();

  document.getElementById('btnCancelProgram').addEventListener('click', () => {
    document.getElementById('programFormWrap').innerHTML = '';
  });

  bindImageUpload('pfImgFile', 'pfImg', 'pfImgPreview');

  document.getElementById('btnSaveProgram').addEventListener('click', () => {
    const icon     = document.getElementById('pfIcon').value.trim();
    const title    = document.getElementById('pfTitle').value.trim();
    const desc     = document.getElementById('pfDesc').value.trim();
    const img      = document.getElementById('pfImg').value.trim();
    const longDesc = document.getElementById('pfLongDesc').value.trim();
    const rawActs  = document.getElementById('pfActivities').value.trim();
    const activities = rawActs ? rawActs.split('\n').map(s => s.trim()).filter(Boolean) : [];

    if (!title || !desc) { showToast('Title and description are required.', true); return; }

    const prog = { icon: icon || 'fas fa-circle', title, desc, img, longDesc, activities };
    const indexAttr = document.getElementById('btnSaveProgram').getAttribute('data-index');
    const d = getData();

    if (indexAttr === 'new') {
      d.programs.push(prog);
    } else {
      d.programs[parseInt(indexAttr)] = prog;
    }
    saveData(d);
    renderSection('programs');
  });
}

// ===================================================
//  GALLERY
// ===================================================
function renderGallerySection(data) {
  const items = data.gallery.map((g, i) => `
    <div class="gallery-admin-item" data-index="${i}">
      <img src="${g.src}" alt="${g.alt}" onerror="this.src='https://via.placeholder.com/160x120?text=IMG'" />
      <div class="gallery-item-overlay">
        <button class="btn btn-delete btn-delete-gallery" data-index="${i}" style="padding:6px 10px;font-size:0.75rem;">
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
      <div class="gallery-item-alt">${g.alt}</div>
    </div>
  `).join('');

  return `
    <div class="section-title">Gallery</div>
    <div class="section-desc">Manage gallery photos. Hover over a photo to delete it.</div>

    <div class="card">
      <div class="card-title"><i class="fas fa-photo-film"></i> Gallery Photos (${data.gallery.length})</div>
      <div class="gallery-admin-grid" id="galleryAdminGrid">${items || '<p style="color:var(--gray-600)">No photos yet.</p>'}</div>
    </div>

    <div class="card">
      <div class="card-title"><i class="fas fa-plus"></i> Add New Photo</div>
      <div class="form-group">
        <label>Image</label>
        <div class="upload-row">
          <input type="text" id="gfSrc" placeholder="https://... or upload file" />
          <label class="btn-upload" for="gfSrcFile"><i class="fas fa-upload"></i> Upload</label>
          <input type="file" id="gfSrcFile" class="hidden-file" accept="image/*" />
        </div>
        <img id="gfSrcPreview" class="img-preview-lg" style="display:none" />
      </div>
      <div class="form-group">
        <label>Alt Text / Caption</label>
        <input type="text" id="gfAlt" placeholder="e.g. Community Education" />
      </div>
      <div class="form-actions">
        <button class="btn btn-add" id="btnAddGallery"><i class="fas fa-plus"></i> Add Photo</button>
      </div>
    </div>
  `;
}

function bindGallery(data) {
  bindImageUpload('gfSrcFile', 'gfSrc', 'gfSrcPreview');

  document.querySelectorAll('.btn-delete-gallery').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const i = parseInt(btn.getAttribute('data-index'));
      if (!confirm('Delete this photo?')) return;
      const d = getData();
      d.gallery.splice(i, 1);
      saveData(d);
      renderSection('gallery');
    });
  });

  document.getElementById('btnAddGallery').addEventListener('click', () => {
    const src = document.getElementById('gfSrc').value.trim();
    const alt = document.getElementById('gfAlt').value.trim();
    if (!src) { showToast('Please provide an image URL or upload a file.', true); return; }
    const d = getData();
    d.gallery.push({ src, alt: alt || 'Gallery Image' });
    saveData(d);
    renderSection('gallery');
  });
}

// ===================================================
//  SEASONAL
// ===================================================
function buildSeasonalCard(s, i) {
  return `
    <div class="seasonal-edit-card" data-index="${i}">
      <div class="seasonal-edit-header">
        <i class="fas fa-star-and-crescent"></i> Seasonal Program ${i + 1}
        <button class="btn btn-delete btn-delete-seasonal" data-index="${i}" style="margin-left:auto;padding:4px 10px;font-size:0.78rem">
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
      <div class="seasonal-edit-body">
        <div class="form-group">
          <label>Image</label>
          <div class="upload-row">
            <input type="text" id="seImg${i}" placeholder="https://... or upload" value="${s.img || ''}" />
            <label class="btn-upload" for="seImgFile${i}"><i class="fas fa-upload"></i> Upload</label>
            <input type="file" id="seImgFile${i}" class="hidden-file" accept="image/*" />
          </div>
          <img id="seImgPreview${i}" class="img-preview-lg" src="${s.img || ''}" onerror="this.style.display='none'" style="${s.img ? '' : 'display:none'}" />
        </div>
        <div class="form-group">
          <label>Title</label>
          <input type="text" id="seTitle${i}" placeholder="e.g. Iftar for the Fasting" value="${s.title || ''}" />
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea id="seDesc${i}" rows="3" placeholder="Short description...">${s.desc || ''}</textarea>
        </div>
      </div>
    </div>
  `;
}

function renderSeasonalSection(data) {
  const cards = data.seasonal.map((s, i) => buildSeasonalCard(s, i)).join('');

  return `
    <div class="section-title">Seasonal Programs</div>
    <div class="section-desc">Add, edit, or remove seasonal programs shown on the homepage. Click <strong>Save All</strong> after making changes.</div>

    <div class="seasonal-editor" id="seasonalEditor">${cards}</div>

    <div class="form-actions" style="margin-bottom:24px">
      <button class="btn btn-add" id="btnAddSeasonal"><i class="fas fa-plus"></i> Add Seasonal Program</button>
      <button class="btn btn-save" id="btnSaveSeasonal"><i class="fas fa-save"></i> Save All</button>
    </div>
  `;
}

function bindSeasonal() {
  const data = getData();

  // Bind image uploads for all existing cards
  function bindAllUploads() {
    const cards = document.querySelectorAll('.seasonal-edit-card');
    cards.forEach(card => {
      const i = card.getAttribute('data-index');
      bindImageUpload(`seImgFile${i}`, `seImg${i}`, `seImgPreview${i}`);
    });
  }
  bindAllUploads();

  // Delete a seasonal program
  document.getElementById('seasonalEditor').addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-delete-seasonal');
    if (!btn) return;
    const i = parseInt(btn.getAttribute('data-index'));
    if (data.seasonal.length <= 1) { showToast('Must have at least 1 seasonal program.', true); return; }
    if (!confirm('Delete this seasonal program?')) return;
    const d = getData();
    d.seasonal.splice(i, 1);
    saveData(d);
    renderSection('seasonal');
  });

  // Add new seasonal program
  document.getElementById('btnAddSeasonal').addEventListener('click', () => {
    const editor = document.getElementById('seasonalEditor');
    const i      = editor.querySelectorAll('.seasonal-edit-card').length;
    const newCard = document.createElement('div');
    newCard.innerHTML = buildSeasonalCard({ img: '', title: '', desc: '' }, i);
    editor.appendChild(newCard.firstElementChild);
    bindImageUpload(`seImgFile${i}`, `seImg${i}`, `seImgPreview${i}`);
    newCard.firstElementChild && newCard.firstElementChild.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('seasonalEditor').lastElementChild.scrollIntoView({ behavior: 'smooth' });
  });

  // Save all
  document.getElementById('btnSaveSeasonal').addEventListener('click', () => {
    const d     = getData();
    const cards = document.querySelectorAll('.seasonal-edit-card');
    d.seasonal  = Array.from(cards).map(card => {
      const i = card.getAttribute('data-index');
      return {
        img:   document.getElementById(`seImg${i}`).value.trim(),
        title: document.getElementById(`seTitle${i}`).value.trim(),
        desc:  document.getElementById(`seDesc${i}`).value.trim()
      };
    }).filter(s => s.title);   // skip any blank cards
    saveData(d);
    renderSection('seasonal');
  });
}

// ===================================================
//  ABOUT
// ===================================================
function renderAboutSection(data) {
  const a   = data.about;
  const logo = data.logo || 'images/logo.png';
  const valuesHTML = (a.values || []).map((v, i) => `
    <div class="value-row">
      <input type="text" class="value-input" data-index="${i}" value="${v}" placeholder="Value..." />
      <button class="btn-remove-value" data-index="${i}" title="Remove"><i class="fas fa-times"></i></button>
    </div>
  `).join('');

  return `
    <div class="section-title">About Section</div>
    <div class="section-desc">Edit the About Us section content.</div>

    <div class="card">
      <div class="card-title"><i class="fas fa-image"></i> Site Logo</div>
      <p style="font-size:0.85rem;color:var(--gray-600);margin-bottom:16px;line-height:1.6">
        Upload or paste a URL for your logo. It will appear in the <strong>navbar</strong>, <strong>footer</strong>,
        <strong>login screen</strong>, and <strong>sidebar</strong> across all pages automatically.
      </p>
      <div class="logo-preview-wrap">
        <div class="logo-preview-box">
          <img id="logoPreview" src="${logo}" alt="Site Logo" onerror="this.src='images/logo.png'" />
        </div>
        <div class="logo-upload-col">
          <div class="form-group">
            <label>Logo URL or Upload</label>
            <div class="upload-row">
              <input type="text" id="logoUrl" placeholder="https://... or upload a file" value="${logo}" />
              <label class="btn-upload" for="logoFile"><i class="fas fa-upload"></i> Upload</label>
              <input type="file" id="logoFile" class="hidden-file" accept="image/*" />
            </div>
          </div>
          <div class="form-actions" style="margin-top:8px">
            <button class="btn btn-save" id="btnSaveLogo"><i class="fas fa-save"></i> Save Logo</button>
            <button class="btn btn-cancel" id="btnResetLogo"><i class="fas fa-undo"></i> Reset to Default</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title"><i class="fas fa-image"></i> About Image</div>
      <div class="form-group">
        <label>Image</label>
        <div class="upload-row">
          <input type="text" id="abImg" placeholder="https://..." value="${a.img}" />
          <label class="btn-upload" for="abImgFile"><i class="fas fa-upload"></i> Upload</label>
          <input type="file" id="abImgFile" class="hidden-file" accept="image/*" />
        </div>
        <img id="abImgPreview" class="img-preview-lg" src="${a.img}" onerror="this.style.display='none'" />
      </div>
      <div class="form-group">
        <label>Badge Year (e.g. 2014)</label>
        <input type="text" id="abBadgeYear" value="${a.badgeYear}" placeholder="2014" style="max-width:120px" />
      </div>
    </div>

    <div class="card">
      <div class="card-title"><i class="fas fa-pen"></i> About Text</div>
      <div class="form-group">
        <label>Title</label>
        <input type="text" id="abTitle" value="${a.title}" placeholder="About section title" />
      </div>
      <div class="form-group">
        <label>Paragraph 1</label>
        <textarea id="abP1" rows="3">${a.p1}</textarea>
      </div>
      <div class="form-group">
        <label>Paragraph 2</label>
        <textarea id="abP2" rows="3">${a.p2}</textarea>
      </div>
    </div>

    <div class="card">
      <div class="card-title"><i class="fas fa-check-circle"></i> Core Values</div>
      <div class="values-list" id="valuesList">${valuesHTML}</div>
      <button class="btn btn-add" id="btnAddValue"><i class="fas fa-plus"></i> Add Value</button>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveAbout"><i class="fas fa-save"></i> Save All About Changes</button>
      </div>
    </div>
  `;
}

function bindAbout() {
  // --- Logo ---
  bindImageUpload('logoFile', 'logoUrl', 'logoPreview');

  // Live URL preview
  document.getElementById('logoUrl').addEventListener('input', () => {
    const v = document.getElementById('logoUrl').value.trim();
    if (v) document.getElementById('logoPreview').src = v;
  });

  document.getElementById('btnSaveLogo').addEventListener('click', () => {
    const d   = getData();
    const url = document.getElementById('logoUrl').value.trim();
    if (!url) { showToast('Please enter a logo URL or upload a file.', true); return; }
    d.logo = url;
    saveData(d);
    // Update admin panel's own logo images live
    applyLogoToAdminPanel(url);
  });

  document.getElementById('btnResetLogo').addEventListener('click', () => {
    const d = getData();
    d.logo  = 'images/logo.png';
    saveData(d);
    document.getElementById('logoUrl').value = 'images/logo.png';
    document.getElementById('logoPreview').src = 'images/logo.png';
    applyLogoToAdminPanel('images/logo.png');
  });

  // --- About Image ---
  bindImageUpload('abImgFile', 'abImg', 'abImgPreview');

  document.getElementById('btnAddValue').addEventListener('click', () => {
    const list = document.getElementById('valuesList');
    const index = list.querySelectorAll('.value-row').length;
    const row = document.createElement('div');
    row.className = 'value-row';
    row.innerHTML = `
      <input type="text" class="value-input" data-index="${index}" placeholder="New value..." />
      <button class="btn-remove-value" data-index="${index}" title="Remove"><i class="fas fa-times"></i></button>
    `;
    list.appendChild(row);
    bindRemoveValues();
  });

  bindRemoveValues();

  document.getElementById('btnSaveAbout').addEventListener('click', () => {
    const d = getData();
    d.about.img = document.getElementById('abImg').value.trim() || d.about.img;
    d.about.badgeYear = document.getElementById('abBadgeYear').value.trim() || d.about.badgeYear;
    d.about.title = document.getElementById('abTitle').value.trim() || d.about.title;
    d.about.p1 = document.getElementById('abP1').value.trim() || d.about.p1;
    d.about.p2 = document.getElementById('abP2').value.trim() || d.about.p2;
    const valueInputs = document.querySelectorAll('.value-input');
    d.about.values = Array.from(valueInputs).map(inp => inp.value.trim()).filter(v => v.length > 0);
    saveData(d);
  });
}

function bindRemoveValues() {
  document.querySelectorAll('.btn-remove-value').forEach(btn => {
    btn.onclick = () => {
      btn.closest('.value-row').remove();
    };
  });
}

// ===================================================
//  CONTACT
// ===================================================
function renderContactSection(data) {
  const c = data.contact;
  const wa = c.whatsapp || '';
  return `
    <div class="section-title">Contact Info</div>
    <div class="section-desc">Update the contact details shown on the website and the WhatsApp number used for the contact form.</div>

    <div class="card">
      <div class="card-title"><i class="fas fa-envelope"></i> Contact Details</div>
      <div class="form-group">
        <label><i class="fas fa-map-marker-alt" style="color:var(--red)"></i> Address</label>
        <input type="text" id="ctAddress" value="${c.address}" placeholder="Kigali, Rwanda" />
      </div>
      <div class="form-group">
        <label><i class="fas fa-phone" style="color:var(--red)"></i> Phone</label>
        <input type="text" id="ctPhone" value="${c.phone}" placeholder="+250 788 539 102" />
      </div>
      <div class="form-group">
        <label><i class="fas fa-envelope" style="color:var(--red)"></i> Email</label>
        <input type="text" id="ctEmail" value="${c.email}" placeholder="espoireda@gmail.com" />
      </div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveContact"><i class="fas fa-save"></i> Save Changes</button>
      </div>
    </div>

    <div class="card">
      <div class="card-title"><i class="fas fa-paper-plane"></i> Contact Form — Send Destinations</div>
      <p style="font-size:0.85rem;color:var(--gray-600);margin-bottom:20px;line-height:1.6">
        Visitors can send their message via <strong style="color:#25d366"><i class="fab fa-whatsapp"></i> WhatsApp</strong>
        or <strong style="color:#e63946"><i class="fas fa-envelope"></i> Gmail</strong>.
        Configure the destination number and email address below.
      </p>
      <div class="form-row-2">
        <div class="form-group">
          <label><i class="fab fa-whatsapp" style="color:#25d366"></i> WhatsApp Number <span style="font-weight:400;color:var(--gray-600)">(with country code)</span></label>
          <input type="text" id="ctWhatsapp" value="${wa}" placeholder="+250 785 310 052" />
        </div>
        <div class="form-group">
          <label><i class="fas fa-envelope" style="color:var(--red)"></i> Gmail Recipient <span style="font-weight:400;color:var(--gray-600)">(receives the email)</span></label>
          <input type="text" id="ctGmail" value="${c.email}" placeholder="espoireda@gmail.com" />
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveWhatsapp"><i class="fas fa-save"></i> Save Form Settings</button>
      </div>
    </div>
  `;
}

function bindContact() {
  document.getElementById('btnSaveContact').addEventListener('click', () => {
    const address  = document.getElementById('ctAddress').value.trim();
    const phone    = document.getElementById('ctPhone').value.trim();
    const email    = document.getElementById('ctEmail').value.trim();
    if (!address || !phone || !email) { showToast('All contact fields are required.', true); return; }
    const d = getData();
    d.contact = { ...d.contact, address, phone, email };
    saveData(d);
  });

  document.getElementById('btnSaveWhatsapp').addEventListener('click', () => {
    const whatsapp = document.getElementById('ctWhatsapp').value.trim();
    const gmail    = document.getElementById('ctGmail').value.trim();
    if (!whatsapp && !gmail) { showToast('Please enter at least one destination.', true); return; }
    const d = getData();
    if (whatsapp) d.contact.whatsapp = whatsapp;
    if (gmail)    d.contact.email    = gmail;
    saveData(d);
  });
}

// ===================================================
//  PARTNERS
// ===================================================
function normalizePartner(p) {
  return typeof p === 'string' ? { name: p, logo: '' } : p;
}

function renderPartnersSection(data) {
  const partners = (data.partners || []).map(normalizePartner);

  const cards = partners.map((p, i) => `
    <div class="partner-card" data-index="${i}">
      <div class="partner-card-logo">
        ${p.logo
          ? `<img src="${p.logo}" alt="${p.name}" class="partner-logo-img" />`
          : `<div class="partner-logo-placeholder"><i class="fas fa-handshake"></i></div>`}
      </div>
      <div class="partner-card-body">
        <input type="text" class="partner-name-input" data-index="${i}" value="${p.name}" placeholder="Partner name" />
        <div class="upload-row" style="margin-top:8px">
          <input type="text" class="partner-logo-url" data-index="${i}" value="${p.logo}" placeholder="Logo URL or upload PNG..." />
          <label class="btn-upload" for="ptLogoFile${i}"><i class="fas fa-upload"></i> Upload</label>
          <input type="file" id="ptLogoFile${i}" class="hidden-file" accept="image/*" data-index="${i}" />
        </div>
      </div>
      <button class="btn btn-delete btn-delete-partner" data-index="${i}" style="align-self:flex-start">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');

  return `
    <div class="section-title">Partners</div>
    <div class="section-desc">Add a logo PNG for each partner — upload or paste a URL. Changes are saved when you click <strong>Save All</strong>.</div>

    <div class="card">
      <div class="card-title"><i class="fas fa-handshake"></i> Current Partners</div>
      <div class="partners-cards-list" id="partnersList">
        ${cards || '<p style="color:var(--gray-600)">No partners yet.</p>'}
      </div>
      <div class="form-actions" style="margin-top:16px">
        <button class="btn btn-save" id="btnSavePartners"><i class="fas fa-save"></i> Save All</button>
      </div>
    </div>

    <div class="card">
      <div class="card-title"><i class="fas fa-plus"></i> Add New Partner</div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Partner Name</label>
          <input type="text" id="ptName" placeholder="e.g. UNICEF Rwanda" />
        </div>
        <div class="form-group">
          <label>Logo (PNG/JPG)</label>
          <div class="upload-row">
            <input type="text" id="ptLogo" placeholder="URL or upload..." />
            <label class="btn-upload" for="ptLogoNew"><i class="fas fa-upload"></i> Upload</label>
            <input type="file" id="ptLogoNew" class="hidden-file" accept="image/*" />
          </div>
        </div>
      </div>
      <img id="ptLogoNewPreview" class="img-preview-lg" style="display:none;max-height:80px;object-fit:contain" />
      <div class="form-actions">
        <button class="btn btn-add" id="btnAddPartner"><i class="fas fa-plus"></i> Add Partner</button>
      </div>
    </div>
  `;
}

function bindPartners(data) {
  const partners = (data.partners || []).map(normalizePartner);

  // Bind file uploads for each existing partner
  partners.forEach((_, i) => {
    const fileInput = document.getElementById(`ptLogoFile${i}`);
    const urlInput  = document.querySelector(`.partner-logo-url[data-index="${i}"]`);
    const logoImg   = document.querySelector(`.partner-card[data-index="${i}"] .partner-logo-img, .partner-card[data-index="${i}"] .partner-logo-placeholder`);
    if (!fileInput || !urlInput) return;

    fileInput.addEventListener('change', async () => {
      const file = fileInput.files[0];
      if (!file) return;
      try {
        const base64 = await readFileAsBase64(file);
        urlInput.value = base64;
        // Update preview inside card
        const card = document.querySelector(`.partner-card[data-index="${i}"] .partner-card-logo`);
        if (card) card.innerHTML = `<img src="${base64}" alt="" class="partner-logo-img" />`;
      } catch { showToast('Failed to read image.', true); }
    });

    urlInput.addEventListener('input', () => {
      const card = document.querySelector(`.partner-card[data-index="${i}"] .partner-card-logo`);
      if (card && urlInput.value) card.innerHTML = `<img src="${urlInput.value}" alt="" class="partner-logo-img" />`;
    });
  });

  // New partner logo upload
  bindImageUpload('ptLogoNew', 'ptLogo', 'ptLogoNewPreview');

  // Delete partner
  document.querySelectorAll('.btn-delete-partner').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.getAttribute('data-index'));
      if (!confirm('Remove this partner?')) return;
      const d = getData();
      d.partners = d.partners.map(normalizePartner);
      d.partners.splice(i, 1);
      saveData(d);
      renderSection('partners');
    });
  });

  // Save all partners
  document.getElementById('btnSavePartners').addEventListener('click', () => {
    const d = getData();
    d.partners = Array.from(document.querySelectorAll('.partner-card')).map(card => {
      const i = card.getAttribute('data-index');
      return {
        name: card.querySelector(`.partner-name-input`).value.trim(),
        logo: card.querySelector(`.partner-logo-url`).value.trim()
      };
    }).filter(p => p.name);
    saveData(d);
    renderSection('partners');
  });

  // Add new partner
  document.getElementById('btnAddPartner').addEventListener('click', () => {
    const name = document.getElementById('ptName').value.trim();
    const logo = document.getElementById('ptLogo').value.trim();
    if (!name) { showToast('Partner name is required.', true); return; }
    const d = getData();
    d.partners = (d.partners || []).map(normalizePartner);
    d.partners.push({ name, logo });
    saveData(d);
    renderSection('partners');
  });
}

// ===================================================
//  SOCIAL MEDIA
// ===================================================
const SOCIAL_PLATFORMS = [
  { platform: 'Facebook',    icon: 'fab fa-facebook-f',   color: '#1877f2', bg: '#e7f0fd' },
  { platform: 'Instagram',   icon: 'fab fa-instagram',    color: '#e1306c', bg: '#fde8f0' },
  { platform: 'Twitter / X', icon: 'fab fa-x-twitter',    color: '#000000', bg: '#e9e9e9' },
  { platform: 'YouTube',     icon: 'fab fa-youtube',      color: '#ff0000', bg: '#ffe5e5' },
  { platform: 'TikTok',      icon: 'fab fa-tiktok',       color: '#010101', bg: '#e8e8e8' },
  { platform: 'LinkedIn',    icon: 'fab fa-linkedin-in',  color: '#0077b5', bg: '#e5f2fa' },
  { platform: 'WhatsApp',    icon: 'fab fa-whatsapp',     color: '#25d366', bg: '#e5f9ed' },
  { platform: 'Telegram',    icon: 'fab fa-telegram',     color: '#229ed9', bg: '#e4f4fc' },
  { platform: 'Snapchat',    icon: 'fab fa-snapchat',     color: '#fffc00', bg: '#fffde5' },
  { platform: 'Pinterest',   icon: 'fab fa-pinterest',    color: '#e60023', bg: '#fde5e7' },
];

function renderSocialSection(data) {
  const social = data.social || [];

  const cards = SOCIAL_PLATFORMS.map((p, i) => {
    const saved   = social.find(s => s.platform === p.platform) || {};
    const enabled = saved.enabled || false;
    const url     = saved.url || '';
    return `
      <div class="social-card ${enabled ? 'social-card-on' : ''}" data-platform="${p.platform}"
           style="--sc:#${enabled ? 'fff' : 'f8f9fa'};--bc:${p.color}">
        <div class="social-card-top" onclick="toggleSocialCard(this)">
          <div class="social-card-icon" style="background:${enabled ? p.color : p.bg};color:${enabled ? '#fff' : p.color}">
            <i class="${p.icon}"></i>
          </div>
          <div class="social-card-name">${p.platform}</div>
          <div class="social-card-badge ${enabled ? 'on' : 'off'}">${enabled ? 'ON' : 'OFF'}</div>
        </div>
        <div class="social-card-url" style="display:${enabled ? 'flex' : 'none'}">
          <i class="${p.icon}" style="color:${p.color};flex-shrink:0"></i>
          <input type="text" class="social-url-field" data-platform="${p.platform}"
            placeholder="Paste your ${p.platform} URL..." value="${url}" />
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="section-title">Social Media</div>
    <div class="section-desc">Click a platform card to enable it, then paste your profile URL. Only enabled platforms appear on the website.</div>

    <div class="card">
      <div class="card-title"><i class="fas fa-share-alt"></i> Choose Your Platforms</div>
      <div class="social-cards-grid" id="socialCardsGrid">${cards}</div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveSocial"><i class="fas fa-save"></i> Save Social Links</button>
      </div>
    </div>
  `;
}

function toggleSocialCard(topEl) {
  const card    = topEl.closest('.social-card');
  const urlRow  = card.querySelector('.social-card-url');
  const badge   = card.querySelector('.social-card-badge');
  const iconDiv = card.querySelector('.social-card-icon');
  const pName   = card.getAttribute('data-platform');
  const pMeta   = SOCIAL_PLATFORMS.find(p => p.platform === pName);
  const isOn    = card.classList.toggle('social-card-on');

  badge.textContent = isOn ? 'ON' : 'OFF';
  badge.className   = 'social-card-badge ' + (isOn ? 'on' : 'off');
  urlRow.style.display = isOn ? 'flex' : 'none';
  if (pMeta) {
    iconDiv.style.background = isOn ? pMeta.color : pMeta.bg;
    iconDiv.style.color      = isOn ? '#fff' : pMeta.color;
  }
}

function bindSocial() {
  // expose toggle globally so inline onclick works
  window.toggleSocialCard = toggleSocialCard;

  document.getElementById('btnSaveSocial').addEventListener('click', () => {
    const d = getData();
    d.social = SOCIAL_PLATFORMS.map(p => {
      const card    = document.querySelector(`.social-card[data-platform="${p.platform}"]`);
      const enabled = card ? card.classList.contains('social-card-on') : false;
      const urlEl   = card ? card.querySelector('.social-url-field') : null;
      const url     = urlEl ? urlEl.value.trim() : '';
      return { platform: p.platform, icon: p.icon, url, enabled };
    });
    saveData(d);
    showToast('Social links saved!');
  });
}

// ===================================================
//  CHATBOT SETTINGS
// ===================================================
function renderChatbotSection(data) {
  const cb  = data.chatbot || {};
  const qas = (cb.customQA || []).map((qa, i) => `
    <div class="chatbot-qa-row" data-index="${i}">
      <div class="form-row-2" style="flex:1;margin:0">
        <input type="text" class="qa-question" data-index="${i}" value="${qa.q || ''}" placeholder="e.g. What is your address?" />
        <input type="text" class="qa-answer"   data-index="${i}" value="${qa.a || ''}" placeholder="Bot reply..." />
      </div>
      <button class="btn btn-delete btn-delete-qa" data-index="${i}" style="padding:6px 10px;font-size:0.78rem;align-self:center">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');

  return `
    <div class="section-title">Chatbot Settings</div>
    <div class="section-desc">Customise your AI assistant's name, greeting, and teach it custom answers for specific questions.</div>

    <div class="card">
      <div class="card-title"><i class="fas fa-robot"></i> Bot Identity</div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Bot Name</label>
          <input type="text" id="cbName" value="${cb.name || 'EDA Assistant'}" placeholder="EDA Assistant" />
        </div>
      </div>
      <div class="form-group">
        <label>Greeting Message <span style="font-weight:400;color:var(--gray-600)">(first message shown to visitor)</span></label>
        <textarea id="cbGreeting" rows="3" placeholder="Hello! How can I help you?">${cb.greeting || ''}</textarea>
      </div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveChatbot"><i class="fas fa-save"></i> Save Settings</button>
      </div>
    </div>

    <div class="card">
      <div class="card-title"><i class="fas fa-comments"></i> Custom Q&amp;A
        <span style="font-size:0.78rem;font-weight:400;color:var(--gray-600);margin-left:8px">Bot uses these for specific questions</span>
      </div>
      <div style="font-size:0.83rem;color:var(--gray-600);margin-bottom:14px;line-height:1.6">
        Add specific questions &amp; answers. When a visitor's message contains the keyword, the bot replies with your custom answer.
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 40px;gap:8px;margin-bottom:8px;padding:0 2px">
        <span style="font-size:0.78rem;font-weight:700;color:var(--gray-600);text-transform:uppercase;letter-spacing:.5px">Keyword / Question</span>
        <span style="font-size:0.78rem;font-weight:700;color:var(--gray-600);text-transform:uppercase;letter-spacing:.5px">Bot Answer</span>
        <span></span>
      </div>
      <div id="chatbotQAList" style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${qas || '<p style="color:var(--gray-600);font-size:0.88rem">No custom Q&As yet. Add one below.</p>'}
      </div>
      <button class="btn btn-add" id="btnAddQA"><i class="fas fa-plus"></i> Add Q&amp;A</button>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveQA"><i class="fas fa-save"></i> Save Q&amp;A</button>
      </div>
    </div>

    <div class="card" style="background:linear-gradient(135deg,#1a1a2e,#16213e);color:#fff">
      <div class="card-title" style="color:#fff200;border-color:rgba(255,255,255,0.1)"><i class="fas fa-lightbulb"></i> What the Bot Knows Automatically</div>
      <p style="font-size:0.85rem;color:rgba(255,255,255,0.75);line-height:1.7">
        The bot automatically reads your site data and can answer questions about:<br><br>
        ✅ All your <strong>Programs</strong> (names, descriptions, links)<br>
        ✅ <strong>Seasonal programs</strong> (Iftar, Qurban, etc.)<br>
        ✅ <strong>Contact info</strong> (phone, email, WhatsApp, address)<br>
        ✅ <strong>How to donate</strong> (bank details, MoMo, WhatsApp)<br>
        ✅ <strong>Impact stats</strong> (people helped, scholarships, etc.)<br>
        ✅ <strong>Partners</strong> &amp; <strong>About EDA</strong><br>
        ✅ <strong>Volunteer</strong> info &amp; legal registration<br><br>
        Any data you update in the admin panel is instantly reflected in chatbot answers.
      </p>
    </div>
  `;
}

function bindChatbot() {
  // Save identity
  document.getElementById('btnSaveChatbot').addEventListener('click', () => {
    const d = getData();
    if (!d.chatbot) d.chatbot = {};
    d.chatbot.name     = document.getElementById('cbName').value.trim()     || 'EDA Assistant';
    d.chatbot.greeting = document.getElementById('cbGreeting').value.trim() || '';
    saveData(d);
  });

  // Add new Q&A row
  document.getElementById('btnAddQA').addEventListener('click', () => {
    const list = document.getElementById('chatbotQAList');
    const i    = list.querySelectorAll('.chatbot-qa-row').length;
    // Clear "no Q&As" message if present
    const empty = list.querySelector('p');
    if (empty) empty.remove();
    const row = document.createElement('div');
    row.className = 'chatbot-qa-row';
    row.setAttribute('data-index', i);
    row.innerHTML = `
      <div class="form-row-2" style="flex:1;margin:0">
        <input type="text" class="qa-question" data-index="${i}" placeholder="e.g. What is your address?" />
        <input type="text" class="qa-answer"   data-index="${i}" placeholder="Bot reply..." />
      </div>
      <button class="btn btn-delete btn-delete-qa" data-index="${i}" style="padding:6px 10px;font-size:0.78rem;align-self:center">
        <i class="fas fa-trash"></i>
      </button>`;
    row.style.display = 'grid';
    row.style.gridTemplateColumns = '1fr 40px';
    row.style.gap = '8px';
    list.appendChild(row);
    bindDeleteQA();
  });

  // Save Q&A
  document.getElementById('btnSaveQA').addEventListener('click', () => {
    const d   = getData();
    if (!d.chatbot) d.chatbot = {};
    d.chatbot.customQA = Array.from(document.querySelectorAll('.chatbot-qa-row')).map(row => ({
      q: (row.querySelector('.qa-question').value || '').trim(),
      a: (row.querySelector('.qa-answer').value   || '').trim()
    })).filter(qa => qa.q && qa.a);
    saveData(d);
    renderSection('chatbot');
  });

  bindDeleteQA();
}

function bindDeleteQA() {
  document.querySelectorAll('.btn-delete-qa').forEach(btn => {
    btn.onclick = () => {
      btn.closest('.chatbot-qa-row').remove();
    };
  });
}

// ===================================================
//  DONATE PAGE
// ===================================================
function renderDonateSection(data) {
  const d = data.donate;

  // ---- Hero ----
  const heroHTML = `
    <div class="card">
      <div class="card-title"><i class="fas fa-image"></i> Hero Section</div>
      <div class="form-group">
        <label>Background Image</label>
        <div class="upload-row">
          <input type="text" id="dhImg" placeholder="https://... or upload" value="${d.hero.img}" />
          <label class="btn-upload" for="dhImgFile"><i class="fas fa-upload"></i> Upload</label>
          <input type="file" id="dhImgFile" class="hidden-file" accept="image/*" />
        </div>
        <img id="dhImgPreview" class="img-preview-lg" src="${d.hero.img}" onerror="this.style.display='none'" />
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Section Label</label>
          <input type="text" id="dhLabel" value="${d.hero.label}" placeholder="Make a Difference" />
        </div>
        <div class="form-group">
          <label>Main Title (h1)</label>
          <input type="text" id="dhTitle" value="${d.hero.title}" placeholder="Donate Here" />
        </div>
      </div>
      <div class="form-group">
        <label>Subtitle</label>
        <textarea id="dhSubtitle" rows="2">${d.hero.subtitle}</textarea>
      </div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveDonateHero"><i class="fas fa-save"></i> Save Hero</button>
      </div>
    </div>
  `;

  // ---- Tiers ----
  const tiersHTML = d.tiers.map((t, i) => `
    <div class="seasonal-edit-card">
      <div class="seasonal-edit-header">
        <i class="fas fa-dollar-sign"></i> Tier ${i + 1}${t.featured ? ' <span style="background:var(--red);padding:2px 8px;border-radius:4px;font-size:0.75rem;margin-left:6px">Featured</span>' : ''}
      </div>
      <div class="seasonal-edit-body">
        <div class="form-row-2">
          <div class="form-group">
            <label>Amount ($)</label>
            <input type="number" id="dtAmount${i}" value="${t.amount}" min="1" />
          </div>
          <div class="form-group">
            <label>Badge Text</label>
            <input type="text" id="dtBadge${i}" value="${t.badge}" placeholder="Most Popular" />
          </div>
        </div>
        <div class="form-group">
          <label>Title</label>
          <input type="text" id="dtTitle${i}" value="${t.title}" placeholder="Tier title" />
        </div>
        <div class="form-group">
          <label>Items (one per line)</label>
          <textarea id="dtItems${i}" rows="4">${t.items.join('\n')}</textarea>
        </div>
      </div>
    </div>
  `).join('');

  // ---- Bank details ----
  const bankHTML = `
    <div class="card">
      <div class="card-title"><i class="fas fa-university"></i> Bank Transfer Details</div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Bank Name</label>
          <input type="text" id="dbBankName" value="${d.bank.name}" />
        </div>
        <div class="form-group">
          <label>Account Name</label>
          <input type="text" id="dbAcctName" value="${d.bank.accountName}" />
        </div>
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Account No. (USD)</label>
          <input type="text" id="dbAcctNo" value="${d.bank.accountNo}" />
        </div>
        <div class="form-group">
          <label>IBAN</label>
          <input type="text" id="dbIban" value="${d.bank.iban}" />
        </div>
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label>SWIFT / BIC</label>
          <input type="text" id="dbSwift" value="${d.bank.swift}" />
        </div>
        <div class="form-group">
          <label>Currency</label>
          <input type="text" id="dbCurrency" value="${d.bank.currency}" />
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveDonateBank"><i class="fas fa-save"></i> Save Bank Details</button>
      </div>
    </div>
  `;

  // ---- Contact / MTN MoMo ----
  const contactHTML = `
    <div class="card">
      <div class="card-title"><i class="fas fa-phone"></i> Contact &amp; MTN MoMo</div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Phone / MTN MoMo Contact</label>
          <input type="text" id="dcPhone" value="${d.contact.phone}" placeholder="+250 788 539 102" />
        </div>
        <div class="form-group">
          <label>WhatsApp Number</label>
          <input type="text" id="dcWhatsapp" value="${d.contact.whatsapp}" placeholder="+250 785 310 052" />
        </div>
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Email</label>
          <input type="text" id="dcEmail" value="${d.contact.email}" placeholder="espoireda@gmail.com" />
        </div>
        <div class="form-group">
          <label>Address</label>
          <input type="text" id="dcAddress" value="${d.contact.address}" placeholder="Kigali, Rwanda" />
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveDonateContact"><i class="fas fa-save"></i> Save Contact Details</button>
      </div>
    </div>
  `;

  // ---- Impact cards ----
  const impactHTML = d.impact.map((item, i) => `
    <div class="seasonal-edit-card">
      <div class="seasonal-edit-header">
        <i class="${item.icon}"></i> Impact Card ${i + 1} — ${item.title}
      </div>
      <div class="seasonal-edit-body">
        <div class="form-group">
          <label>Image</label>
          <div class="upload-row">
            <input type="text" id="diImg${i}" value="${item.img}" placeholder="https://... or upload" />
            <label class="btn-upload" for="diImgFile${i}"><i class="fas fa-upload"></i> Upload</label>
            <input type="file" id="diImgFile${i}" class="hidden-file" accept="image/*" />
          </div>
          <img id="diImgPreview${i}" class="img-preview-lg" src="${item.img}" onerror="this.style.display='none'" />
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>Icon (FontAwesome)</label>
            <input type="text" id="diIcon${i}" value="${item.icon}" placeholder="fas fa-graduation-cap" />
          </div>
          <div class="form-group">
            <label>Title</label>
            <input type="text" id="diTitle${i}" value="${item.title}" placeholder="Education" />
          </div>
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea id="diDesc${i}" rows="2">${item.desc}</textarea>
        </div>
      </div>
    </div>
  `).join('');

  // ---- CTA ----
  const ctaHTML = `
    <div class="card">
      <div class="card-title"><i class="fas fa-bullhorn"></i> Call to Action Section</div>
      <div class="form-group">
        <label>Title</label>
        <input type="text" id="dctaTitle" value="${d.cta.title}" placeholder="Ready to Make a Difference?" />
      </div>
      <div class="form-group">
        <label>Subtitle</label>
        <textarea id="dctaSubtitle" rows="2">${d.cta.subtitle}</textarea>
      </div>
      <div class="form-actions">
        <button class="btn btn-save" id="btnSaveDonateCta"><i class="fas fa-save"></i> Save CTA</button>
      </div>
    </div>
  `;

  return `
    <div class="section-title">Donate Page</div>
    <div class="section-desc">Manage all content on the Donate page — hero, tiers, payment methods, impact cards, and call to action.</div>

    ${heroHTML}

    <div class="card">
      <div class="card-title"><i class="fas fa-layer-group"></i> Donation Tiers</div>
      <div class="seasonal-editor" id="tiersEditor">${tiersHTML}</div>
      <div class="form-actions" style="margin-top:0">
        <button class="btn btn-save" id="btnSaveDonateTiers"><i class="fas fa-save"></i> Save All Tiers</button>
      </div>
    </div>

    ${bankHTML}
    ${contactHTML}

    <div class="card">
      <div class="card-title"><i class="fas fa-heart"></i> Impact Cards</div>
      <div class="seasonal-editor" id="impactEditor">${impactHTML}</div>
      <div class="form-actions" style="margin-top:0">
        <button class="btn btn-save" id="btnSaveDonateImpact"><i class="fas fa-save"></i> Save All Impact Cards</button>
      </div>
    </div>

    ${ctaHTML}
  `;
}

function bindDonate() {
  const data = getData();

  // Image uploads
  bindImageUpload('dhImgFile', 'dhImg', 'dhImgPreview');
  data.donate.impact.forEach((_, i) => {
    bindImageUpload(`diImgFile${i}`, `diImg${i}`, `diImgPreview${i}`);
  });

  // Save Hero
  document.getElementById('btnSaveDonateHero').addEventListener('click', () => {
    const d = getData();
    d.donate.hero.img      = document.getElementById('dhImg').value.trim() || d.donate.hero.img;
    d.donate.hero.label    = document.getElementById('dhLabel').value.trim() || d.donate.hero.label;
    d.donate.hero.title    = document.getElementById('dhTitle').value.trim() || d.donate.hero.title;
    d.donate.hero.subtitle = document.getElementById('dhSubtitle').value.trim() || d.donate.hero.subtitle;
    saveData(d);
  });

  // Save Tiers
  document.getElementById('btnSaveDonateTiers').addEventListener('click', () => {
    const d = getData();
    d.donate.tiers.forEach((t, i) => {
      d.donate.tiers[i].amount = parseFloat(document.getElementById(`dtAmount${i}`).value) || t.amount;
      d.donate.tiers[i].badge  = document.getElementById(`dtBadge${i}`).value.trim() || t.badge;
      d.donate.tiers[i].title  = document.getElementById(`dtTitle${i}`).value.trim() || t.title;
      const raw = document.getElementById(`dtItems${i}`).value.trim();
      d.donate.tiers[i].items  = raw ? raw.split('\n').map(s => s.trim()).filter(Boolean) : t.items;
    });
    saveData(d);
  });

  // Save Bank
  document.getElementById('btnSaveDonateBank').addEventListener('click', () => {
    const d = getData();
    d.donate.bank.name        = document.getElementById('dbBankName').value.trim() || d.donate.bank.name;
    d.donate.bank.accountName = document.getElementById('dbAcctName').value.trim() || d.donate.bank.accountName;
    d.donate.bank.accountNo   = document.getElementById('dbAcctNo').value.trim() || d.donate.bank.accountNo;
    d.donate.bank.iban        = document.getElementById('dbIban').value.trim() || d.donate.bank.iban;
    d.donate.bank.swift       = document.getElementById('dbSwift').value.trim() || d.donate.bank.swift;
    d.donate.bank.currency    = document.getElementById('dbCurrency').value.trim() || d.donate.bank.currency;
    saveData(d);
  });

  // Save Contact
  document.getElementById('btnSaveDonateContact').addEventListener('click', () => {
    const d = getData();
    d.donate.contact.phone    = document.getElementById('dcPhone').value.trim() || d.donate.contact.phone;
    d.donate.contact.whatsapp = document.getElementById('dcWhatsapp').value.trim() || d.donate.contact.whatsapp;
    d.donate.contact.email    = document.getElementById('dcEmail').value.trim() || d.donate.contact.email;
    d.donate.contact.address  = document.getElementById('dcAddress').value.trim() || d.donate.contact.address;
    saveData(d);
  });

  // Save Impact
  document.getElementById('btnSaveDonateImpact').addEventListener('click', () => {
    const d = getData();
    d.donate.impact.forEach((item, i) => {
      d.donate.impact[i].img   = document.getElementById(`diImg${i}`).value.trim() || item.img;
      d.donate.impact[i].icon  = document.getElementById(`diIcon${i}`).value.trim() || item.icon;
      d.donate.impact[i].title = document.getElementById(`diTitle${i}`).value.trim() || item.title;
      d.donate.impact[i].desc  = document.getElementById(`diDesc${i}`).value.trim() || item.desc;
    });
    saveData(d);
  });

  // Save CTA
  document.getElementById('btnSaveDonateCta').addEventListener('click', () => {
    const d = getData();
    d.donate.cta.title    = document.getElementById('dctaTitle').value.trim() || d.donate.cta.title;
    d.donate.cta.subtitle = document.getElementById('dctaSubtitle').value.trim() || d.donate.cta.subtitle;
    saveData(d);
  });
}

// ===== LOGO — apply saved logo to admin panel's own images =====
function applyLogoToAdminPanel(src) {
  document.querySelectorAll('.logo-img').forEach(img => { img.src = src; });
}

(function initAdminLogo() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const logo  = saved.logo || 'images/logo.png';
    applyLogoToAdminPanel(logo);
  } catch {}
})();

// ===== INIT =====
checkLogin();
