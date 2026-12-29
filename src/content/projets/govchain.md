---
title: Govchain
summary: "Un réseau de gouvernance citoyenne : délibérer, proposer des solutions et décider ensemble au jugement majoritaire, avec une trace de chaque acte."
repo: Govchain
status: actif
stack: [Node.js, Express, EJS]
order: 40
---

## Le projet

Govchain part d'une question : comment un groupe peut-il décider ensemble de façon structurée, transparente et vérifiable, sans dépendre d'une autorité centrale ? Le projet a commencé par un **livre blanc** (vision, piliers, formes de gouvernance) et un **dossier technique** (faisabilité, architecture pair-à-pair, certification des citoyens), tous deux dans le dépôt.

L'étude de faisabilité a tranché : le noyau, délibération, jugement majoritaire et formes de gouvernance, est constructible dès maintenant. La décentralisation complète et l'identité globale sont un horizon plus lointain. D'où un premier **banc d'essai** pour valider l'usage avant l'infrastructure.

## Le banc d'essai en images

Ces captures viennent du MVP lancé en local, avec une gouvernance et des membres fictifs.

<figure>
  <img src="/projets/govchain/deliberation.webp" alt="Page d'un constat : la délibération à gauche, avec des contributions typées, et les solutions proposées à droite." width="1600" height="1305" loading="lazy" />
  <figcaption>Un constat en délibération. Chaque contribution est typée (proposition, demande, déclaration, accord), et au moins deux solutions concurrentes sont nécessaires avant de voter.</figcaption>
</figure>

<figure>
  <img src="/projets/govchain/vote.webp" alt="Bulletin de vote : pour chaque solution, une mention de « À rejeter » à « Excellent »." width="1600" height="1014" loading="lazy" />
  <figcaption>Le bulletin au jugement majoritaire : chaque membre attribue une mention à chaque solution, au lieu de n'en choisir qu'une.</figcaption>
</figure>

<figure>
  <img src="/projets/govchain/resultat.webp" alt="Résultat du vote : trois solutions classées avec leur mention majoritaire, la première est retenue." width="1600" height="918" loading="lazy" />
  <figcaption>Le dépouillement : les solutions sont classées par mention médiane, avec départage. La solution de tête est retenue.</figcaption>
</figure>

<figure>
  <img src="/projets/govchain/journal.webp" alt="Journal des décisions avec la date, le constat et la solution retenue." width="1600" height="501" loading="lazy" />
  <figcaption>Le journal des décisions, la mémoire de la gouvernance.</figcaption>
</figure>

## Comment c'est fait

- **Cœur événementiel append-only** : chaque acte (contribution, bulletin, décision) est un événement immuable écrit dans un journal. L'état courant est reconstruit à partir de ces événements, ce qui préparera une migration vers une architecture pair-à-pair (Holochain).
- **Moteur de jugement majoritaire** : une fonction pure, couverte par des tests.
- **Accès par invitation** : lien signé et session par cookie, sans mot de passe.

Limites assumées de la v0.1 : centralisé, deux formes de gouvernance sur huit, pas encore de modules économiques. Les points ouverts sont suivis dans le dépôt.
