document.addEventListener('DOMContentLoaded', () => {
  const loader = document.querySelector('.loader');
  const navLinks = document.querySelectorAll('.nav-btn');
  const burger = document.querySelector('.burger');
  const navMenu = document.querySelector('.navbar-nav');
  const themeToggle = document.querySelector('.theme-toggle');
  const progressBars = document.querySelectorAll('.progress');
  const contactForm = document.querySelector('#contact-form');
  const backToTop = document.querySelector('.back-to-top');

  // WebGL Background with Three.js
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('webgl-bg'), alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const geometry = new THREE.BufferGeometry();
  const particlesCount = 12000;
  const posArray = new Float32Array(particlesCount * 3);
  const velocities = new Float32Array(particlesCount * 3);
  const colors = new Float32Array(particlesCount * 3);

  for (let i = 0; i < particlesCount * 3; i += 3) {
    posArray[i] = (Math.random() - 0.5) * 3000;
    posArray[i + 1] = (Math.random() - 0.5) * 3000;
    posArray[i + 2] = (Math.random() - 0.5) * 3000;
    velocities[i] = (Math.random() - 0.5) * 0.6;
    velocities[i + 1] = (Math.random() - 0.5) * 0.6;
    velocities[i + 2] = (Math.random() - 0.5) * 0.6;
    colors[i] = Math.random() > 0.5 ? 0 : 1; // Cyan ou magenta
    colors[i + 1] = Math.random() > 0.5 ? 0 : 1;
    colors[i + 2] = Math.random();
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size: 3,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  camera.position.z = 800;

  function animateWebGL() {
    const positions = particles.geometry.attributes.position.array;
    for (let i = 0; i < particlesCount * 3; i += 3) {
      positions[i] += velocities[i] * 0.03;
      positions[i + 1] += velocities[i + 1] * 0.03;
      positions[i + 2] += velocities[i + 2] * 0.03;
      if (positions[i] > 1500 || positions[i] < -1500) velocities[i] *= -1;
      if (positions[i + 1] > 1500 || positions[i + 1] < -1500) velocities[i + 1] *= -1;
      if (positions[i + 2] > 1500 || positions[i + 2] < -1500) velocities[i + 2] *= -1;
    }
    particles.geometry.attributes.position.needsUpdate = true;
    particles.rotation.y += 0.0002;
    particles.rotation.x += 0.0001;
    renderer.render(scene, camera);
    requestAnimationFrame(animateWebGL);
  }
  animateWebGL();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Loader Animation
  gsap.to('.loader-progress-bar', {
    width: '100%',
    duration: 1.5,
    ease: 'power4.inOut'
  });
  gsap.to(loader, {
    opacity: 0,
    duration: 1,
    delay: 3,
    ease: 'power4.in',
    onComplete: () => loader.style.display = 'none'
  });

  // Smooth Scroll
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
      navMenu.classList.remove('active');
      burger.classList.remove('open');
    });
  });

  // Burger Menu
  burger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    burger.classList.toggle('open');
    if (navMenu.classList.contains('active')) {
      gsap.fromTo('.navbar-nav.active .nav-item', {
        opacity: 0,
        y: 30,
        rotation: -10
      }, {
        opacity: 1,
        y: 0,
        rotation: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power4.out'
      });
    }
  });

  // Theme Toggle
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    gsap.to('body', {
      backgroundColor: newTheme === 'dark' ? '#0a0e1c' : '#f5f5f5',
      duration: 1.5,
      ease: 'power4.out'
    });
    material.color.set(newTheme === 'dark' ? 0x00e6b8 : 0x00ffcc);
  });

  if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    material.color.set(0x00e6b8);
  }

  // Hero Animation
  gsap.from('.hero-title', {
    opacity: 0,
    y: 200,
    duration: 2,
    ease: 'power4.out',
    delay: 3
  });
  gsap.from('.hero-subtitle', {
    opacity: 0,
    y: 100,
    duration: 2,
    ease: 'power4.out',
    delay: 3.3
  });
  gsap.from('.btn-primary', {
    opacity: 0,
    scale: 0.8,
    duration: 2,
    ease: 'power4.out',
    delay: 3.6
  });

  // Scroll Animations
  gsap.utils.toArray('.section > *').forEach(element => {
    gsap.from(element, {
      opacity: 0,
      y: 120,
      duration: 1.8,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Skill Bars Animation
  ScrollTrigger.batch(progressBars, {
    onEnter: batch => {
      gsap.to(batch, {
        width: el => el.getAttribute('data-width'),
        duration: 3.5,
        ease: 'power4.out',
        stagger: 0.5
      });
    },
    start: 'top 65%'
  });

  // Contact Form
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const message = document.querySelector('#message').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      showMessage('Veuillez entrer un email valide.', '#ff5555');
      return;
    }

    try {
      const response = await new Promise(resolve => setTimeout(() => resolve({ success: true }), 2000));
      if (response.success) {
        showMessage('Message envoyé dans le cosmos!', '#00ffcc');
        contactForm.reset();
      } else {
        showMessage('Erreur de transmission.', '#ff5555');
      }
    } catch (error) {
      showMessage('Erreur interstellaire.', '#ff5555');
    }
  });

  function showMessage(text, color) {
    const msg = document.createElement('p');
    msg.textContent = text;
    msg.style.cssText = `color: ${color}; text-align: center; margin-top: 30px; font-size: 1.3rem;`;
    contactForm.appendChild(msg);
    gsap.from(msg, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power4.out',
      onComplete: () => {
        gsap.to(msg, {
          opacity: 0,
          y: -40,
          delay: 3,
          duration: 1,
          ease: 'power4.in',
          onComplete: () => msg.remove()
        });
      }
    });
  }

  // Back to Top
  ScrollTrigger.create({
    trigger: document.body,
    start: 'top -700',
    onToggle: self => {
      gsap.to('.back-to-top', {
        opacity: self.isActive ? 0 : 1,
        duration: 0.8,
        ease: 'power4.out'
      });
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Project Card Hover
  gsap.utils.toArray('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -20,
        duration: 0.6,
        ease: 'power4.out'
      });
      gsap.to(card.querySelector('.project-img'), {
        scale: 1.15,
        duration: 0.6,
        ease: 'power4.out'
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        duration: 0.6,
        ease: 'power4.out'
      });
      gsap.to(card.querySelector('.project-img'), {
        scale: 1,
        duration: 0.6,
        ease: 'power4.out'
      });
    });
  });
  // Ajoute ce code à la fin de ton script.js
document.getElementById('cv-link').addEventListener('click', function(e) {
  // Ne pas empêcher le comportement par défaut
  window.location.href = 'cv.html';
  
});

document.getElementById('veille-link').addEventListener('click', function(e) {
  // Ne pas empêcher le comportement par défaut
  window.location.href = 'veille.html';
});
});