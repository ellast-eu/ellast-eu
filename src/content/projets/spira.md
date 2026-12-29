---
title: Spira
summary: "Une langue construite pour converser avec une IA autrement qu'en phrases : des concepts pondérés, dessinés en traits autour d'un cercle."
repo: Spira-Language
demo: /demos/spira.html
status: actif
stack: [HTML, JavaScript, SVG]
order: 30
---

## L'idée

Un modèle de langage « pense » en vecteurs : une idée y tient d'un bloc, avec toutes ses nuances superposées. Spira essaie d'en donner une forme qu'un humain peut lire et écrire. Chaque message est un cercle, chaque concept un trait autour de ce cercle, et chaque réponse pousse comme une tige depuis le trait exact qu'elle reprend.

Trois inspirations :

- le **neuralese**, la façon dont les réseaux de neurones représentent une pensée ;
- les **spirales Nomai** d'*Outer Wilds*, une conversation qui se ramifie ;
- les **logogrammes heptapodes** de *Premier Contact*, une pensée écrite d'un seul geste circulaire.

Le critère de réussite : exprimer plus d'information en Spira qu'en texte.

## La grammaire en bref

- La **direction** du trait donne le concept (Intention en haut, Pensée à droite, Ressenti en bas, Monde à gauche), et son **extrémité** la variante : 24 directions × 6 marques, soit 144 concepts.
- La **longueur** et l'**épaisseur** donnent l'intensité ; un trait tourné vers l'intérieur nie le concept, un pointillé le rend incertain.
- Le **centre** du cercle porte le sujet (je, tu, nous), un **demi-arc** le temps, une **courbe** entre deux traits un lien logique (vers, mais, car).

## L'Atelier des glyphes

La démo est l'Atelier des glyphes : on y compose un message à la souris ou au clavier, on lit les réponses et on « rebondit » sur un trait ancien. Ici, l'IA est **simulée** : elle reprend ton concept principal, ce qui suffit pour s'entraîner à écrire et à lire. Avec Claude branché, ce sont de vraies réponses en Spira.

Au clavier : clique sur le cercle de composition, puis `←` `→` pour changer de direction, `↑` `↓` pour l'intensité, `Espace` pour placer le concept et `Ctrl` + `Entrée` pour envoyer.

Projet expérimental : la langue évolue au fil de son usage. La grammaire complète est dans le dépôt.
