// 5 Generation Technology Company website interactions
let currentLanguage = 'en';
const languageButton = document.getElementById('languageBtn');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

languageButton.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'om' : 'en';
  document.documentElement.lang = currentLanguage === 'en' ? 'en' : 'om';
  document.querySelectorAll('[data-en][data-om]').forEach((element) => {
    // Preserve simple inline emphasis (such as <em>) in bilingual headings.
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageButton.textContent = currentLanguage === 'en' ? 'Afaan Oromoo' : 'English';
});

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.classList.toggle('active', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.classList.remove('active');
    document.body.classList.remove('menu-open');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website enquiry: ${form.get('service')}`);
  const body = encodeURIComponent(
    `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nService: ${form.get('service')}\n\nMessage:\n${form.get('message')}`
  );
  // This opens the visitor's email program; it does not send/store the message on a server.
  window.location.href = `mailto:abduselamtayib9@gmail.com?subject=${subject}&body=${body}`;
});
