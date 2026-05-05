document.addEventListener('DOMContentLoaded', () => {
  
  /* ---------- INTERACTIVE DASHBOARD LOGIC ---------- */
  const cards = document.querySelectorAll('.inst-card');
  const grid = document.querySelector('.cards-grid');
  const institutionsSection = document.getElementById('istituzioni');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      // Se la card è già attiva, avviamo la chiusura fluida
      if (card.classList.contains('active')) {
        closeCard(card);
        return;
      }

      // Se c'è un'altra card aperta, la chiudiamo prima
      const activeCard = document.querySelector('.inst-card.active');
      if (activeCard) {
        closeCard(activeCard);
        // Aspettiamo un po' prima di aprire la nuova per non accavallare i movimenti
        setTimeout(() => openCard(card), 600);
      } else {
        openCard(card);
      }
    });
  });

  function openCard(card) {
    grid.classList.add('shuffling');
    
    setTimeout(() => {
      card.classList.add('active');
      
      setTimeout(() => {
        grid.classList.remove('shuffling');
      }, 100);

      const sectionTop = institutionsSection.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top: sectionTop, behavior: 'smooth' });
    }, 200);
  }

  function closeCard(card) {
    card.classList.add('closing');
    grid.classList.add('shuffling');
    
    // Aspettiamo che l'animazione maskReverse finisca (1s nel CSS)
    setTimeout(() => {
      card.classList.remove('active');
      card.classList.remove('closing');
      grid.classList.remove('shuffling');
    }, 800);
  }

  /* ---------- COUNTER ANIMATION LOGIC ---------- */
  const animateNumbers = (element) => {
    const target = parseInt(element.getAttribute('data-count'));
    let current = 0;
    const duration = 2500; // Un po' più lento
    const stepTime = Math.abs(Math.floor(duration / target));
    
    const timer = setInterval(() => {
      current += 1;
      element.innerText = current;
      if (current >= target) {
        element.innerText = target;
        clearInterval(timer);
      }
    }, stepTime);
  };

  /* ---------- INTERSECTION OBSERVER ---------- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const statNumbers = entry.target.querySelectorAll('.stat-card__number');
        statNumbers.forEach(num => {
          if (num.innerText === '0') animateNumbers(num);
        });
      } else {
        entry.target.classList.remove('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ---------- PARTICLES GENERATION ---------- */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('span');
      const size = Math.random() * 3 + 1;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.bottom = '-10%';
      p.style.animationDuration = Math.random() * 8 + 7 + 's';
      p.style.animationDelay = Math.random() * 5 + 's';
      particlesContainer.appendChild(p);
    }
  }

  /* ---------- SCROLL PROGRESS ---------- */
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    if (progressBar) progressBar.style.width = scrolled + '%';
  });

  /* ---------- MAGNETIC CURSOR ---------- */
  const cursor = document.createElement('div');
  cursor.id = 'custom-cursor';
  const follower = document.createElement('div');
  follower.id = 'cursor-follower';
  document.body.appendChild(cursor);
  document.body.appendChild(follower);

  document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    follower.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
  });
});