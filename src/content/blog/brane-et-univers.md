---
title: "Vivons-nous à la surface d'une bulle ? L'univers-brane en deux graphiques"
description: "Expansion, 11 dimensions, branes : ce qui est établi, ce qui est spéculatif, et deux graphiques interactifs à manipuler."
date: 2026-12-29
tags: [cosmologie, visualisation]
---

On lit parfois que notre univers serait la surface d'une sphère en expansion, plongée dans un espace à 11 dimensions. Cette image réunit en fait plusieurs idées distinctes, dont certaines sont solidement établies et d'autres encore spéculatives. Cet article les démêle, puis propose deux graphiques interactifs, code compris.

## Trois idées à ne pas confondre

### L'univers comme surface de sphère

C'est l'analogie du ballon qu'on gonfle : les galaxies sont des points sur la surface et s'éloignent toutes les unes des autres, sans qu'aucune soit au centre.

En version rigoureuse, notre espace à 3 dimensions serait une « 3-sphère ». La relativité générale décrit sa courbure de l'intérieur, sans avoir besoin d'un « dehors ». Les observations du fond diffus cosmologique indiquent un univers plat ou quasi plat : si c'est une sphère, elle est immense par rapport à la partie que nous observons.

### Les 11 dimensions

Ce nombre vient de la théorie M, qui prolonge la théorie des cordes : 10 dimensions d'espace et 1 de temps. Les 7 dimensions d'espace supplémentaires seraient enroulées à une échelle minuscule, ou plus grandes mais inaccessibles pour nous.

### Vivre sur une membrane

En cosmologie branaire, notre univers est une « brane », une membrane à 3 dimensions d'espace plongée dans un espace plus vaste, le « bulk ». La matière et la lumière y sont confinées. La gravité, elle, peut s'étendre dans le bulk, ce qui pourrait expliquer sa faiblesse.

Dans certaines variantes, comme le modèle de la « bulle sombre », notre univers est la paroi d'une bulle en expansion dans un espace-temps à 5 dimensions. C'est la version la plus proche de l'image de départ.

## Graphique 1 : la brane en coupe

Notre univers est réduit à un cercle, et le plan qui l'entoure représente le bulk. Le curseur fait grandir le cercle : toutes les distances entre galaxies augmentent en même temps. Le centre de la bulle n'appartient pas à notre univers.

<iframe src="/brane-2d.html" title="Univers-brane en coupe" width="100%" height="560" style="border:0" loading="lazy"></iframe>

<details>
<summary>Voir le code de <code>brane-2d.html</code></summary>

```html
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Univers-brane en coupe</title>
<style>
  :root { color-scheme: light dark; --fond: #ffffff; --texte: #1f1f1d; --discret: #5f5e5a; }
  @media (prefers-color-scheme: dark) {
    :root { --fond: #1b1b1a; --texte: #f1efe8; --discret: #b4b2a9; }
  }
  body { margin: 0 auto; padding: 16px; max-width: 720px; background: var(--fond); color: var(--texte); font-family: system-ui, sans-serif; }
  svg { display: block; width: 100%; height: auto; }
  svg text { fill: var(--discret); font-size: 13px; }
  .reglage { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 8px 0 16px; font-size: 14px; }
  .reglage input { flex: 1; min-width: 160px; }
  .legende { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 8px 20px; margin: 0; padding: 0; list-style: none; color: var(--discret); font-size: 14px; }
  .legende li { display: flex; align-items: center; gap: 8px; }
  .anneau { width: 10px; height: 10px; border: 2px solid #1D9E75; border-radius: 50%; }
  .point { width: 10px; height: 10px; margin: 0 2px; background: #EF9F27; border-radius: 50%; }
  .trait { width: 14px; height: 4px; background: #EF9F27; border-radius: 2px; }
  .tirets { width: 14px; border-top: 2px dashed #7F77DD; }
</style>
</head>
<body>
<svg viewBox="0 0 680 400" role="img" aria-label="Un cercle en expansion représente notre univers. Les galaxies et la lumière restent sur le cercle, la gravité s'échappe vers l'extérieur.">
  <defs>
    <marker id="fleche" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#7F77DD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <text x="40" y="30">Bulk : dimensions supplémentaires</text>
  <circle id="brane" cx="340" cy="215" r="110" fill="#1D9E75" fill-opacity="0.08" stroke="#1D9E75" stroke-width="2"/>
  <path id="lumiere" fill="none" stroke="#EF9F27" stroke-width="4" stroke-linecap="round"/>
  <line id="gravite1" stroke="#7F77DD" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#fleche)"/>
  <line id="gravite2" stroke="#7F77DD" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#fleche)"/>
  <g id="galaxies"></g>
</svg>

<div class="reglage">
  <label for="temps">Temps</label>
  <input type="range" id="temps" min="80" max="160" step="1" value="110">
  <span>Facteur d'échelle <strong id="echelle"></strong></span>
</div>

<ul class="legende">
  <li><span class="anneau"></span>Brane : notre univers à 3 dimensions</li>
  <li><span class="point"></span>Galaxies, collées à la brane</li>
  <li><span class="trait"></span>Lumière : elle ne quitte jamais la brane</li>
  <li><span class="tirets"></span>Gravité : elle peut fuir dans le bulk</li>
</ul>

<script>
(function () {
  const CX = 340, CY = 215, R_MIN = 80;
  const angles = [20, 65, 110, 155, 200, 245, 290, 335];
  const $ = id => document.getElementById(id);

  const points = angles.map(() => {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('r', 5);
    c.setAttribute('fill', '#EF9F27');
    $('galaxies').appendChild(c);
    return c;
  });

  function position(r, degres) {
    const a = degres * Math.PI / 180;
    return [(CX + r * Math.cos(a)).toFixed(1), (CY - r * Math.sin(a)).toFixed(1)];
  }

  function dessiner(r) {
    $('brane').setAttribute('r', r);

    angles.forEach((degres, i) => {
      const [x, y] = position(r, degres);
      points[i].setAttribute('cx', x);
      points[i].setAttribute('cy', y);
    });

    const debut = position(r, 20), fin = position(r, 335);
    $('lumiere').setAttribute('d', `M${debut.join(' ')} A${r} ${r} 0 0 1 ${fin.join(' ')}`);

    [['gravite1', 155], ['gravite2', 200]].forEach(([id, degres]) => {
      const [x1, y1] = position(r + 8, degres);
      const [x2, y2] = position(r + 48, degres);
      Object.entries({ x1, y1, x2, y2 }).forEach(([k, v]) => $(id).setAttribute(k, v));
    });

    $('echelle').textContent = '×' + (r / R_MIN).toFixed(2).replace('.', ',');
  }

  $('temps').addEventListener('input', e => dessiner(Number(e.target.value)));
  dessiner(Number($('temps').value));
})();
</script>
</body>
</html>
```

</details>

## Graphique 2 : du Big Bang à aujourd'hui en 3D

Cette fois, la surface de la sphère représente notre univers entier. Le bouton de lecture déroule l'histoire cosmique, et la sphère tourne à la souris ou au doigt.

| Époque | Repère de temps | Ce qui se passe |
|---|---|---|
| Inflation | Environ 10⁻³² seconde | L'espace gonfle de façon fulgurante |
| Plasma opaque | Jusqu'à 380 000 ans | La lumière ne peut pas circuler librement |
| Âges sombres | Jusqu'à environ 200 millions d'années | L'univers est transparent, mais sans étoiles |
| Premières étoiles et galaxies | Jusqu'à environ 1 milliard d'années | La gravité rassemble la matière |
| Expansion ralentie | Jusqu'à environ 8 milliards d'années | La matière freine l'expansion |
| Expansion accélérée | Jusqu'à 13,8 milliards d'années | L'énergie noire prend le dessus |

Le graphique charge la bibliothèque Three.js depuis un CDN et demande donc une connexion internet.

<iframe src="/big-bang-3d.html" title="Du Big Bang à aujourd'hui en 3D" width="100%" height="660" style="border:0" loading="lazy"></iframe>

<details>
<summary>Voir le code de <code>big-bang-3d.html</code></summary>

```html
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Du Big Bang à aujourd'hui</title>
<style>
  :root { color-scheme: light dark; --fond: #ffffff; --texte: #1f1f1d; --discret: #5f5e5a; }
  @media (prefers-color-scheme: dark) {
    :root { --fond: #1b1b1a; --texte: #f1efe8; --discret: #b4b2a9; }
  }
  body { margin: 0 auto; padding: 16px; max-width: 720px; background: var(--fond); color: var(--texte); font-family: system-ui, sans-serif; }
  .entete { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 4px 16px; }
  #epoque { font-size: 18px; font-weight: 600; }
  #age, #description, .reglage, .legende { color: var(--discret); font-size: 14px; }
  #description { min-height: 42px; margin: 4px 0 0; }
  #scene { width: 100%; height: 400px; cursor: grab; touch-action: none; }
  .reglage { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
  .reglage input { flex: 1; min-width: 140px; }
  #lecture { min-width: 84px; padding: 6px 12px; font: inherit; cursor: pointer; }
  .legende { display: flex; flex-wrap: wrap; gap: 8px 20px; margin: 14px 0 0; padding: 0; list-style: none; }
  .legende li { display: flex; align-items: center; gap: 8px; }
  .legende span { width: 10px; height: 10px; border-radius: 50%; }
</style>
</head>
<body>
<div class="entete">
  <span id="epoque"></span>
  <span id="age"></span>
</div>
<p id="description"></p>
<div id="scene" role="img" aria-label="Sphère en expansion représentant notre univers, du Big Bang à aujourd'hui"></div>

<div class="reglage">
  <button id="lecture" type="button">Lecture</button>
  <span>Big Bang</span>
  <input type="range" id="temps" min="0" max="100" step="0.25" value="0" aria-label="Temps cosmique">
  <span>Aujourd'hui</span>
</div>

<ul class="legende">
  <li><span style="background:#D85A30"></span>Plasma opaque</li>
  <li><span style="border:2px solid #1D9E75"></span>Brane transparente (notre univers)</li>
  <li><span style="background:#EF9F27"></span>Galaxies</li>
</ul>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
(function () {
  const $ = id => document.getElementById(id);

  // a, b : positions sur le curseur ; y0, y1 : âge en années ;
  // r0, r1 : rayon affiché ; e : allure de la croissance
  const epoques = [
    { a: 0, b: 8, r0: 0.03, r1: 0.45, e: 0.5, nom: "Inflation",
      texte: "L'espace gonfle de façon exponentielle en une fraction de seconde." },
    { a: 8, b: 25, y0: 3e-8, y1: 3.8e5, r0: 0.45, r1: 0.6, e: 1, nom: "Plasma opaque",
      texte: "Univers brûlant et dense : la lumière ne peut pas circuler." },
    { a: 25, b: 40, y0: 3.8e5, y1: 2e8, r0: 0.6, r1: 0.9, e: 1, nom: "Âges sombres",
      texte: "L'univers devient transparent et libère le fond diffus cosmologique, mais aucune étoile ne brille encore." },
    { a: 40, b: 55, y0: 2e8, y1: 1e9, r0: 0.9, r1: 1.2, e: 1, nom: "Premières étoiles et galaxies",
      texte: "La gravité rassemble la matière : les premières galaxies s'allument." },
    { a: 55, b: 80, y0: 1e9, y1: 8e9, r0: 1.2, r1: 1.8, e: 0.7, nom: "Expansion ralentie",
      texte: "Les galaxies se multiplient, la matière freine l'expansion." },
    { a: 80, b: 100, y0: 8e9, y1: 1.38e10, r0: 1.8, r1: 2.5, e: 1.6, nom: "Expansion accélérée",
      texte: "L'énergie noire prend le dessus : l'expansion accélère jusqu'à aujourd'hui." }
  ];

  const borner = x => Math.max(0, Math.min(1, x));

  function formaterAge(annees) {
    const s = annees * 3.156e7;
    if (s < 60) return Math.max(1, Math.round(s)) + ' s';
    if (s < 3600) return Math.round(s / 60) + ' min';
    if (s < 86400) return Math.round(s / 3600) + ' h';
    if (annees < 1) return Math.round(annees * 365) + ' jours';
    if (annees < 1e6) {
      const pas = Math.max(1, Math.pow(10, Math.floor(Math.log10(annees)) - 1));
      const n = Math.round(annees / pas) * pas;
      return n.toLocaleString('fr-FR') + (n > 1 ? ' ans' : ' an');
    }
    if (annees < 9.995e8) {
      const m = Math.round(annees / 1e6);
      return m + (m > 1 ? ' millions' : ' million') + " d'années";
    }
    const g = annees / 1e9;
    return g.toFixed(1).replace('.', ',') + (g >= 2 ? ' milliards' : ' milliard') + " d'années";
  }

  // Scène
  const HAUTEUR = 400, boite = $('scene');
  const rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  rendu.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  boite.appendChild(rendu.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);

  function redimensionner() {
    const largeur = boite.clientWidth || 680;
    rendu.setSize(largeur, HAUTEUR);
    camera.aspect = largeur / HAUTEUR;
    // Recule la caméra sur écran étroit pour garder la sphère entière
    camera.position.z = 7.5 * Math.max(1, 1 / camera.aspect);
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', redimensionner);
  redimensionner();

  const univers = new THREE.Group();
  univers.rotation.x = 0.35;
  scene.add(univers);

  const surface = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 20),
    new THREE.MeshBasicMaterial({ color: 0xD85A30, transparent: true, opacity: 0.9, depthWrite: false })
  );
  const grille = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.SphereGeometry(1, 18, 12)),
    new THREE.LineBasicMaterial({ color: 0x1D9E75, transparent: true, opacity: 0 })
  );

  // Galaxies réparties uniformément sur la sphère
  const NB = 420, coords = new Float32Array(NB * 3);
  for (let i = 0; i < NB; i++) {
    const u = Math.random() * 2 - 1, phi = Math.random() * 2 * Math.PI, q = Math.sqrt(1 - u * u);
    coords.set([q * Math.cos(phi), u, q * Math.sin(phi)], i * 3);
  }
  const geoGalaxies = new THREE.BufferGeometry();
  geoGalaxies.setAttribute('position', new THREE.BufferAttribute(coords, 3));
  const galaxies = new THREE.Points(geoGalaxies,
    new THREE.PointsMaterial({ color: 0xEF9F27, size: 0.07, transparent: true, opacity: 0, depthWrite: false }));

  univers.add(surface, grille, galaxies);

  const chaud = new THREE.Color(0xD85A30), froid = new THREE.Color(0x1D9E75);

  function afficher(v) {
    const ep = epoques.find(x => v <= x.b) || epoques[epoques.length - 1];
    const f = borner((v - ep.a) / (ep.b - ep.a));
    univers.scale.setScalar(ep.r0 + (ep.r1 - ep.r0) * Math.pow(f, ep.e));

    // Passage du plasma opaque à l'univers transparent
    const k = borner((v - 23) / 4);
    surface.material.color.copy(chaud).lerp(froid, k);
    surface.material.opacity = 0.9 - 0.78 * k;
    grille.material.opacity = 0.4 * k;
    galaxies.material.opacity = borner((v - 40) / 15);

    let age;
    if (v <= 0) age = 'Big Bang';
    else if (!ep.y0) age = 'environ 10⁻³² seconde';
    else {
      age = formaterAge(ep.y0 * Math.pow(ep.y1 / ep.y0, f));
      if (v >= 100) age += " (aujourd'hui)";
    }
    $('epoque').textContent = ep.nom;
    $('description').textContent = ep.texte;
    $('age').textContent = age;
  }

  // Commandes
  const curseur = $('temps');
  let enLecture = false, position = 0;

  function lire(actif) {
    enLecture = actif;
    $('lecture').textContent = actif ? 'Pause' : 'Lecture';
  }
  $('lecture').addEventListener('click', () => {
    if (!enLecture && position >= 100) position = 0;
    lire(!enLecture);
  });
  curseur.addEventListener('input', () => {
    lire(false);
    position = Number(curseur.value);
    afficher(position);
  });

  let glisse = false, px = 0, py = 0;
  boite.addEventListener('pointerdown', e => {
    glisse = true; px = e.clientX; py = e.clientY;
    boite.style.cursor = 'grabbing';
    boite.setPointerCapture(e.pointerId);
  });
  boite.addEventListener('pointermove', e => {
    if (!glisse) return;
    univers.rotation.y += (e.clientX - px) * 0.01;
    univers.rotation.x = Math.max(-1.4, Math.min(1.4, univers.rotation.x + (e.clientY - py) * 0.01));
    px = e.clientX; py = e.clientY;
  });
  const relacher = () => { glisse = false; boite.style.cursor = 'grab'; };
  boite.addEventListener('pointerup', relacher);
  boite.addEventListener('pointercancel', relacher);

  // Animation : environ 27 s du Big Bang à aujourd'hui
  const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let precedent = performance.now();
  function boucle(maintenant) {
    requestAnimationFrame(boucle);
    const dt = Math.max(0, Math.min(0.1, (maintenant - precedent) / 1000));
    precedent = maintenant;
    if (enLecture) {
      position = Math.min(100, position + dt * 3.75);
      curseur.value = position;
      afficher(position);
      if (position >= 100) lire(false);
    }
    if (!glisse && !calme) univers.rotation.y += dt * 0.18;
    rendu.render(scene, camera);
  }
  afficher(0);
  requestAnimationFrame(boucle);
})();
</script>
</body>
</html>
```

</details>

## Ce que ces graphiques simplifient

- **Des dimensions manquent.** Le cercle a 1 dimension et la surface de la sphère en a 2, alors que notre espace en a 3.
- **Les échelles sont faussées.** Les 380 000 premières années occupent un quart du curseur, mais seulement 0,003 % de l'histoire de l'univers. Les tailles sont tout aussi symboliques.
- **La forme sphérique est un choix.** Beaucoup de modèles utilisent des branes plates ou infinies, elles aussi compatibles avec un univers observé comme plat.

## Établi ou spéculatif ?

| Idée | Statut |
|---|---|
| Expansion de l'univers | Solidement établie |
| Chronologie depuis le plasma primordial | Bien établie par le modèle cosmologique standard |
| Inflation | Largement acceptée, mécanisme encore inconnu |
| Accélération de l'expansion | Bien étayée, nature de l'énergie noire inconnue |
| 11 dimensions, théorie M | Spéculatif, sans confirmation expérimentale |
| Univers-brane | Spéculatif, sans confirmation expérimentale |

## Pour aller plus loin

- L. Randall et R. Sundrum, « Large Mass Hierarchy from a Small Extra Dimension », *Physical Review Letters*, 1999.
- L. Randall et R. Sundrum, « An Alternative to Compactification », *Physical Review Letters*, 1999.
- S. Banerjee, U. Danielsson, G. Dibitetto, S. Giri et M. Schillo, « Emergent de Sitter Cosmology from Decaying Anti-de Sitter Space », *Physical Review Letters*, 2018.
- Collaboration Planck, « Planck 2018 results. VI. Cosmological parameters », *Astronomy & Astrophysics*, 2020.
