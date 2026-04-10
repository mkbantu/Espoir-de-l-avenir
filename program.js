// ===== PROGRAM DETAIL PAGE =====
const STORAGE_KEY = 'eda_data';

const DEFAULT_PROGRAMS = [
  { icon:'fas fa-graduation-cap',   title:'Education',                img:'images/Picture28-1024x502.jpg',         desc:'Scholarships and support for secondary and university students from vulnerable families.',      longDesc:'EDA\'s Education program bridges the gap between potential and opportunity for Rwanda\'s most vulnerable students. We fund school fees, provide scholastic materials, uniforms, and mentorship — ensuring no child misses out on education due to poverty.',           activities:['Secondary school scholarships','University bursaries','School supply kits','Mentorship & tutoring','Back-to-school campaigns'] },
  { icon:'fas fa-child',            title:'Orphans Program',          img:'images/Picture26.jpg',                  desc:'Providing shelter, education, healthcare, and emotional support for orphaned children.',        longDesc:'EDA\'s Orphans Program ensures these children do not face the world alone. We provide a nurturing environment, covering their basic needs — food, clothing, medical care — while investing in their education and emotional well-being.',                           activities:['Food & nutritional support','Educational sponsorship','Healthcare access','Psychosocial counselling','Safe housing support'] },
  { icon:'fas fa-heartbeat',        title:'Healthcare',               img:'images/895A0460-1024x487.jpg',          desc:'Ensuring access to quality medical care and health services for vulnerable populations.',       longDesc:'Good health is a right, not a privilege. EDA partners with local clinics and health workers to bring medical consultations, screenings, and treatment to families who cannot afford care.',                                                                        activities:['Free medical consultations','Health screening camps','Medication support','Maternal & child health','Health education workshops'] },
  { icon:'fas fa-hand-holding-usd', title:'Economic Empowerment',     img:'images/MIBQ5453_yb1jF2W-1.jpg',        desc:'Training programs and microfinance initiatives to build sustainable livelihoods.',             longDesc:'Breaking the cycle of poverty requires more than charity — it requires skills and opportunity. EDA trains individuals in income-generating trades and connects them to microfinance options.',                                                                     activities:['Vocational skills training','Microfinance access','Business startup support','Financial literacy workshops','Job placement assistance'] },
  { icon:'fas fa-female',           title:'Youth & Women Empowerment',img:'images/Youth-Impowering-1024x614.jpg',  desc:'Vocational skills development and leadership training for youth and women.',                   longDesc:'Women and youth are the backbone of Rwanda\'s future. EDA invests in them through targeted leadership programs, vocational training, and mentorship.',                                                                                                            activities:['Leadership training','Tailoring & craft workshops','Youth entrepreneurship camps','Women\'s savings groups','Mentorship circles'] },
  { icon:'fas fa-tint',             title:'Water & Sanitation',       img:'images/umuganda-1-1024x768.jpg',        desc:'Clean water access and sanitation infrastructure for underserved communities.',                longDesc:'Access to clean water transforms entire communities. EDA works with local leaders and volunteers to build water points, improve sanitation facilities, and educate families on hygiene practices.',                                                              activities:['Water point construction','Latrine installation','Hygiene education campaigns','Community clean-up days','Water quality testing'] },
  { icon:'fas fa-mosque',           title:'Dawat Project',            img:'images/seminer_n-1024x768.jpg',         desc:'Promoting Islamic values, cultural respect, and spiritual development within communities.',     longDesc:'The Dawat Project promotes Islamic values of compassion, unity, and service through seminars, Quran education, and community gatherings.',                                                                                                                       activities:['Quranic education classes','Islamic seminars & lectures','Community iftars','Youth spiritual retreats','Interfaith dialogue events'] },
  { icon:'fas fa-utensils',         title:'Seasonal Programs',        img:'images/Youth-Impowering-1-1024x614.jpg',desc:'Iftar distribution, Udhiyat/Qurban, and other seasonal support initiatives.',                 longDesc:'EDA marks every sacred season with acts of generosity — Ramadan Iftar meals, Eid al-Adha Qurban distribution, and holiday gift programmes.',                                                                                                                    activities:['Ramadan Iftar distribution','Eid al-Adha Qurban','Food basket campaigns','Zakat collection & distribution','Holiday gift programmes'] }
];

function getData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      programs: saved.programs && saved.programs.length ? saved.programs : DEFAULT_PROGRAMS,
      contact:  saved.contact  || { address:'Kigali, Rwanda', phone:'+250 788 539 102', email:'espoireda@gmail.com' },
      social:   saved.social   || [],
      logo:     saved.logo     || 'images/logo.png'
    };
  } catch { return { programs: DEFAULT_PROGRAMS, contact: {}, social: [], logo: 'images/logo.png' }; }
}

// ===== RENDER PAGE =====
(function init() {
  const params = new URLSearchParams(window.location.search);
  const id     = parseInt(params.get('id') || '0');
  const data   = getData();
  const prog   = data.programs[id];

  if (!prog) {
    document.getElementById('progHeroTitle').textContent = 'Program Not Found';
    return;
  }

  // Update page title
  document.title = prog.title + ' – Espoir De L\'Avenir';

  // Hero
  const heroImg = document.getElementById('progHeroImg');
  if (prog.img) { heroImg.src = prog.img; heroImg.alt = prog.title; }
  else { document.getElementById('progHero').style.background = 'linear-gradient(135deg,#1a1a2e,#16213e)'; }

  document.getElementById('progHeroIcon').innerHTML  = `<i class="${prog.icon}"></i>`;
  document.getElementById('progHeroTitle').textContent = prog.title;
  document.getElementById('progHeroDesc').textContent  = prog.desc;

  // Long description
  const longDescEl = document.getElementById('progLongDesc');
  longDescEl.textContent = prog.longDesc || prog.desc;

  // Activities
  const actEl = document.getElementById('progActivities');
  const acts  = prog.activities && prog.activities.length ? prog.activities : [];
  if (acts.length) {
    actEl.innerHTML = acts.map(a => `<li>${a}</li>`).join('');
  } else {
    actEl.closest('.prog-section').style.display = 'none';
  }

  // Donate CTA
  document.getElementById('ctaProgramName').textContent = prog.title;
  document.getElementById('progDonateBtn').href = `donate.html?for=${encodeURIComponent(prog.title)}#give`;

  // Other programs grid
  const othersEl = document.getElementById('progOthers');
  othersEl.innerHTML = data.programs
    .map((p, i) => i === id ? '' : `
      <a href="program.html?id=${i}" class="prog-other-card">
        <div class="prog-other-icon"><i class="${p.icon}"></i></div>
        <span>${p.title}</span>
      </a>`)
    .join('');

  // Programs dropdown nav
  const dropdown = document.getElementById('programsDropdown');
  dropdown.innerHTML = `<li><a href="index.html#programs">All Programs</a></li>` +
    data.programs.map((p, i) => `<li><a href="program.html?id=${i}">${p.title}</a></li>`).join('');

  // Contact info
  const c = data.contact;
  ['pgAddress','ftAddress'].forEach(id => { const el=document.getElementById(id); if(el&&c.address) el.textContent=c.address; });
  ['pgPhone','ftPhone'].forEach(id => { const el=document.getElementById(id); if(el&&c.phone) el.textContent=c.phone; });
  ['pgEmail','ftEmail'].forEach(id => { const el=document.getElementById(id); if(el&&c.email) el.textContent=c.email; });

  // Logo
  const logoSrc = data.logo || 'images/logo.png';
  document.querySelectorAll('.logo-img').forEach(img => { img.src = logoSrc; });

  // Social links
  const socialHtml = (data.social || [])
    .filter(s => s.enabled)
    .map(s => `<a href="${s.url||'#'}" target="_blank" rel="noopener" title="${s.platform}"><i class="${s.icon}"></i></a>`)
    .join('');
  ['topbarSocial','footerSocial'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = socialHtml;
  });
})();

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.dropdown > a').forEach(link => {
  link.addEventListener('click', e => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});
document.addEventListener('click', e => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 400));
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
