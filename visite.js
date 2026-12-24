// Visite guidée du studio : une capture par étape.
const VISITE = [
 [
  "Trouver",
  "vote.jpg",
  "Le vote du jour dans le Hub, sur téléphone",
  "Chaque jour, un moteur croise plusieurs sources publiques et note les sujets qui montent.",
  "L'équipe vote en glissant les cartes. N'importe qui peut ajouter une idée."
 ],
 [
  "Répartir",
  "episodes.jpg",
  "Le tableau des épisodes dans le Hub",
  "Le Studio fait avancer les cartes tout seul. Deux PC ne peuvent pas modifier le même épisode en même temps.",
  "Chacun choisit l'épisode qu'il mènera de A à Z."
 ],
 [
  "Écrire",
  "ecrire.jpg",
  "Relecture des dix scènes dans le Studio",
  "Chaque épisode est contrôlé avant d'avancer : rien de manquant, rien de mal rangé.",
  "On relit chaque scène : image, narration, action. On garde ou on refait."
 ],
 [
  "Animer",
  "clips.jpg",
  "Les scènes d'un épisode, clip par clip",
  "Mon extension Chrome prépare les scènes et classe toute seule les vidéos reçues.",
  "C'est toujours une personne qui lance la génération."
 ],
 [
  "Monter",
  "montage.jpg",
  "L'étape Montage, vidéo terminée à droite",
  "Voix, sous-titres, animation, son : tout est assemblé sur le PC. Une correction ne refait que ce qui a changé.",
  "On regarde, on corrige, on relance."
 ],
 [
  "Publier",
  "publier.jpg",
  "Les textes par plateforme dans le Hub",
  "La vidéo part sur l'espace d'équipe, avec titres et hashtags pour chaque plateforme.",
  "Une personne choisit les textes et publie elle-même."
 ]
];

const montrer = i => { const v = VISITE[i]; [...$('v-onglets').children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('v-img').src = 'img/' + v[1]; $('v-img').alt = v[2]; $('v-leg').textContent = v[2]; $('v-machine').textContent = v[3]; $('v-humain').textContent = v[4];
  $('v-suite').textContent = i < VISITE.length - 1 ? 'Étape suivante : ' + VISITE[i + 1][0] : 'Revoir depuis le début'; $('v-suite').onclick = () => montrer((i + 1) % VISITE.length); };
VISITE.forEach((v, i) => { const b = document.createElement('button'); b.textContent = v[0]; b.onclick = () => montrer(i); $('v-onglets').appendChild(b); }); montrer(0);

// Démonstration volontairement simplifiée : ce n'est pas la notation du studio.
function noter(perf, repet, demande, place) {
  const P = (perf + repet + demande + place) / 4 * 10;
  return { P: Math.round(P), dec: repet < 4 ? 'À surveiller' : P >= 65 ? 'À produire' : P >= 45 ? 'À tester' : 'À surveiller' };
}
const REGL = ['n-m', 'n-n', 'n-d', 'n-s'];
function calculer() { const v = REGL.map(i => +$(i).value), q = noter(...v); REGL.forEach((r, k) => $(r + 'v').textContent = v[k]);
  $('n-p').textContent = q.P; $('n-dec').textContent = q.dec;
  $('n-pq').textContent = v[1] < 4 ? "Un seul succès ne prouve rien : le sujet attend d'autres preuves." : q.dec === 'À produire' ? 'Preuves solides et place libre : on y va.' : q.dec === 'À tester' ? 'Prometteur, mais il manque encore des preuves.' : "Pas assez de demande prouvée pour l'instant."; }
REGL.forEach(i => $(i).oninput = calculer); calculer();

// Dossiers plein écran
function ouvrir(id, cible) { const d = $(id); if (!d.open) d.showModal(); document.documentElement.style.overflow = 'hidden'; window.PAUSE = true; d.scrollTop = 0; if (cible) $(cible).scrollIntoView(); }
document.querySelectorAll('[data-ouvre]').forEach(b => b.onclick = () => ouvrir(b.dataset.ouvre));
document.querySelectorAll('dialog').forEach(d => { d.addEventListener('close', () => { document.documentElement.style.overflow = ''; window.PAUSE = false; });
  d.querySelector('.fermer').onclick = () => d.close();
  d.querySelectorAll('a[href^="#"]').forEach(a => a.onclick = e => { e.preventDefault(); $(a.getAttribute('href').slice(1)).scrollIntoView({ behavior: 'smooth' }); }); });
