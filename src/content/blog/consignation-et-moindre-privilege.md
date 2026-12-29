---
title: "Ce que la consignation électrique m'a appris sur le moindre privilège"
description: "Séparer, condamner, identifier, vérifier, mettre à la terre : ce qu'une procédure de sécurité électrique dit de la gestion des droits en informatique."
date: 2026-12-29
tags: [méthode, sécurité]
---

Sur un réseau HTA, on ne touche jamais un ouvrage parce qu'on « pense » qu'il est hors tension. On le **sépare**, on le **condamne**, on l'**identifie**, on **vérifie l'absence de tension**, puis on le **met à la terre et en court-circuit**. Toujours dans cet ordre, quel que soit le niveau d'expérience.

En informatique, on entend pourtant souvent « normalement, ce compte est désactivé » ou « a priori, ce port est fermé ». Sur un chantier électrique, ce « normalement » suffirait à tout arrêter.

Venant des réseaux HTA/BT et me formant à la cybersécurité, j'ai fini par lire le moindre privilège à travers la consignation. Les deux partent de la même idée : la sécurité repose sur un état que l'on a construit, puis prouvé, et non sur la confiance.

## Le parallèle

| Consignation électrique | Système d'information |
| --- | --- |
| Séparer l'ouvrage de ses sources | Segmenter le réseau, isoler la machine |
| Condamner l'organe de coupure | Retirer les droits, verrouiller le compte |
| Identifier l'ouvrage | Savoir exactement sur quoi on agit |
| Vérifier l'absence de tension | Tester : la porte est-elle vraiment fermée ? |
| Mettre à la terre et en court-circuit | Faire en sorte qu'une erreur reste sans conséquence |

## 1. Séparer : couper toutes les sources

Séparer un ouvrage, c'est l'isoler de **toutes** ses sources d'alimentation possibles. Le piège n'est pas la source principale, que tout le monde connaît. C'est l'autre : le bouclage, le groupe électrogène, la production raccordée en aval.

Un système d'information a aussi ses retours de tension : un VPN de prestataire jamais fermé, une interface d'administration exposée « le temps d'un test », une seconde carte réseau oubliée. Avant de déclarer une machine isolée, il faut faire l'inventaire de ce qui peut l'atteindre.

```bash
# Quels services écoutent, et sur quelles interfaces ?
sudo ss -tulpn

# Par quelles interfaces cette machine est-elle joignable ?
ip -brief address
```

Un service qui écoute sur `0.0.0.0` alors qu'il ne sert qu'en local est une source qu'on a oublié de séparer.

## 2. Condamner : empêcher la remise sous tension

Ouvrir un organe de coupure ne suffit pas, puisque quelqu'un peut le refermer. La condamnation le maintient en position ouverte et signale qu'il ne doit pas être manœuvré.

L'équivalent informatique est le retrait effectif des droits, et il réserve une surprise classique :

```bash
# Verrouille le mot de passe... et seulement le mot de passe
sudo usermod -L alice
```

Après cette commande, `alice` peut encore se connecter si une clé SSH est en place. L'organe est ouvert, mais pas condamné. Pour fermer le compte lui-même, il faut le faire expirer, puis couper les sessions en cours :

```bash
# Fait expirer le compte, quel que soit le mode d'authentification
sudo usermod -L --expiredate 1 alice

# Ferme les sessions déjà ouvertes
sudo loginctl terminate-user alice
```

Restent les accès qui ne passent pas par ce compte : jetons d'API, comptes applicatifs, mots de passe partagés. Chacun est un organe de coupure à part entière.

## 3. Identifier : être sûr d'être au bon endroit

Une consignation parfaite sur le mauvais câble ne protège personne. Il faut donc s'assurer que l'ouvrage sur lequel on va travailler est bien celui que l'on a séparé.

C'est l'étape la plus facile à négliger devant un terminal, où la production et la préproduction ont exactement la même tête :

```bash
# Où suis-je, et sous quelle identité ?
hostname -f && whoami
```

L'identification concerne aussi les droits. Un compte `svc_backup2` dont plus personne ne connaît l'usage est un câble sans étiquette. On ne peut pas lui appliquer le moindre privilège, puisqu'on ignore de quoi il a besoin.

## 4. Vérifier : ne pas croire, mesurer

C'est l'étape qui m'a le plus marquée. La vérification d'absence de tension, ou VAT, se fait après la séparation et la condamnation, **alors même qu'on a toutes les raisons de croire que l'ouvrage est hors tension**. Elle ne traduit pas un manque de confiance envers les collègues : elle part du principe qu'un schéma peut être faux et qu'une manœuvre peut avoir échoué.

Côté système, relire la configuration revient à relire le schéma. Vérifier, c'est tester l'accès :

```bash
# Quels comptes ont encore un shell sur cette machine ?
awk -F: '$7 !~ /(nologin|false)$/ {print $1, $7}' /etc/passwd

# Que peut réellement faire alice avec sudo ?
sudo -l -U alice

# Reste-t-il des clés SSH autorisées quelque part ?
sudo find / -xdev -name "authorized_keys*" 2>/dev/null
```

### Vérifier aussi le vérificateur

On contrôle le bon fonctionnement du détecteur de tension **avant et après** la mesure. Un appareil en panne n'indique rien, et « rien » ressemble beaucoup à « pas de tension ».

Un scan qui ne trouve aucun port ouvert pose le même problème. Le port est-il fermé, ou le test a-t-il échoué ? Un témoin positif permet de trancher :

```bash
nc -zv -w 3 serveur-temoin 443   # doit répondre : mon test fonctionne
nc -zv -w 3 serveur-isole 22     # doit échouer : l'accès est fermé
nc -zv -w 3 serveur-temoin 443   # doit répondre : mon test fonctionne toujours
```

Le même réflexe vaut pour une alerte de supervision qui ne s'est jamais déclenchée. Soit tout va bien, soit elle est cassée, et seul un test permet de le savoir.

## 5. Mettre à la terre : prévoir que tout le reste échoue

L'ouvrage est séparé, condamné, identifié, vérifié. On pourrait s'arrêter là, mais on le met à la terre et en court-circuit, au cas où la tension reviendrait malgré tout : fausse manœuvre, induction, source inconnue.

C'est la défense en profondeur : on suppose que les barrières précédentes peuvent céder, et on limite les conséquences. En informatique, cela prend plusieurs formes :

- un pare-feu qui refuse tout par défaut, pour qu'un service lancé par erreur reste injoignable ;
- des droits temporaires qui expirent seuls, pour qu'un oubli se corrige sans intervention ;
- des sauvegardes hors ligne, pour qu'une compromission ne soit pas définitive ;
- une journalisation exploitée, pour qu'un retour de tension se voie.

```bash
# Tracer toute modification du fichier sudoers
sudo auditctl -a always,exit -F path=/etc/sudoers -F perm=wa -F key=sudoers
```

La journalisation seule ne remplace pas une mise à la terre : elle raconte l'incident, elle ne l'amortit pas.

## La déconsignation, l'étape qu'on oublie

Une consignation a une fin. On s'assure que les travaux sont terminés et que les personnes se sont retirées, on dépose les protections, puis on remet en service. Chaque étape a un responsable identifié et laisse une trace.

Les droits informatiques, eux, ont surtout un début. On ouvre un accès pour un projet, le projet se termine, l'accès reste. Quelques années plus tard, le compte d'une personne qui a changé trois fois de poste cumule les droits des trois.

Pour chaque droit accordé, trois questions devraient donc avoir une réponse : **qui l'a demandé, pour quoi faire, et jusqu'à quand ?**

## Les limites du parallèle

L'analogie a ses limites, et les connaître évite de lui faire dire n'importe quoi.

- **L'électricité n'a pas d'intention.** Elle suit les lois de la physique. Un attaquant observe, contourne et revient par un autre chemin.
- **Une absence de tension se mesure, une absence de faille ne se prouve pas.** Un test dit que cet accès est fermé, pas qu'ils le sont tous.
- **Une consignation est temporaire, le moindre privilège est permanent.** L'une protège un chantier, l'autre doit suivre un système qui change chaque semaine.

Ce dernier point est sans doute le plus exigeant : il faut refaire la VAT régulièrement, sans chantier pour nous le rappeler.

## Ce que j'en retiens

La consignation ne suppose pas que les gens sont incompétents. Elle suppose que tout le monde peut se tromper, y compris les plus expérimentés, et elle fait en sorte que l'erreur d'une personne ne suffise pas à provoquer l'accident.

Le moindre privilège dit la même chose. Retirer un droit inutile à un administrateur ne met pas en cause sa compétence. Cela lui évite, le jour où son compte est compromis ou sa commande mal tapée, d'être le seul rempart.

Alors, la prochaine fois que quelqu'un dit « normalement, c'est fermé », la bonne réponse tient en une question : **est-ce qu'on a vérifié ?**
