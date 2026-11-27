// Menu mobile
const btn = document.querySelector('.menu-btn');
const list = document.querySelector('nav ul');
if (btn && list) {
  btn.addEventListener('click', () => {
    const open = list.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}
// Formulaire de contact : ouvre le client mail avec le message pré-rempli
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nom = form.nom.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();
    const sujet = encodeURIComponent('Contact portfolio – ' + nom);
    const corps = encodeURIComponent(msg + '\n\n' + nom + '\n' + email);
    window.location.href = 'mailto:boudafabrice222@gmail.com?subject=' + sujet + '&body=' + corps;
  });
}
