// ===== Data =====
const projectsData = [
  {
    title: 'Boceto de mi ciudad',
    desc: 'Dibujo con puntos de fuga utilizando lápiz 3H y 3B sobre acetato. Ejercicio de perspectiva y técnica de trazo a mano alzada.',
    img: 'Dibujo.png'
  },
  {
    title: 'Edición de filtros y estilos',
    desc: 'Edición de filtros, estilos y ajustes de capas en Adobe Photoshop. Exploración de composición visual y tratamiento de imagen.',
    img: 'PersonaLago.png'
  },
  {
    title: 'Póster promocional',
    desc: 'Creación de póster promocional con uso de retículas en Adobe Illustrator. Diseño editorial con jerarquía visual y composición equilibrada.',
    img: 'Poster.png'
  },
  {
    title: 'Fotografía editorial',
    desc: 'Fotografías tomadas desde cámara fotográfica y editadas en Adobe Photoshop. Trabajo de iluminación, encuadre y postproducción.',
    img: 'Fotografia.png'
  },
  {
    title: 'Tipografía infantil',
    desc: 'Tipografía pensada para libros infantiles. Bocetos elaborados a mano, vectorizados en Adobe Illustrator y transformados en fuente funcional con FontForge.',
    img: 'Tipografia.png'
  }
];

// ===== Mobile Nav =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Active nav link on scroll =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    }
  });
});

// ===== Scroll reveal for project cards =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.project-card').forEach(card => {
  observer.observe(card);
});

// ===== Lazy Loading fade-in =====
document.querySelectorAll('.project-img img').forEach(img => {
  if (img.complete) {
    img.classList.add('loaded');
    img.closest('.project-img').classList.add('loaded');
  } else {
    img.addEventListener('load', () => {
      img.classList.add('loaded');
      img.closest('.project-img').classList.add('loaded');
    });
  }
});

// ===== Modal =====
const modal = document.getElementById('projectModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    const index = parseInt(card.dataset.index);
    const project = projectsData[index];
    modalImg.src = project.img;
    modalImg.alt = project.title;
    modalImg.classList.remove('loaded');
    modalImg.onload = () => modalImg.classList.add('loaded');
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.desc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// ===== Scroll animations for sections =====
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      animObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

// Animate about text
document.querySelectorAll('.about-text, .section-title').forEach(el => {
  el.classList.add('animate-on-scroll');
  animObserver.observe(el);
});

// Animate skill items with stagger
document.querySelectorAll('.skill-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.1}s`;
  animObserver.observe(item);
});

// Animate contact items with stagger
document.querySelectorAll('.contact-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.15}s`;
  animObserver.observe(item);
});
