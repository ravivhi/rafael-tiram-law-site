// mobile menu
const nav = document.querySelector('nav'), burger = document.querySelector('.burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') nav.classList.remove('open'); });

// highlight the menu item of the section in view
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const setActive = () => {
  let current = links[0];
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < window.innerHeight / 3) current = links[i]; });
  links.forEach(a => a.classList.toggle('active', a === current));
};
addEventListener('scroll', setActive, { passive: true });
setActive();

// entrance animations
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// contact form, sent by email through Web3Forms (https://web3forms.com)
// Paste the access key you got from Web3Forms between the quotes:
const WEB3FORMS_KEY = '06e3d854-861d-4c8f-8d50-f79ee604da7f';

const form = document.getElementById('contact-form');
const statusEl = form.querySelector('.form-status');
const sendBtn = form.querySelector('button[type=submit]');

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (form.botcheck.checked) return; // spam bot filled the hidden field
  const subject = 'פנייה מהאתר – ' + form.name.value;

  // no key yet: fall back to opening the visitor's email app
  if (!WEB3FORMS_KEY) {
    const body = `שם: ${form.name.value}\nטלפון: ${form.phone.value}\nאימייל: ${form.email.value}\n\n${form.message.value}`;
    location.href = 'mailto:lawoffice@tiram.co.il?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    return;
  }

  sendBtn.disabled = true;
  sendBtn.textContent = 'שולח...';
  statusEl.className = 'form-status';
  statusEl.textContent = '';
  try {
    // sent as plain form data (not JSON) so the browser doesn't need a CORS preflight
    const fd = new FormData();
    fd.append('access_key', WEB3FORMS_KEY);
    fd.append('subject', subject);
    fd.append('from_name', 'אתר עו"ד רפאל תמיר תירם');
    fd.append('name', form.name.value);
    fd.append('phone', form.phone.value);
    fd.append('email', form.email.value);
    fd.append('message', form.message.value);
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    form.reset();
    statusEl.classList.add('ok');
    statusEl.textContent = 'ההודעה נשלחה בהצלחה! נחזור אליך בהקדם.';
  } catch {
    statusEl.classList.add('err');
    statusEl.textContent = 'אירעה שגיאה בשליחה. אפשר להתקשר אלינו: 0532287330';
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = 'שליחה';
  }
});
