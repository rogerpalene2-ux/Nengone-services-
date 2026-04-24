/* ===== NAVIGATION MOBILE ===== */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));
}

/* ===== ACTIVE LINK ===== */
(function () {
  const links = document.querySelectorAll('.nav-menu a');
  const current = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) a.classList.add('active');
  });
})();

/* ===== CALCULATEUR ===== */
function formatFCFP(n) {
  return new Intl.NumberFormat('fr-FR').format(Math.round(n)) + ' F';
}

function calcForFait(montant) {
  if (montant < 10000) return 3000;
  if (montant <= 20000) return 5000;
  return 7000;
}

const calcForm = document.getElementById('calcForm');
if (calcForm) {
  const inputMontant = document.getElementById('montantCourses');
  const inputFret = document.getElementById('montantFret');
  const resultBox = document.getElementById('calcResult');

  function updateCalc() {
    const montant = parseFloat(inputMontant.value) || 0;
    const fret = parseFloat(inputFret ? inputFret.value : 0) || 0;

    if (montant <= 0) {
      resultBox.classList.remove('show');
      return;
    }

    const forfait = calcForFait(montant);
    const commCourses = montant * 0.15;
    const commFret = fret * 0.15;
    const total = montant + forfait + commCourses + fret + commFret;

    document.getElementById('rMontant').textContent = formatFCFP(montant);
    document.getElementById('rForfait').textContent = formatFCFP(forfait);
    document.getElementById('rCommCourses').textContent = formatFCFP(commCourses);

    const fretLine = document.getElementById('fretLine');
    const commFretLine = document.getElementById('commFretLine');
    if (fret > 0) {
      fretLine && (fretLine.style.display = 'flex');
      commFretLine && (commFretLine.style.display = 'flex');
      document.getElementById('rFret') && (document.getElementById('rFret').textContent = formatFCFP(fret));
      document.getElementById('rCommFret') && (document.getElementById('rCommFret').textContent = formatFCFP(commFret));
    } else {
      fretLine && (fretLine.style.display = 'none');
      commFretLine && (commFretLine.style.display = 'none');
    }

    document.getElementById('rTotal').textContent = formatFCFP(total);
    resultBox.classList.add('show');
  }

  calcForm.addEventListener('input', updateCalc);
}

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ===== ISLAND SELECTOR ===== */
document.querySelectorAll('.isle-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.isle-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    opt.querySelector('input[type="radio"]').checked = true;

    const isle = opt.dataset.isle;
    const noticeLifou = document.getElementById('noticeLifou');
    const noticeMaré = document.getElementById('noticeMaré');
    if (noticeLifou) noticeLifou.style.display = isle === 'lifou' ? 'block' : 'none';
    if (noticeMaré) noticeMaré.style.display = isle === 'mare' ? 'block' : 'none';
  });
});

/* ===== FORMULAIRE COMMANDE ===== */
const orderForm = document.getElementById('orderForm');
if (orderForm) {
  orderForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(orderForm));

    // Build WhatsApp message
    const ile = data.ile === 'mare' ? 'Maré (Nengone Services)' : 'Lifou (Drehu Services)';
    const msg = [
      '🛒 *Nouvelle commande*',
      `👤 Nom : ${data.nom}`,
      `🏝 Île : ${ile}`,
      `📞 Téléphone : ${data.telephone || 'non renseigné'}`,
      `💰 Montant estimé : ${data.montantEstime ? data.montantEstime + ' F' : 'non renseigné'}`,
      `📝 Liste de courses :`,
      data.listeCourses,
      data.commentaires ? `💬 Commentaires : ${data.commentaires}` : '',
    ].filter(Boolean).join('\n');

    const waNumber = '687000000'; // Remplacer par le vrai numéro
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
  });
}
