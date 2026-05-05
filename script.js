document.addEventListener('DOMContentLoaded', () => {
  
  /* ---------- INTERACTIVE DASHBOARD LOGIC ---------- */
  const cards = document.querySelectorAll('.inst-card');
  const grid = document.querySelector('.cards-grid');
  const institutionsSection = document.getElementById('istituzioni');
  let isAnimating = false;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      if (isAnimating) return;
      
      if (card.classList.contains('active')) {
        closeCard(card);
        return;
      }

      const activeCard = document.querySelector('.inst-card.active');
      if (activeCard) {
        closeCard(activeCard);
        setTimeout(() => openCard(card), 700); 
      } else {
        openCard(card);
      }
    });
  });

  function openCard(card) {
    isAnimating = true;
    grid.classList.add('shuffling');
    
    // Aspettiamo un istante che lo shuffle copra la vista
    setTimeout(() => {
      card.classList.add('active');
      
      const sectionTop = institutionsSection.getBoundingClientRect().top + window.scrollY - 30;
      window.scrollTo({ top: sectionTop, behavior: 'smooth' });

      setTimeout(() => {
        grid.classList.remove('shuffling');
        isAnimating = false;
      }, 600);
    }, 80); 
  }

  function closeCard(card) {
    isAnimating = true;
    grid.classList.add('shuffling'); // Sfochiamo PRIMA
    card.classList.add('closing');
    
    // Togliamo active con un leggero ritardo rispetto allo shuffle
    setTimeout(() => {
      card.classList.remove('active');
      
      setTimeout(() => {
        card.classList.remove('closing');
        grid.classList.remove('shuffling');
        isAnimating = false;
      }, 500); 
    }, 150); // Questo ritardo nasconde lo scatto del DOM
  }

  /* ---------- ACTIVE NAV SCROLL TRACKING ---------- */
  const navLinks = document.querySelectorAll('.navbar__links a');
  const sections = document.querySelectorAll('header, section[id]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => navObserver.observe(section));

  /* ---------- COUNTER ANIMATION LOGIC ---------- */
  const animateNumbers = (element) => {
    const target = parseInt(element.getAttribute('data-count'));
    let current = 0;
    const duration = 2000;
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

  /* ---------- REVEAL ON SCROLL ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const statNumbers = entry.target.querySelectorAll('.stat-card__number');
        statNumbers.forEach(num => {
          if (num.innerText === '0') animateNumbers(num);
        });
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- PARTICLES GENERATION ---------- */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('span');
      const size = Math.random() * 3 + 1;
      p.style.width = size + 'px'; p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%'; p.style.bottom = '-10%';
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