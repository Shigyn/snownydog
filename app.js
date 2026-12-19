(() => {
  const scene = document.getElementById('scene');
  const distance = document.getElementById('distance');
  const fatigue = document.getElementById('fatigue');
  const titre = document.getElementById('etat-titre');
  const texte = document.getElementById('etat-texte');
  const ETATS = {
    dessous: ['En dessous du seuil', 'Ton chien peut encore observer, réfléchir, renifler et répondre calmement.'],
    proche: ['À proximité du seuil', "Les signaux de tension apparaissent. Il t'écoute de moins en moins."],
    dessus: ['Au-dessus du seuil', "Il aboie, tire, charge ou fuit. Il ne fait pas exprès de ne pas t'écouter : il n'entend plus rien."],
  };
  let etat = '';

  const regler = () => {
    const d = Number(distance.value);
    const limite = fatigue.checked ? 42 : 66;
    const niveau = 12 + d * 0.76;
    const nouveau = niveau > limite ? 'dessus' : niveau > limite - 18 ? 'proche' : 'dessous';
    scene.style.setProperty('--niveau', niveau + '%');
    scene.style.setProperty('--limite', limite + '%');
    scene.style.setProperty('--d', d / 100);
    if (nouveau === etat) return;
    etat = nouveau;
    scene.dataset.etat = etat;
    [titre.textContent, texte.textContent] = ETATS[etat];
    distance.setAttribute('aria-valuetext', ETATS[etat][0]);
  };
  distance.addEventListener('input', regler);
  fatigue.addEventListener('change', regler);
  regler();

  const form = document.getElementById('formulaire');
  const retour = form.querySelector('.retour');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!form.prenom.value.trim() || !form.joindre.value.trim()) {
      retour.textContent = 'Indique ton prénom et un téléphone ou un e-mail pour que je te réponde.';
      return;
    }
    retour.textContent = "C'est un aperçu : sur le vrai site, la demande arrivera directement chez Sonnya.";
    form.reset();
  });
})();
