// Le circuit en pâte à modeler. Chaque arrêt est un groupe posé à x = i * PAS.
(function () {
  if (!window.THREE) return;
  const T = THREE, cv = document.getElementById('scene');
  let R; try { R = new T.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { return; }
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputEncoding = T.sRGBEncoding;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 160);
  const CIEL = ['#ffc531', '#74c4e6', '#ff8d4d', '#343a96', '#f59dc2', '#6fcb97', '#e5533d', '#ffcf55'].map(c => new T.Color(c));
  scene.background = CIEL[0].clone(); scene.fog = new T.Fog(CIEL[0].getHex(), 40, 90);
  scene.add(new T.HemisphereLight('#ffffff', '#b9a6d8', .86));
  const soleil = new T.DirectionalLight('#fff3dc', .95); soleil.castShadow = true; soleil.shadow.mapSize.set(1024, 1024);
  Object.assign(soleil.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 60 }); soleil.shadow.bias = -.0006; soleil.shadow.normalBias = .04; soleil.shadow.radius = 4;
  scene.add(soleil, soleil.target);

  // --- matière : traces de doigts dans la pâte
  const grain = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256);
    for (let k = 0; k < 34; k++) { const x = Math.random() * 256, y = Math.random() * 256, a = Math.random() * 6; g.lineWidth = 1.6;
      for (let r = 3; r < 26; r += 4) { g.strokeStyle = r % 8 < 4 ? '#8d8d8d' : '#737373'; g.beginPath(); g.ellipse(x, y, r, r * .7, a, 0, 5.2); g.stroke(); } }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; })();
  const mats = {}, M = c => mats[c] || (mats[c] = new T.MeshStandardMaterial({ color: new T.Color(c).convertSRGBToLinear(), roughness: .78, bumpMap: grain, bumpScale: .035 }));
  const C = { rouge: '#e8344e', jaune: '#ffc531', bleu: '#3277d6', vert: '#35a56c', rose: '#f587b3', blanc: '#fbf4ea', nuit: '#2b2658', orange: '#ff7a2f', ciel: '#8fd2ee', gris: '#a9a4c4', bois: '#c98a55' };
  const mesh = (g, c, x = 0, y = 0, z = 0, p) => { const m = new T.Mesh(g, M(C[c] || c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; if (p) p.add(m); return m; };
  const geos = {}, G = (k, f) => geos[k] || (geos[k] = f());
  const boite = (w, h, d, c, x, y, z, p, b = .12) => mesh(G('b' + [w, h, d, b], () => { b = Math.min(b, w / 2.2, h / 2.2, d / 2.2); const W = w / 2 - b, H = h / 2 - b, r = Math.min(W, H, .12), s = new T.Shape();
    s.moveTo(-W + r, -H); s.lineTo(W - r, -H); s.quadraticCurveTo(W, -H, W, -H + r); s.lineTo(W, H - r); s.quadraticCurveTo(W, H, W - r, H); s.lineTo(-W + r, H); s.quadraticCurveTo(-W, H, -W, H - r); s.lineTo(-W, -H + r); s.quadraticCurveTo(-W, -H, -W + r, -H);
    return new T.ExtrudeGeometry(s, { depth: Math.max(.01, d - 2 * b), bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 4 }).center(); }), c, x, y, z, p);
  const boule = (r, c, x, y, z, p) => mesh(G('s' + r, () => new T.SphereGeometry(r, 26, 18)), c, x, y, z, p);
  const cyl = (a, b, h, c, x, y, z, p) => mesh(G('c' + [a, b, h], () => new T.CylinderGeometry(a, b, h, 28)), c, x, y, z, p);
  const anneau = (r, t, c, x, y, z, p, arc = 7) => mesh(G('t' + [r, t, arc], () => new T.TorusGeometry(r, t, 12, 36, Math.min(arc, Math.PI * 2))), c, x, y, z, p);
  const tube = (pts, r, c, p) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q => new T.Vector3(...q))), 60, r, 12), c, 0, 0, 0, p);

  // --- circuit
  const PAS = 21, CHUTE = 3.4, Z = 5.4, N = 8, pts = [], S = i => new T.Vector3(i * PAS, -i * CHUTE, Z);
  for (let i = 0; i < N; i++) { const s = S(i);
    if (i) pts.push([s.x - 4.8, s.y + .16, Z]); pts.push([s.x, s.y, Z]); if (i === N - 1) break; pts.push([s.x + 4.8, s.y - .16, Z]);
    if (i % 2) { // vrille
      for (let k = 0; k <= 8; k++) { const a = -Math.PI / 2 + k / 8 * Math.PI * 2; pts.push([s.x + PAS / 2 + Math.cos(a + Math.PI) * -2.5, s.y - .6 - k * .27, Z - 2.5 - Math.sin(a) * 2.5]); }
    } else pts.push([s.x + PAS * .4, s.y - 1, Z - 3.4], [s.x + PAS * .6, s.y - 2.3, Z + 1.4]); }
  const voie = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p)), false, 'centripetal'); voie.arcLengthDivisions = 1600;
  const NB = 1500, ech = voie.getSpacedPoints(NB);
  const uX = (x, i) => { let b = 0, m = 1e9; ech.forEach((p, k) => { const d = Math.abs(p.x - x) + Math.abs(p.z - Z) + Math.abs(p.y - S(i).y) * .5; if (d < m) { m = d; b = k; } }); return b / NB; };
  const U = [...Array(N)].map((_, i) => uX(i * PAS, i)), P0 = uX(6 * PAS - 4.1, 6), P1 = uX(6 * PAS + 4.1, 6);
  const haut = new T.Vector3(0, 1, 0), norm = k => { const t = ech[Math.min(NB, k + 1)].clone().sub(ech[Math.max(0, k - 1)]); return t.cross(haut).normalize(); };
  const rail = (a, b) => { for (const c of [-1, 1]) { const q = []; for (let k = a; k <= b; k += 4) q.push(ech[k].clone().addScaledVector(norm(k), .3 * c).add(new T.Vector3(0, -.34, 0)));
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q), q.length * 2, .1, 7), 'blanc', 0, 0, 0, scene); }
    const nb = Math.floor((b - a) / 9), im = new T.InstancedMesh(new T.BoxGeometry(.9, .12, .2), M(C.bois), nb), o = new T.Object3D();
    for (let k = 0; k < nb; k++) { const j = a + k * 9; o.position.copy(ech[j]); o.position.y -= .5; o.rotation.y = Math.atan2(-norm(j).z, norm(j).x); o.updateMatrix(); im.setMatrixAt(k, o.matrix); }
    im.castShadow = true; im.frustumCulled = false; scene.add(im); };
  rail(0, Math.floor((P0 - .004) * NB)); rail(Math.ceil((P1 + .004) * NB), NB);

  const A = [...Array(N)].map((_, i) => { const g = new T.Group(); g.position.set(i * PAS, -i * CHUTE - .55, 0); scene.add(g); return g; });
  const socle = (i, c, r = 5) => { const q = []; for (let k = 0; k <= 8; k++) { const a = k / 8 * Math.PI / 2; q.push(new T.Vector2(r - .35 + Math.cos(a) * .35, -.35 + Math.sin(a) * .35)); }
    mesh(new T.LatheGeometry([new T.Vector2(0, -1.5), new T.Vector2(r * .82, -1.5), ...q, new T.Vector2(0, 0)], 56), c, 0, 0, 0, A[i]); };
  const anim = [], pieges = []; const saut = (cle, i) => { const d = (performance.now() - (ETAT[cle + 'T'] || 0)) / 1000; return ETAT[cle] === i ? .28 + (d < .9 ? Math.abs(Math.sin(d * 7)) * (1 - d / .9) : 0) : 0; };

  // 0. Le point d'interrogation, dont la bille est le point
  { const g = A[0], y = 1.9; tube([[-1.75, y + 3.4, Z], [-1.55, y + 4.6, Z], [-.2, y + 5.5, Z], [1.35, y + 4.8, Z], [1.6, y + 3.4, Z], [.6, y + 2.3, Z], [0, y + 1.5, Z], [0, y + .1, Z]], .56, 'nuit', g);
    boule(.56, 'nuit', -1.75, y + 3.4, Z, g); boule(.56, 'nuit', 0, y + .1, Z, g);
    [['rouge', -5, 3.4, -3, 1], ['bleu', 5.2, 6, -4, 1.3], ['blanc', -4.2, 8, -5, .8], ['rose', 4.4, 1.4, -2, .7]].forEach(([c, x, yy, z, r], k) => { const b = boule(r, c, x, yy, z, g); anim.push([0, t => b.position.y = yy + Math.sin(t * .8 + k * 2) * .3]); }); }

  // 1. CGI : du tas au rayonnage
  { const g = A[1]; socle(1, 'blanc'); const cs = ['rouge', 'jaune', 'bleu', 'vert'];
    [[-3.3, .5, .6, .4], [-2.5, .5, 1.9, -.5], [-3.7, .5, 2.1, .9], [-3, 1.35, 1.3, .7], [-3.6, .5, -.6, .2], [-2.5, .48, -.2, 1.1]].forEach(([x, y, z, a], k) => { const b = boite(.9, .9, .9, cs[k % 4], x, y, z, g); b.rotation.y = a; b.rotation.z = k === 3 ? .3 : 0; });
    for (let e = 0; e < 4; e++) boite(4, .16, 1.3, 'bois', 1.9, .5 + e * 1.35, -1.2, g, .05); for (const x of [-.1, 3.9]) boite(.18, 4.7, 1.3, 'bois', x, 2.35, -1.2, g, .05);
    for (let e = 0; e < 3; e++) for (let k = 0; k < 4; k++) boite(.8, .8, .8, cs[e], .5 + k * .94, 1 + e * 1.35, -1.2, g);
    boite(5.4, .35, 1.2, 'nuit', .4, .55, 1.7, g); for (const x of [-1.7, 2.5]) cyl(.2, .2, .5, 'gris', x, .2, 1.7, g);
    for (let k = 0; k < 3; k++) { const b = boite(.72, .72, .72, cs[k], 0, 1.1, 1.7, g); anim.push([1, t => { const f = (t * .16 + k / 3) % 1; b.position.x = -2 + f * 4.8; b.rotation.y = (1 - Math.min(1, f * 1.8)) * 1.2; b.scale.setScalar(Math.min(1, f * 9, (1 - f) * 9) + .001); }]); } }

  // 2. Orange : un objet par projet
  { const g = A[2]; socle(2, 'blanc', 5.3); const o = [...Array(6)].map((_, i) => { const q = new T.Group(); const p = [[-3, -1.2], [0, -2.6], [3, -1.4], [-2.6, 2], [.2, 1.6], [2.9, 2]][i]; q.position.set(p[0], 0, p[1]); g.add(q); q.userData.tap = () => choisirProjet(i); anim.push([2, () => { q.position.y += (saut('projet', i) - q.position.y) * .3; const k = ETAT.projet === i ? 1.18 : 1; q.scale.setScalar(q.scale.x + (k - q.scale.x) * .15); }]); return q; });
    for (const s of [-1, 1]) { const m = cyl(.07, .1, 2.8, 'nuit', s * .32, 1.4, 0, o[0]); m.rotation.z = s * .2; } boite(1.5, .12, .14, 'nuit', 0, 2.1, 0, o[0], .04); boite(1, .12, .14, 'nuit', 0, 2.6, 0, o[0], .04);
    const nuage = new T.Group(); nuage.position.y = 4.1; o[0].add(nuage); [[-.6, 0, .55], [0, .25, .72], [.65, 0, .52]].forEach(q => boule(q[2], 'gris', q[0], q[1], 0, nuage)); const ec = tube([[.1, -.4, .3], [-.2, -.9, .3], [.15, -.95, .3], [-.1, -1.5, .3]], .09, 'jaune', nuage); anim.push([2, t => { nuage.position.x = Math.sin(t * .7) * .25; ec.visible = Math.sin(t * 5) > -.2; }]);
    const nd = [[0, 1.8, 0], [-1, 1, .3], [1, 1.1, .2], [-.6, 2.9, 0], [.8, 2.8, .1], [0, .5, .4]]; nd.forEach((q, k) => { boule(k ? .28 : .45, ['orange', 'bleu', 'vert', 'rose', 'jaune', 'rouge'][k], ...q, o[1]); if (k) tube([nd[0], q.map((v, j) => (v + nd[0][j]) / 2), q], .06, 'nuit', o[1]); });
    cyl(.1, .26, 3, 'blanc', 0, 1.5, 0, o[2]); boule(.26, 'rouge', 0, 3.1, 0, o[2]); const on = [.55, .95, 1.35].map(r => anneau(r, .06, 'rouge', 0, 3.1, 0, o[2])); cyl(.6, .7, .3, 'orange', 0, .15, 0, o[2]); anim.push([2, t => on.forEach((a, k) => a.scale.setScalar(1 + .12 * Math.sin(t * 4 - k)))]);
    boite(1.9, 1.5, .16, 'nuit', 0, 1.2, 0, o[3], .06); [[-.55, 1.5, 'jaune'], [-.55, 1.05, 'rose'], [0, 1.5, 'ciel'], [.55, 1.5, 'vert'], [.55, 1.05, 'vert'], [.55, .72, 'vert']].forEach(q => boite(.42, .3, .1, q[2], q[0], q[1], .12, o[3], .03)); for (const x of [-.7, .7]) cyl(.07, .07, .6, 'bois', x, .3, 0, o[3]);
    boite(1.8, 1.2, .22, 'ciel', 0, 1, 0, o[4], .08); tube([[-.75, 1.42, .16], [0, .95, .2], [.75, 1.42, .16]], .06, 'blanc', o[4]); boite(.62, .52, .3, 'jaune', 0, .72, .26, o[4], .08); anneau(.2, .07, 'nuit', 0, 1, .26, o[4], Math.PI);
    const ec2 = new T.Shape(); ec2.moveTo(0, 1.9); ec2.quadraticCurveTo(.5, 1.7, .85, 1.7); ec2.quadraticCurveTo(.9, .6, 0, 0); ec2.quadraticCurveTo(-.9, .6, -.85, 1.7); ec2.quadraticCurveTo(-.5, 1.7, 0, 1.9); mesh(new T.ExtrudeGeometry(ec2, { depth: .2, bevelSize: .08, bevelThickness: .08, bevelSegments: 3 }), 'vert', 0, .1, 0, o[5]); boite(.18, .8, .16, 'blanc', 0, 1.2, .32, o[5], .05); boite(.7, .18, .16, 'blanc', 0, 1.25, .32, o[5], .05); }

  // 3. Sécurité : la porte et les billes piégées
  { const g = A[3]; socle(3, '#5a62c9'); const X = 1.6;
    for (const z of [-1.15, 1.15]) boite(.8, 3.4, .7, 'jaune', X, 1.4, Z + z, g); boite(1.05, .85, 3.4, 'jaune', X, 3.3, Z, g); const lum = boule(.34, 'vert', X, 4, Z, g);
    const herse = new T.Group(); herse.position.set(X, 0, Z); g.add(herse); for (const z of [-.5, 0, .5]) cyl(.08, .08, 2.6, 'nuit', 0, 1.6, z, herse);
    const mech = [0, 1, 2].map(k => { const q = new T.Group(); boule(.42, 'nuit', 0, 0, 0, q); for (let j = 0; j < 10; j++) { const v = new T.Vector3().setFromSphericalCoords(.48, Math.acos(1 - 2 * (j + .5) / 10), j * 2.4), p = mesh(G('pic', () => new T.ConeGeometry(.11, .3, 8)), 'rouge', v.x, v.y, v.z, q); p.quaternion.setFromUnitVectors(haut, v.clone().normalize()); } scene.add(q); pieges.push(q); return q; });
    const uP = uX(3 * PAS + X - 1, 3), uD = uP - .018, uF = uX(3 * PAS + 4.8, 3); let h = 0, pr = 0;
    anim.push([3, (t, dt) => { h += ((ETAT.controles ? 0 : 1) - h) * .12; herse.position.y = h * 3; lum.material = M(ETAT.controles ? C.vert : C.rouge);
      pr += dt * .16; mech.forEach((q, k) => { const f = (pr + k / 3) % 1; let u, y = 0, s = 1;
        if (ETAT.controles) { u = uD + (uP - uD) * Math.min(1, f / .55); if (f > .55) { const e = (f - .55) / .45; u -= e * .003; y = Math.sin(e * Math.PI * .6) * 2.4 - e * e * 6; s = Math.max(.001, 1 - e * e); } } else { u = uD + (uF - uD) * f; s = Math.min(1, f * 8, (1 - f) * 8) + .001; }
        voie.getPointAt(Math.max(0, u), q.position); q.position.y += y; q.rotation.z = -f * 14; q.scale.setScalar(s); }); }]);
    // chaîne de confiance
    [['jaune', -2.7, 3.7], ['bleu', -.7, 2.9], ['vert', 1.3, 2.1]].forEach(([c, x, y], k) => { const m = cyl(.75, .75, .28, c, x, y, -1.4, g); m.rotation.x = Math.PI / 2; anneau(.5, .07, 'blanc', x, y, -1.22, g); cyl(.1, .14, y, 'blanc', x, y / 2, -1.55, g); if (k < 2) { anneau(.34, .1, 'gris', x + 1, y - .4, -1.4, g).rotation.set(.5, .7, 0); } });
    const rb = new T.Group(); rb.position.set(-2.4, 0, 1.6); g.add(rb); boite(1.7, 1.3, 1.2, 'rose', 0, 1.25, 0, rb, .22); boite(1.2, .5, .9, 'rose', 0, .35, 0, rb, .15); for (const x of [-.38, .38]) boule(.17, 'nuit', x, 1.45, .58, rb); boite(.56, .4, .22, 'jaune', 0, .92, .66, rb, .07); anneau(.17, .055, 'nuit', 0, 1.12, .66, rb, Math.PI); cyl(.05, .05, .5, 'nuit', 0, 2.1, 0, rb); boule(.15, 'jaune', 0, 2.4, 0, rb); anim.push([3, t => rb.rotation.y = Math.sin(t) * .22]); }

  // 4. Studio : six ateliers reliés
  { const g = A[4]; socle(4, 'blanc', 5.3); const pos = k => { const a = Math.PI * (1.12 - k / 5 * 1.24); return [Math.cos(a) * 3.6, -Math.sin(a) * 3 + 1.3]; };
    const o = [...Array(6)].map((_, i) => { const q = new T.Group(), p = pos(i); q.position.set(p[0], 0, p[1]); g.add(q); q.userData.tap = () => choisirEtape(i); boite(1.45, .9, 1.3, ['jaune', 'bleu', 'rouge', 'vert', 'orange', 'nuit'][i], 0, .45, 0, q, .16); anim.push([4, () => { q.position.y += (saut('etape', i) - q.position.y) * .3; const k = ETAT.etape === i ? 1.22 : 1; q.scale.setScalar(q.scale.x + (k - q.scale.x) * .15); }]); return q; });
    boule(.52, 'jaune', 0, 1.75, 0, o[0]); cyl(.24, .2, .4, 'gris', 0, 1.1, 0, o[0]);
    [0, 1, 2].forEach(k => { const f = boite(.9, 1.1, .08, 'blanc', -.12 + k * .13, 1.45 + k * .05, -.2 + k * .2, o[1], .03); f.rotation.z = -.12 + k * .1; }); [1.75, 1.5, 1.25].forEach((y, k) => boite(k > 1 ? .4 : .6, .07, .05, 'nuit', .14, y, .29, o[1], .02));
    boite(1.3, 1.1, .14, 'bois', 0, 1.5, 0, o[2], .05); boite(1.05, .85, .1, 'ciel', 0, 1.5, .08, o[2], .03); boule(.17, 'jaune', .27, 1.7, .13, o[2]); boule(.24, 'vert', -.2, 1.25, .13, o[2]);
    const bob = new T.Group(); bob.position.y = 1.65; o[3].add(bob); const d = cyl(.65, .65, .2, 'nuit', 0, 0, 0, bob); d.rotation.x = Math.PI / 2; for (let k = 0; k < 5; k++) cyl(.15, .15, .24, 'blanc', Math.cos(k * 1.257) * .38, Math.sin(k * 1.257) * .38, 0, bob).rotation.x = Math.PI / 2; anim.push([4, t => bob.rotation.z = -t]);
    const eng = [[0, 1.5, .5, 'blanc'], [.55, 2.05, .3, 'jaune']].map(([x, y, r, c]) => { const e = new T.Group(); e.position.set(x, y, .1); cyl(r * .75, r * .75, .22, c, 0, 0, 0, e).rotation.x = Math.PI / 2; for (let k = 0; k < 8; k++) { const b = boite(r * .34, r * .34, .2, c, Math.cos(k * .785) * r * .85, Math.sin(k * .785) * r * .85, 0, e, .03); b.rotation.z = k * .785; } o[4].add(e); return e; }); anim.push([4, t => { eng[0].rotation.z = t * .8; eng[1].rotation.z = -t * 1.35; }]);
    boite(1, 1.8, .16, 'gris', 0, 1.8, 0, o[5], .07); boite(.82, 1.55, .1, 'rose', 0, 1.8, .07, o[5], .04); boule(.2, 'jaune', .1, 2.15, .13, o[5]); boite(.5, .12, .06, 'blanc', 0, 1.3, .15, o[5], .03);
    for (let k = 0; k < 5; k++) { const a = pos(k), b = pos(k + 1); tube([[a[0], .5, a[1]], [(a[0] + b[0]) / 2, .62, (a[1] + b[1]) / 2], [b[0], .5, b[1]]], .17, 'gris', g); }
    // l'épisode en cours, au centre
    const pl = cyl(1.3, 1.45, .3, 'rose', 0, .15, .9, g), h = new T.Group(); h.position.set(0, .3, .9); g.add(h); perso(h, 'rouge', 1); anim.push([4, t => { h.rotation.y = Math.sin(t * .9) * .6; h.position.y = .3 + Math.abs(Math.sin(t * 2.4)) * .14; }]);
    for (let k = 0; k < 4; k++) { const b = boule(.2, 'jaune', 0, 0, 0, g); anim.push([4, t => { const f = (t * .32 + k * 1.25) % 5, i = Math.floor(f), a = pos(i), c = pos(i + 1), e = f - i; b.position.set(a[0] + (c[0] - a[0]) * e, .78 + Math.sin(e * Math.PI) * .7, a[1] + (c[1] - a[1]) * e); }]); } }
  function perso(p, c, s) { const q = new T.Group(); q.scale.setScalar(s); p.add(q); cyl(.3, .48, .95, c, 0, .5, 0, q); boule(.46, '#e9b48c', 0, 1.35, 0, q); boule(.475, 'nuit', 0, 1.45, -.09, q).scale.set(1, .92, .95); for (const x of [-.15, .15]) boule(.055, 'nuit', x, 1.36, .44, q); for (const x of [-1, 1]) { const b = cyl(.1, .11, .62, c, x * .43, .68, .1, q); b.rotation.z = x * .5; } return q; }

  // 5. Équipe autour du kanban
  { const g = A[5]; socle(5, 'blanc'); boite(6.4, 3.5, .24, 'nuit', 0, 2.8, -1.8, g, .1); for (const x of [-2.6, 2.6]) cyl(.14, .16, 1.4, 'bois', x, .7, -1.8, g); for (const x of [-1.05, 1.05]) boite(.07, 3, .05, 'gris', x, 2.8, -1.64, g, .02);
    [[-2.1, 3.7, 'jaune'], [-2.1, 2.7, 'rose'], [-2.1, 1.7, 'ciel'], [0, 3.7, 'orange'], [2.1, 3.7, 'vert'], [2.1, 2.7, 'vert']].forEach(q => boite(1.5, .74, .14, q[2], q[0], q[1], -1.6, g, .05));
    const v = boite(1.5, .74, .16, 'rouge', 0, 2.4, -1.55, g, .05); anim.push([5, t => { const f = (t * .14) % 1, e = T.MathUtils.smoothstep(f, .2, .4) + T.MathUtils.smoothstep(f, .6, .8); v.position.set(-2.1 + e * 2.1, 2.2 - .5 * Math.sin(e * 1.57), -1.42); v.scale.setScalar(Math.min(1, f * 14, (1 - f) * 14) + .001); }]);
    [['rouge', -3, 1.2], ['bleu', -1, 2.4], ['jaune', 1.1, 2.4], ['vert', 3, 1.2]].forEach(([c, x, z], k) => { const h = new T.Group(); h.position.set(x, 0, z); h.rotation.y = -x * .16; g.add(h); perso(h, c, 1.05); h.userData.tap = () => h.userData.s = performance.now(); anim.push([5, t => { const d = (performance.now() - (h.userData.s || -9e9)) / 1000; h.position.y = d < .8 ? Math.sin(d / .8 * Math.PI) * 1.5 : Math.max(0, Math.sin(t * 2 + k * 1.6)) * .12; }]); }); }

  // 6. Piano sous la bille
  const touches = [];
  { const g = A[6]; socle(6, 'blanc'); for (let k = 0; k < 8; k++) { const t = boite(.98, .5, 3.4, 'blanc', -3.6 + k * 1.03, -.1, Z + .6, g, .07); t.userData = { y: -.1, e: 0, tap: () => { t.userData.e = 1; note(k); } }; touches.push(t); }
    [0, 1, 3, 4, 5].forEach(k => boite(.56, .4, 1.7, 'nuit', -3.08 + k * 1.03, .2, Z - .32, g, .07)); boite(8.9, 1, 4.1, 'nuit', 0, -.95, Z + .55, g, .18); boite(8.9, 1, .6, 'nuit', 0, .05, Z - 1.55, g, .14);
    // cuisine, cinéma, natation
    cyl(1.05, .95, 1.1, 'rouge', -2.8, .75, .4, g); cyl(1.12, 1.12, .16, 'gris', -2.8, 1.36, .4, g); boule(.18, 'nuit', -2.8, 1.56, .4, g); for (const x of [-1.2, 1.2]) anneau(.24, .08, 'nuit', -2.8 + x, .95, .4, g); [0, 1, 2].forEach(k => { const b = boule(.24, 'blanc', -2.8, 2, .4, g); anim.push([6, t => { const f = (t * .35 + k / 3) % 1; b.position.set(-2.8 + Math.sin(f * 6 + k) * .3, 1.7 + f * 2.2, .4); b.scale.setScalar(Math.sin(f * Math.PI) + .001); }]); });
    boite(2.3, 1.5, .24, 'nuit', .3, 1.2, -1.8, g, .08); const cl = new T.Group(); cl.position.set(-.85, 2.05, -1.8); g.add(cl); boite(2.3, .36, .24, 'blanc', 1.15, .12, 0, cl, .06); [0, 1, 2].forEach(k => boite(.28, .37, .27, 'nuit', .45 + k * .68, .12, 0, cl, .03).rotation.z = -.4); anim.push([6, t => cl.rotation.z = Math.max(0, Math.sin(t * 1.6)) * .45]);
    const bain = cyl(1.65, 1.65, .4, 'ciel', 3, .2, .2, g); const bou = anneau(.7, .25, 'orange', 3, .55, .2, g); bou.rotation.x = Math.PI / 2; anim.push([6, t => { bou.position.y = .55 + Math.sin(t * 2) * .07; bou.rotation.y = Math.sin(t * 1.3) * .1; }]); }

  // 7. L'arbre aux idées
  { const g = A[7]; socle(7, 'vert'); tube([[0, 0, 0], [.15, 1.4, .1], [-.15, 2.8, 0], [.1, 4, 0]], .42, 'bois', g); tube([[0, 2.2, 0], [1.2, 3, .3], [2, 4, .4]], .22, 'bois', g); tube([[0, 2.6, 0], [-1.2, 3.4, .2], [-2.1, 4.1, .3]], .22, 'bois', g);
    const cs = ['rouge', 'bleu', 'rose', 'orange', 'blanc', 'rouge', 'ciel', 'rose']; for (let k = 0; k < 22; k++) { const f = Math.acos(1 - 2 * (k + .5) / 22), a = k * 2.4, r = .62 + (k * 7 % 5) * .09, b = boule(+r.toFixed(2), cs[k % 8], Math.cos(a) * Math.sin(f) * 2.7, 5.1 + Math.cos(f) * 1.75, Math.sin(a) * Math.sin(f) * 1.7, g); b.userData.tap = () => b.userData.s = performance.now(); anim.push([7, t => { const d = (performance.now() - (b.userData.s || -9e9)) / 1000; b.scale.setScalar(1 + Math.sin(t * 1.5 + k) * .05 + (d < .6 ? Math.sin(d / .6 * Math.PI) * .6 : 0)); }]); }
    cyl(.85, .7, .8, 'blanc', 0, -.3, Z, g); }

  // --- la bille et la caméra
  const bille = boule(.5, 'rouge', 0, 0, 0, scene); bille.material = new T.MeshStandardMaterial({ color: new T.Color(C.rouge).convertSRGBToLinear(), roughness: .32, bumpMap: grain, bumpScale: .01 });
  const fin = A[7].position; let L = 1, H = 1, haute = true, uA = U[0], sA = 0, der = 0, tcl = -1; const visee = new T.Vector3(), cible = new T.Vector3(), tmp = new T.Vector3(), centre = i => tmp.set(i * PAS, -i * CHUTE + (i === 0 ? 3.6 : i === 7 ? 3.7 : 1.5), i === 6 ? 3.4 : i === 0 ? Z : 1.9);
  function taille() { L = innerWidth; H = innerHeight; haute = L < 800; R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); R.setSize(L, H, false); cam.aspect = L / H; cam.setViewOffset(L, H, haute ? 0 : -L * .17, haute ? H * .235 : 0, L, H); }
  addEventListener('resize', taille); taille();
  // position dans le circuit : arrêt tant que l'étiquette est posée, trajet ensuite
  function lire() { const y = scrollY; for (let i = 0; i < N; i++) { const a = SECTIONS[i].offsetTop, h = SECTIONS[i].offsetHeight, rep = Math.max(1, h - innerHeight); if (i === N - 1 || y < a + h) { const d = y - a; return [i, Math.min(1, Math.max(0, d / rep)), i === N - 1 ? 0 : Math.min(1, Math.max(0, (d - rep) / innerHeight))]; } } return [0, 0, 0]; }
  function image(ms) {
    requestAnimationFrame(image); if (document.hidden || window.PAUSE) { der = ms; return; } const t = calme ? 1.3 : ms / 1000, dt = Math.min(.05, (ms - der) / 1000); der = ms;
    const [i, dw, tr] = lire(), e = tr * tr * (3 - 2 * tr), dep = i === 6 ? P0 + (P1 - P0) * dw : U[i], arr = i === 5 ? P0 : U[Math.min(N - 1, i + 1)], uC = dep + (arr - dep) * e, k = calme ? 1 : 1 - Math.pow(.0012, dt);
    uA += (uC - uA) * k; sA += (i + e - sA) * k;
    voie.getPointAt(Math.min(1, Math.max(0, uA)), bille.position); let sol = 0;
    if (uA > P0 && uA < P1) { const x = bille.position.x - 6 * PAS + 4.115, f = x / 1.03, n = Math.floor(f); sol = Math.abs(Math.sin((f - n) * Math.PI)) * .75; const c = Math.min(7, Math.max(0, n)); if (c !== tcl) { tcl = c; touches[c].userData.e = 1; if (ETAT.son) note(c); } } else tcl = -1;
    bille.position.y += .02 + sol; bille.rotation.z = -uA * 420;
    touches.forEach(q => { q.userData.e *= .9; q.position.y = q.userData.y - q.userData.e * .2; });
    const s0 = Math.floor(sA), fr = sA - s0; A.forEach((g, j) => g.visible = Math.abs(j - sA) < 1.6); pieges.forEach(q => q.visible = Math.abs(3 - sA) < .9);
    anim.forEach(a => { if (Math.abs(a[0] - sA) < .9) a[1](t, calme ? 0 : dt); });
    scene.background.copy(CIEL[s0]).lerp(CIEL[Math.min(N - 1, s0 + 1)], T.MathUtils.smoothstep(fr, .38, .62)); scene.fog.color.copy(scene.background).convertSRGBToLinear();
    const pres = Math.max(0, 1 - Math.min(Math.abs(sA - Math.round(sA)) * 4, 1)); cible.copy(bille.position).lerp(centre(Math.round(sA)), pres * pres * (3 - 2 * pres));
    if (!visee.lengthSq()) visee.copy(cible); visee.lerp(cible, calme ? 1 : 1 - Math.pow(.004, dt));
    const large = haute ? 11.6 : 21, dist = Math.min(74, Math.max(haute ? 32 : 30, large / (2 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect))) * (1 - .1 * (1 - pres));
    const az = .32 + Math.sin(sA * 1.7) * .22, el = .44; cam.position.set(visee.x + Math.sin(az) * Math.cos(el) * dist, visee.y + Math.sin(el) * dist, visee.z + Math.cos(az) * Math.cos(el) * dist); cam.lookAt(visee);
    scene.fog.near = dist + 14; scene.fog.far = dist + 46; soleil.position.set(visee.x - 9, visee.y + 22, visee.z + 13); soleil.target.position.copy(visee);
    [...$('rail').children].forEach((a, j) => a.classList.toggle('la', j === Math.round(sA)));
    R.render(scene, cam);
  }
  requestAnimationFrame(image);

  // toucher les objets
  const ray = new T.Raycaster(), v2 = new T.Vector2();
  addEventListener('click', e => { if (e.target.closest('.carte,header')) return; v2.set(e.clientX / L * 2 - 1, 1 - e.clientY / H * 2); ray.setFromCamera(v2, cam);
    const h = ray.intersectObjects(A.filter(g => g.visible), true)[0]; let o = h && h.object; while (o && !o.userData.tap) o = o.parent; if (o) o.userData.tap(); });
})();
