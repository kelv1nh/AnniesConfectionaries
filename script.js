const header = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const year = document.getElementById('year');
const vipForm = document.getElementById('vipForm');
const formNote = document.getElementById('formNote');

const WHATSAPP_NUMBER = '2347031320909';

year.textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('active');
  siteNav.classList.toggle('active', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    siteNav.classList.remove('active');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((element) => observer.observe(element));

vipForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(vipForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const phone = String(formData.get('phone') || '').trim();

  const lead = {
    name,
    email,
    phone,
    date: new Date().toISOString()
  };

  const storedLeads = JSON.parse(localStorage.getItem('anniesVipLeads') || '[]');
  storedLeads.push(lead);
  localStorage.setItem('anniesVipLeads', JSON.stringify(storedLeads));

  const rawMessage = `Hello Annie's Confections, I would like to join the VIP list.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}`;
  const message = encodeURIComponent(rawMessage);
  formNote.textContent = 'Thank you. WhatsApp is opening now so your VIP request can be submitted to 07031320909.';
  vipForm.reset();

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
});
