/* ==========================================================================
   UDIT MISTRY PORTFOLIO - MASTER-LEVEL SCRIPT ENGINE
   Theme: "10-Year Senior Developer UI/UX Architectures"
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. Premium Preloader Screen Simulation
     -------------------------------------------------------------------------- */
  const preloader = document.getElementById('preloader-overlay');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderCounter = document.getElementById('preloader-counter');

  function runPreloader() {
    let progress = 0;
    const duration = 1200; // Total loading time (ms)
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const loaderInterval = setInterval(() => {
      progress += increment + (Math.random() * 3); // Randomize increments for natural loading feel
      if (progress >= 100) {
        progress = 100;
        clearInterval(loaderInterval);
        
        // Hide preloader with premium ease transitions
        setTimeout(() => {
          if (preloader) {
            preloader.classList.add('loaded');
          }
          // Trigger initial scroll reveal check
          checkScrollReveal();
        }, 150);
      }
      
      if (preloaderBar) preloaderBar.style.width = `${progress}%`;
      if (preloaderCounter) preloaderCounter.textContent = `${Math.floor(progress)}%`;
    }, intervalTime);
  }

  runPreloader();

  /* --------------------------------------------------------------------------
     2. Typewriter Animation Logic for Roles
     -------------------------------------------------------------------------- */
  const roles = [
    "Final-Year BCA Student",
    "Full-Stack Developer",
    "Video Editor & Content Creator"
  ];
  
  const typewriterTarget = document.getElementById('roles-typewriter');
  let currentRoleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function handleTypewriter() {
    const currentFullText = roles[currentRoleIdx];
    
    if (isDeleting) {
      typewriterTarget.textContent = currentFullText.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 40; 
    } else {
      typewriterTarget.textContent = currentFullText.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 90; 
    }

    if (!isDeleting && charIdx === currentFullText.length) {
      isDeleting = true;
      typingSpeed = 2200; 
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      currentRoleIdx = (currentRoleIdx + 1) % roles.length;
      typingSpeed = 400; 
    }

    setTimeout(handleTypewriter, typingSpeed);
  }

  if (typewriterTarget) {
    handleTypewriter();
  }

  /* --------------------------------------------------------------------------
     3. Projects Catalog (Dynamic Injection)
     -------------------------------------------------------------------------- */
  const projects = [
    {
      id: 1,
      title: "Emergency Smart Health Record System (E-SHR)",
      desc: "Advanced health-tech solution utilizing integrated QR code technology to provide instant access to vital medical data during critical emergencies.",
      tech: ["QR Technology", "Firebase", "Web Security"],
      category: "smart",
      icon: "🏥",
      url: "https://eshrindia.vercel.app/"
    },
    {
      id: 2,
      title: "UK Web Development Portfolio",
      desc: "Designed and deployed a professional web platform focusing on modern UI/UX design, clean layouts, and mobile-first responsive rendering.",
      tech: ["HTML5", "CSS3 Grid", "Vanilla JS"],
      category: "web",
      icon: "🌐",
      url: "https://ukwebdeveloper.vercel.app/"
    },
    {
      id: 3,
      title: "PetRescue Platform",
      desc: "Community-driven web application connecting citizens with nearby NGOs for real-time reporting, live map tracking, and rapid rescue of injured animals.",
      tech: ["Map APIs", "Firebase DB", "Notification Services"],
      category: "web",
      icon: "🐶",
      url: "https://petadopte.free.je/"
    },
    {
      id: 4,
      title: "My NFC Gujarat Smart Networking",
      desc: "Contactless digital profile sharing utility utilizing Near Field Communication (NFC) protocols to load credentials, socials, and contact parameters.",
      tech: ["NFC Integrations", "Profile APIs", "Responsive Card"],
      category: "smart",
      icon: "🎴",
      url: "https://mynfcgujarat.vercel.app/"
    },
    {
      id: 5,
      title: "Indian Culinary Recipes App",
      desc: "Visually engaging recipe platform dedicated to authentic Indian culinary dishes, featuring step guides, audio assets, and tag filters.",
      tech: ["CSS Flexbox", "Audio Engine", "Structured Metadata"],
      category: "web",
      icon: "🍲",
      url: "https://indianrecipe.vercel.app/"
    },
    {
      id: 6,
      title: "Vendor Bridge ERP",
      desc: "Enterprise resource planning interface designed to coordinate corporate procurement pipelines, invoice tracking, and RFQ generation.",
      tech: ["PHP", "Bootstrap 5", "MySQL"],
      category: "enterprise",
      icon: "🏢",
      url: "https://venderbridge.vercel.app/"
    },
    {
      id: 7,
      title: "Modern RO Purifier Portal",
      desc: "Product presentation website for water filtration systems featuring customer support logs, interactive filter selectors, and quote requests.",
      tech: ["HTML5", "CSS Variable Themes", "Forms Validation"],
      category: "web",
      icon: "💧",
      url: "https://modernro.vercel.app/"
    },
    {
      id: 8,
      title: "Shivam Electronics E-store",
      desc: "E-Commerce portal mock featuring product sorting, session carts, responsive catalogs, and product details panels.",
      tech: ["Local Storage", "JS Filter grids", "Flexbox layouts"],
      category: "enterprise",
      icon: "🔌",
      url: "https://shivam-electronics.vercel.app/"
    }
  ];

  const gridContainer = document.getElementById('projects-grid-container');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalContent = document.getElementById('modal-dynamic-content');

  function renderProjects(filterCategory = 'all') {
    if (!gridContainer) return;
    gridContainer.innerHTML = '';
    
    const filtered = projects.filter(p => filterCategory === 'all' || p.category === filterCategory);
    
    filtered.forEach((proj, index) => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px) scale(0.98)';
      
      const tagBadges = proj.tech.map(t => `<span class="project-tag">${t}</span>`).join('');
      
      card.innerHTML = `
        <span class="project-icon">${proj.icon}</span>
        <h3>${proj.title}</h3>
        <p>${proj.desc.substring(0, 115)}...</p>
        <div class="project-tags">${tagBadges}</div>
      `;
      
      card.addEventListener('click', () => {
        openModal(proj);
      });
      
      // Cursor Glow tracking
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
      
      // 3D Card Tilt integration
      bindTiltCard(card);
      
      gridContainer.appendChild(card);
      
      // Trigger staggered animation reveal
      setTimeout(() => {
        card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.5s';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      }, index * 70);
    });
  }

  // Bind filter tabs click
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterVal = btn.getAttribute('data-filter');
      renderProjects(filterVal);
    });
  });

  function openModal(proj) {
    const tagList = proj.tech.map(t => `<li>${t}</li>`).join('');
    
    modalContent.innerHTML = `
      <h2>${proj.icon} ${proj.title}</h2>
      <p style="color: var(--text-muted); margin-bottom: 25px; font-size: 1.1rem; line-height: 1.6;">${proj.desc}</p>
      
      <div style="margin-bottom: 30px;">
        <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm" style="display: inline-block;">🌐 View Live Project Link</a>
      </div>

      <div class="modal-meta">
        <h4 class="modal-meta-title">🛠6 Engineering Highlights</h4>
        <ul>
          ${tagList}
          <li>Optimized DOM structure & fast rendering speed</li>
          <li>Responsive mobile and desktop UI parameters</li>
        </ul>
      </div>
    `;
    
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden'; 
  }

  function closeModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = ''; 
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  // Initial projects rendering
  renderProjects('all');

  /* --------------------------------------------------------------------------
     4. Dynamic 3D Card Tilt Interaction Logic
     -------------------------------------------------------------------------- */
  function bindTiltCard(card) {
    card.addEventListener('mousemove', (e) => {
      // Disregard tilt on mobile touch devices for UX sanity
      if (window.matchMedia('(hover: none)').matches) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Translate coordinates to percentage values (-0.5 to 0.5)
      const px = (x / rect.width) - 0.5;
      const py = (y / rect.height) - 0.5;

      // Tilt intensity factor degrees
      const maxTilt = 10; 
      const tiltX = (py * maxTilt).toFixed(2); // Tilt around X-axis based on Y coordinate
      const tiltY = -(px * maxTilt).toFixed(2); // Tilt around Y-axis based on X coordinate

      card.style.transition = 'transform 0.08s ease-out';
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.4s ease';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  // Also bind tilt on skill category cards
  document.querySelectorAll('.skill-category-card').forEach(card => bindTiltCard(card));

  /* --------------------------------------------------------------------------
     5. Scroll Reveal Handler
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.scroll-reveal');

  function checkScrollReveal() {
    const triggerBottom = window.innerHeight * 0.9;
    
    revealElements.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < triggerBottom) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', checkScrollReveal);

  /* --------------------------------------------------------------------------
     6. Interactive Media Timeline Render Loop
     -------------------------------------------------------------------------- */
  const mediaContainer = document.querySelector('.media-preview-container');
  const playButtonOverlay = document.querySelector('.screen-overlay');
  const timeIndicator = document.querySelector('.bar-indicator');
  
  let isPlaying = false;
  let playheadTimer = null;
  let secondCounter = 0;

  if (playButtonOverlay && mediaContainer) {
    playButtonOverlay.addEventListener('click', () => {
      isPlaying = !isPlaying;
      
      if (isPlaying) {
        mediaContainer.classList.add('playing');
        playheadTimer = setInterval(() => {
          secondCounter++;
          const mins = Math.floor(secondCounter / 60).toString().padStart(2, '0');
          const secs = (secondCounter % 60).toString().padStart(2, '0');
          timeIndicator.textContent = `00:${mins}:${secs}`;
        }, 1000);
      } else {
        stopPlayback();
      }
    });
  }

  function stopPlayback() {
    isPlaying = false;
    if (mediaContainer) mediaContainer.classList.remove('playing');
    if (playheadTimer) clearInterval(playheadTimer);
    secondCounter = 0;
    if (timeIndicator) timeIndicator.textContent = "00:02:40";
  }

  /* --------------------------------------------------------------------------
     7. Mobile Navigation Drawer Hooks
     -------------------------------------------------------------------------- */
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('mobile-active');
    });
    
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('mobile-active');
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. Scroll progress bar & Back to top button triggers
     -------------------------------------------------------------------------- */
  const scrollProgress = document.getElementById('scroll-progress-bar');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  function handleScrollUX() {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    if (totalHeight > 0) {
      const scrollPercent = (window.scrollY / totalHeight) * 100;
      if (scrollProgress) {
        scrollProgress.style.width = `${scrollPercent}%`;
      }
    }

    if (backToTopBtn) {
      if (window.scrollY > 350) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', handleScrollUX);
  
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------------------------------
     9. Performance-Optimized Custom Cursor Lerping
     -------------------------------------------------------------------------- */
  const cursorPointer = document.getElementById('cursor-glow-pointer');
  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = e.clientX;
    targetMouseY = e.clientY;
  });

  function animateCursor() {
    currentMouseX += (targetMouseX - currentMouseX) * 0.15;
    currentMouseY += (targetMouseY - currentMouseY) * 0.15;
    
    if (cursorPointer) {
      cursorPointer.style.transform = `translate3d(${currentMouseX}px, ${currentMouseY}px, 0) translate(-50%, -50%)`;
    }
    
    requestAnimationFrame(animateCursor);
  }

  if (window.matchMedia('(hover: hover)').matches) {
    requestAnimationFrame(animateCursor);
  }

  /* --------------------------------------------------------------------------
     10. Dynamic Particle Mesh Physics Background (Canvas)
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const particles = [];
  const particleCount = 45; // Performance-safe count

  if (canvas && ctx) {
    // Resize dimensions
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1
      });
    }

    let mouseX = null;
    let mouseY = null;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      mouseX = null;
      mouseY = null;
    });

    // Main particle rendering loop
    function loopParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce walls
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse attraction/repulsion forces
        if (mouseX !== null && mouseY !== null) {
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const dist = Math.hypot(dx, dy);
          
          if (dist < 150) {
            // Apply slight attraction force
            const force = (150 - dist) / 150 * 0.05;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(124, 77, 255, 0.15)';
        ctx.fill();

        // Connect lines
        particles.forEach(p2 => {
          if (p === p2) return;
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(124, 77, 255, ${0.1 - (dist / 90) * 0.1})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(loopParticles);
    }

    loopParticles();
  }

  /* --------------------------------------------------------------------------
     11. Dynamic Color Customizer Widget (CSS Variables Switcher)
     -------------------------------------------------------------------------- */
  const customizerToggle = document.getElementById('customizer-btn');
  const customizerWidget = document.getElementById('theme-customizer');
  const colorDots = document.querySelectorAll('.color-dot');

  if (customizerToggle && customizerWidget) {
    customizerToggle.addEventListener('click', () => {
      customizerWidget.classList.toggle('active');
    });

    // Close options panel if click outside
    document.addEventListener('click', (e) => {
      if (!customizerWidget.contains(e.target)) {
        customizerWidget.classList.remove('active');
      }
    });
  }

  function setAccentColor(primary, secondary) {
    const root = document.documentElement;
    root.style.setProperty('--primary-accent', primary);
    root.style.setProperty('--secondary-accent', secondary);
    root.style.setProperty('--gradient-accent', `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`);
    root.style.setProperty('--gradient-accent-alt', `linear-gradient(135deg, ${secondary} 0%, #00e676 100%)`);
    
    // Save preferences
    localStorage.setItem('udit-portfolio-primary', primary);
    localStorage.setItem('udit-portfolio-secondary', secondary);
  }

  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      colorDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      
      const prim = dot.getAttribute('data-primary');
      const sec = dot.getAttribute('data-secondary');
      setAccentColor(prim, sec);
    });
  });

  // Load user accent theme from cache
  const cachedPrimary = localStorage.getItem('udit-portfolio-primary');
  const cachedSecondary = localStorage.getItem('udit-portfolio-secondary');

  if (cachedPrimary && cachedSecondary) {
    setAccentColor(cachedPrimary, cachedSecondary);
    
    // Set active dot
    colorDots.forEach(dot => {
      if (dot.getAttribute('data-primary') === cachedPrimary && dot.getAttribute('data-secondary') === cachedSecondary) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  /* --------------------------------------------------------------------------
     12. Magnetic Buttons Effect (Magnetic Pull Physics)
     -------------------------------------------------------------------------- */
  const magneticElements = document.querySelectorAll('.btn-primary, .social-pill, .social-circle-link, .customizer-btn, .back-to-top-btn');

  window.addEventListener('mousemove', (e) => {
    // Disable magnetic triggers on touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    magneticElements.forEach(btn => {
      const rect = btn.getBoundingClientRect();
      const btnX = rect.left + rect.width / 2;
      const btnY = rect.top + rect.height / 2;
      
      const dx = mouseX - btnX;
      const dy = mouseY - btnY;
      const dist = Math.hypot(dx, dy);

      // Magnetic pull zone range (pixels)
      const pullRange = 60;

      if (dist < pullRange) {
        // Calculate displacement force
        const force = (pullRange - dist) / pullRange;
        const targetX = dx * force * 0.35;
        const targetY = dy * force * 0.35;
        
        btn.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      } else {
        // Reset translation
        btn.style.transform = 'translate3d(0, 0, 0)';
      }
    });
  });
});
