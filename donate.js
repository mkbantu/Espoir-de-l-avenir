// ===== LOGO + SOCIAL LINKS (from localStorage) =====
(function renderDonateInit() {
  try {
    const data   = JSON.parse(localStorage.getItem('eda_data') || '{}');

    // Logo
    const logoSrc = data.logo || 'images/logo.png';
    document.querySelectorAll('.logo-img').forEach(img => { img.src = logoSrc; });

    // Social
    const social = data.social || [];
    const html = social
      .filter(s => s.enabled)
      .map(s => `<a href="${s.url || '#'}" target="_blank" rel="noopener" title="${s.platform}"><i class="${s.icon}"></i></a>`)
      .join('');
    ['topbarSocial', 'footerSocial'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    });
  } catch {}
})();

// ===== HAMBURGER / MOBILE NAV =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.dropdown > a').forEach(link => {
  link.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});

document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== TOAST =====
function showToast(msg, duration = 2800) {
  const toast = document.getElementById('donateToast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ===== SELECT TIER =====
function selectTier(amount) {
  // Highlight selected tier
  document.querySelectorAll('.tier-card').forEach(c => c.style.borderColor = '');
  const card = document.querySelector(`.tier-card[data-amount="${amount}"]`);
  if (card) card.style.borderColor = 'var(--red)';

  showToast(`$${amount} selected — scroll down to choose your payment method 👇`);

  // Smooth scroll to payment methods
  setTimeout(() => {
    document.getElementById('methods').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 500);
}

// ===== SELECT CUSTOM AMOUNT =====
function selectCustom() {
  const input = document.getElementById('customGiveInput');
  const val   = parseFloat(input.value);
  if (!val || val <= 0) {
    showToast('⚠️ Please enter a valid amount first.');
    input.focus();
    return;
  }
  showToast(`$${val.toFixed(2)} selected — choose a payment method below 👇`);
  setTimeout(() => {
    document.getElementById('methods').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 500);
}

// ===== COPY TO CLIPBOARD =====
function copyText(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    btn.classList.add('copied');
    btn.innerHTML = '<i class="fas fa-check"></i>';
    showToast(`✅ Copied: ${text}`);
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = '<i class="fas fa-copy"></i>';
    }, 2000);
  }).catch(() => {
    // Fallback for older browsers
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    btn.classList.add('copied');
    btn.innerHTML = '<i class="fas fa-check"></i>';
    showToast(`✅ Copied: ${text}`);
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = '<i class="fas fa-copy"></i>';
    }, 2000);
  });
}

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.tier-card, .method-card, .impact-item, .trust-item');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = entry.target.classList.contains('tier-featured')
        ? 'scale(1.03) translateY(0)'
        : 'translateY(0)';
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = el.classList.contains('tier-featured')
    ? 'scale(1.03) translateY(30px)'
    : 'translateY(30px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  revealObs.observe(el);
});
