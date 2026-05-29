/**
 * EXCLUSIVA AUTOMECÂNICA - Premium Script
 * World-class performance and interactions
 */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initScrollEffects();
  initRevealAnimations();
  initServiceCards();
  initStats();
  initCarousel();
  initParticles();
  initSmoothScroll();
  initWhatsApp();
});

// --- LOADER SYSTEM ---
function initLoader() {
  const loader = document.getElementById('loader');
  const progress = document.getElementById('loaderProgress');
  const hasVisitedSite = localStorage.getItem('hasVisitedSite');

  if (hasVisitedSite) {
    loader?.remove();
    return;
  }

  let width = 0;
  const interval = setInterval(() => {
    if (width >= 100) {
      clearInterval(interval);

      // Efeito de som de motor ligando (Premium)
      const engineSound = new Audio('engine-start.mp3');
      engineSound.volume = 0.5;
      engineSound.play().catch(() => console.log('Som de abertura aguardando interação do usuário para tocar.'));
      
      // Inicia o fade-out suave apenas da imagem primeiro
      const loaderImg = loader.querySelector('.loader-logo-img');
      if (loaderImg) {
        loaderImg.style.opacity = '0';
        loaderImg.style.transform = 'scale(1.05)';
      }

      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        localStorage.setItem('hasVisitedSite', 'true');
        setTimeout(() => loader.remove(), 500);
      }, 600); // Aguarda o fade da imagem antes de esconder o fundo do loader
    } else {
      width += Math.random() * 15;
      if (progress) progress.style.width = Math.min(width, 100) + '%';
    }
  }, 40);
}

// --- SCROLL EFFECTS ---
function initScrollEffects() {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// --- SMOOTH SCROLL ---
function initSmoothScroll() {
  document.querySelectorAll('.nav-link, .btn.ghost, .brand').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#') && href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const headerHeight = document.querySelector('.site-header').offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }
    });
  });
}

// --- REVEAL ANIMATIONS ---
function initRevealAnimations() {
  const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}

// --- 3D SERVICE CARDS ---
function initServiceCards() {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 15;
      const rotateY = (centerX - x) / 15;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

// --- STATS COUNTER ---
function initStats() {
  const counters = document.querySelectorAll('.stat');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        const numEl = entry.target.querySelector('.num');
        let count = 0;
        const speed = 2000 / target;

        const update = () => {
          count += Math.ceil(target / 100);
          if (count >= target) {
            numEl.innerText = target.toLocaleString();
          } else {
            numEl.innerText = count.toLocaleString();
            setTimeout(update, speed);
          }
        };
        update();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// --- CAROUSEL SYSTEM ---
function initCarousel() {
  const track = document.getElementById('carTrack');
  const slides = Array.from(document.querySelectorAll('.car-slide'));
  const nextBtn = document.querySelector('.car-next');
  const prevBtn = document.querySelector('.car-prev');
  const dotsNav = document.getElementById('carDots');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;

  // Gerar dots dinamicamente
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => moveToSlide(i));
    dotsNav.appendChild(dot);
  });

  const dots = Array.from(dotsNav.querySelectorAll('.dot'));

  const moveToSlide = (index) => {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  };

  nextBtn?.addEventListener('click', () => moveToSlide(currentIndex + 1));
  prevBtn?.addEventListener('click', () => moveToSlide(currentIndex - 1));

  // Autoplay (5 segundos)
  let autoPlay = setInterval(() => moveToSlide(currentIndex + 1), 5000);
  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoPlay));
}

// --- PERFORMANCE PARTICLES ---
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.5 + 0.5,
      speedY: Math.random() * 0.5 + 0.1,
      opacity: Math.random() * 0.5
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y -= p.speedY;
      if (p.y < 0) p.y = canvas.height;
      ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

function initWhatsApp() {
  const floatBtn = document.getElementById('whatsappFloat');
  const ctaBtn = document.getElementById('cta');
  const modal = document.getElementById('waModal');
  const closeBtn = document.querySelector('.modal-close');
  const form = document.getElementById('waForm');

  const openModal = () => modal?.classList.add('active');
  const closeModal = () => modal?.classList.remove('active');

  floatBtn?.addEventListener('click', openModal);
  ctaBtn?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    
    // Mensagem Profissional e Personalizada
    const text = `🏎️ *EXCLUSIVA AUTOMECÂNICA* 🛠️

*Solicitação de Agendamento Premium*

👤 *Cliente:* ${f.get('w_name')}
🚗 *Veículo:* ${f.get('w_vehicle')}
🔧 *Serviço:* ${f.get('w_service')}
💬 *Nota:* ${f.get('w_message') || 'Sem observações adicionais.'}

_Gostaria de verificar a disponibilidade para atendimento._`;

    window.open(`https://wa.me/5535998149998?text=${encodeURIComponent(text)}`, '_blank');
    closeModal();
  });
}
