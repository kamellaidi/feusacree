# Audit du portfolio et choix de refonte

Public : clients qui veulent un devis, recruteurs qui veulent évaluer un profil.
Méthode : lecture du code, captures ordinateur (1440 px) et iPhone 13, axe-core, analyse statique d'accessibilité, build de production. Aucun utilisateur réel n'a été observé, et les positions Google n'ont pas été mesurées.

## Ce qui bloquait

| Gravité | Constat | Skill | Correction |
|---|---|---|---|
| Critique | L'adresse canonique désignait `kamellaidi.github.io`, alors que le site est sur `kamellaidi.vercel.app` | seo-audit | Adresse corrigée partout |
| Critique | La langue suivait le navigateur : un robot en anglais voyait la page anglaise à l'adresse française | seo-audit | Français par défaut, anglais sur `/?lng=en` |
| Critique | 5 projets montraient des captures de code corrompues (`color:#ce9178">` visible) sous l'onglet « Interface » | design-everyday-things | Images retirées, vrai code affiché |
| Critique | Les cartes de projet étaient des `<div>` : impossibles à ouvrir au clavier | a11y-check | Vrais boutons, fenêtre `<dialog>` native |
| Majeure | Aucune action sur le premier écran : il fallait défiler tout le site pour trouver le contact | ux-heuristics, steve-jobs | La première question du devis est la page d'accueil |
| Majeure | Le menu disparaissait après un écran de défilement | ux-heuristics | En-tête toujours présent, avec « Demander un devis » |
| Majeure | L'image de partage déclarée (`og-image.jpg`) n'existait pas | seo-audit | Image créée |
| Majeure | Liens du menu à 3,1:1 à 4,2:1 de contraste (minimum 4,5:1) | a11y-check | Palette refaite |
| Majeure | Vidéo de 2,2 Mo et captures jusqu'à 1,4 Mo | impeccable | Vidéo de 0,3 Mo, captures en WebP (135 Ko au plus) |
| Moyenne | Texte de 13 à 14 px sur téléphone, tout centré dans les cartes | web-typography, refactoring-ui | 17 px, aligné à gauche |
| Moyenne | Tout était une carte identique, qui se soulevait au survol même sans être cliquable | refactoring-ui, microinteractions | Seuls les éléments cliquables réagissent |
| Moyenne | Boutons sous 44 px | ios-hig-design | 44 px au minimum partout |
| Moyenne | Pas d'état « envoi en cours », erreur sans solution | microinteractions | Champs vérifiés un par un, réponses conservées, copie de secours |

## Ce qui a été coupé (steve-jobs-design-review)

- Les trois paragraphes d'introduction, remplacés par une phrase.
- La page Contact, qui ferait doublon avec le devis.
- L'oiseau animé, le menu plein écran, les pastilles de technologies.

## Direction visuelle (frontend-design, top-design, impeccable)

Une seule idée forte : **le feu prend à mesure que la demande se remplit**. C'est le feu d'origine, recadré, inversé pour vivre sur un fond clair. Il mesure une vraie progression et s'embrase à l'envoi. Tout le reste est calme. L'animation respecte le réglage « réduire les animations » et peut être mise en pause.

Polices : Young Serif (titres) et Schibsted Grotesk (texte), hébergées avec le site, sans appel à Google.

## Hypothèses à tester (lean-ux)

Les seuils sont des propositions à fixer avant de commencer.

| Hypothèse | Test le plus simple | Validée si |
|---|---|---|
| Un client comprend en 5 secondes qu'il peut demander un devis ici | Montrer l'accueil 5 secondes à 5 personnes, puis demander « que peut-on faire ici ? » | 4 sur 5 citent le devis |
| Des choix prédéfinis font aller plus loin qu'un formulaire vide | Observer 5 personnes de la première question à l'envoi | 4 sur 5 terminent sans aide |
| La première lecture donne confiance | Demander « qu'est-ce que ce panneau vous apprend ? » | 3 sur 5 citent un point utile |
| L'estimation ne fait pas fuir | Montrer le parcours à 5 personnes et noter qui s'arrête au prix | 4 sur 5 vont au formulaire |
| Les recruteurs trouvent leur chemin | Donner la consigne « proposez-lui un poste » à 3 recruteurs | 3 sur 3 y arrivent en moins d'une minute |

## Ce qu'il reste à faire

- Ajouter un CV à télécharger et, si possible, un témoignage client.
- Faire un essai avec VoiceOver et sur un vrai iPhone.
- Si le référencement devient un objectif : une page par service et un rendu HTML au build (le contenu dépend encore de JavaScript).

## Deuxième passe : critique à la Steve Jobs

Version jugée : celle en ligne avant cette refonte.

**Verdict : pas fini (4/10).** Trois des sept points de contrôle passent : rien n'avait été retiré du catalogue, et les états secondaires n'étaient pas au niveau.

**La seule chose à réussir :** qu'un dirigeant se dise « il a compris mon métier » avant de cliquer.

**Promesse tenue ?** Non. « Un clic, une demande de devis » parle du formulaire, pas du client.

**À couper**
- Sept projets sur neuf : des exercices jamais utilisés, qui affaiblissaient les vrais.
- Toutes les captures, les extraits de code et leur visionneuse.
- « Je recrute » au milieu des besoins clients : c'est devenu un lien à part.

**À corriger, par ordre d'importance**
1. Le bouton Précédent du navigateur quittait le site en plein devis. Chaque question est maintenant une étape de l'historique.
2. L'expérience professionnelle était un paragraphe de sigles. Elle devient six problèmes de client, chacun avec ce qui a été fait.
3. Les projets se regardaient. Ils s'essaient : quatre démos utilisables.
4. Sur ordinateur, la moitié droite était vide. La première démo l'occupe.
5. L'IA n'existait nulle part dans l'offre. Elle a son besoin et ses questions, dont celle des données confiées.

**L'arrière du meuble**
- Une phrase commençant par « J'ai » était comprise comme une demande d'IA : corrigé et testé.
- Après l'envoi, Précédent ramène à un accueil propre, pas à une demande déjà partie.

**Règle pour les démos :** données fictives, aucun écran ni dossier d'un employeur, et la démo de Sévée dit qu'elle n'appelle pas l'IA.

## Troisième passe : parler à tout le monde

- Aucun employeur ni logiciel de niche n'est nommé : on parle de secteur (BTP, contrôle technique) et de besoin (BI, extraction de données).
- Le devis affiche une fourchette de prix, calculée par `src/quote/prices.js`. La question du budget disparaît.
- Les mots-clés sont surlignés (`**mot**` dans les textes).
- Les retours clients décrivent des missions réelles. Une citation ne s'ajoute qu'avec les mots et l'accord du client ; aucun avis n'est inventé.
