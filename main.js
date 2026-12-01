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

// contact form: no server here, so open the visitor's email app with the details filled in
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const body = `שם: ${f.name.value}\nטלפון: ${f.phone.value}\nאימייל: ${f.email.value}\n\n${f.message.value}`;
  location.href = 'mailto:lawoffice@tiram.co.il?subject=' + encodeURIComponent('פנייה מהאתר – ' + f.name.value) +
    '&body=' + encodeURIComponent(body);
});
