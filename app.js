const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const typingText = document.getElementById('typingText');
const quoteForm = document.getElementById('quoteForm');
const year = document.getElementById('year');

const phrases = [
  'Páginas web profesionales',
  'Publicación en internet',
  'Mantenimiento web',
  'Diseño para negocios locales'
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  if (!deleting) {
    typingText.textContent = currentPhrase.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentPhrase.length) {
      deleting = true;
      setTimeout(typeEffect, 1300);
      return;
    }
  } else {
    typingText.textContent = currentPhrase.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeEffect, deleting ? 40 : 75);
}

typeEffect();

year.textContent = new Date().getFullYear();

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const sections = document.querySelectorAll('header, section[id]');

function updateActiveLink() {
  let current = 'inicio';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id') || 'inicio';
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.14
});

revealElements.forEach(element => revealObserver.observe(element));

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    faqItems.forEach(otherItem => {
      if (otherItem !== item) otherItem.classList.remove('open');
    });

    item.classList.toggle('open');
  });
});

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const business = document.getElementById('business').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();

  const whatsappMessage = `Hola MR Digital, soy ${name}. Tengo un negocio de ${business}. Me interesa: ${service}. ${message ? `Mensaje: ${message}` : ''}`;
  const whatsappUrl = `https://wa.me/527355267952?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappUrl, '_blank');
  quoteForm.reset();
});
