// Textes et boutons : la page reste lisible et utilisable même sans 3D.
const $ = id => document.getElementById(id);
const ETAT = { projet: 0, etape: 0, controles: true, son: false };

const PROJETS = [
  ['PRESCRI', "Gestion de crise quand la météo ou le réseau électrique lâche. 5 flux temps réel branchés, traitements Oracle 65 % plus rapides.", ['PHP 8','Symfony','Framework interne Orange','Oracle PL/SQL']],
  ['DIANA', "Plus de 40 000 équipements réseau suivis au même endroit. Tests passés d'environ 20 % à plus de 60 % de couverture.", ['PHP 8','Symfony','Framework interne Orange','Tests automatisés']],
  ['SMARTCOM', "Supervision des réseaux fixes et mobiles, avec cartes. Plus de 10 API Orange reliées, environ 5 h de saisie évitées par semaine.", ['PHP 8','Symfony','Framework interne Orange','OpenLayers','Playwright']],
  ["CLICK'N RUN", "Pilotage de projets automatisé. Plus de 40 failles et dettes techniques corrigées, 30 % d'anomalies en moins.", ['PHP 5.6','Zend','Framework interne Orange','Checkmarx','SonarQube']],
  ['Mail chiffré', "Chiffrement et signature des mails (S/MIME, PKI). Livré sans vulnérabilité critique ni bloquante.", ['Java 21','Spring Boot','S/MIME','PKI','Checkmarx','SonarQube']],
  ['Vital', "Analyse antivirus à plusieurs moteurs. Un cache Redis évite environ 60 % des appels et divise le temps de réponse par 4.", ['Node.js','Express.js','API REST','Redis']]
];
function choix(boite, sortie, liste, cle) {
  const maj = i => { ETAT[cle] = i; ETAT[cle + 'T'] = performance.now();
    [...$(boite).children].forEach((b, j) => b.setAttribute('aria-pressed', i === j)); $(sortie).textContent = liste[i][1];
    if (liste[i][2]) $('technos').replaceChildren(...liste[i][2].map(t => { const l = document.createElement('li'); l.textContent = t; return l; })); };
  liste.forEach((l, i) => { const b = document.createElement('button'); b.textContent = l[0]; b.onclick = () => maj(i); $(boite).appendChild(b); });
  maj(0); return maj;
}
const choisirProjet = choix('projets', 'projet', PROJETS, 'projet');
// Dans le décor, les ateliers s'animent tour à tour ; en toucher un ouvre la visite à cette étape.
setInterval(() => { ETAT.etape = (ETAT.etape + 1) % 6; ETAT.etapeT = performance.now(); }, 2200);
const choisirEtape = i => { montrer(i); ouvrir('d-studio'); };

function garde() {
  $('porte').setAttribute('aria-pressed', ETAT.controles);
  $('porte').textContent = 'Contrôles : ' + (ETAT.controles ? 'oui' : 'non');
  $('garde').textContent = ETAT.controles
    ? "Les billes piégées s'arrêtent à la porte. Les idées passent. C'est tout le métier : vérifier sans bloquer."
    : "Tout passe, et personne ne s'en aperçoit. Touchez encore pour refermer.";
}
$('porte').onclick = () => { ETAT.controles = !ETAT.controles; garde(); }; garde();

$('mail').onclick = async e => {
  try { await navigator.clipboard.writeText('nouamanelachhab@gmail.com'); e.target.textContent = 'E-mail copié'; }
  catch (x) { e.target.textContent = "Copiez l'adresse ci-dessous"; }
};

let audio;
function note(i) {
  audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
  const f = [261.6, 293.7, 329.6, 349.2, 392, 440, 493.9, 523.3][i], t = audio.currentTime;
  [[1, .28], [2, .08], [3, .03]].forEach(([h, v]) => { const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = f * h; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + 1.5 / h);
    o.connect(g).connect(audio.destination); o.start(); o.stop(t + 1.6); });
}
$('son').onclick = () => { ETAT.son = !ETAT.son; $('son').setAttribute('aria-pressed', ETAT.son); $('son').textContent = 'Son : ' + (ETAT.son ? 'oui' : 'non'); if (ETAT.son) note(4); };

const SECTIONS = [...document.querySelectorAll('main>section')];
SECTIONS.forEach(s => { const a = document.createElement('a'); a.href = '#' + s.id; a.title = s.dataset.n; a.setAttribute('aria-label', s.dataset.n);
  a.onclick = e => { e.preventDefault(); s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }; $('rail').appendChild(a); });
