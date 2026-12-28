# La Brioche Masquée — site personnel

Version initiale · décembre 2026

Catalogue bilingue (FR/EN), mode sombre par défaut, thème clair, recherche, catégories et fiches des projets. Site statique, sans dépendance, serveur applicatif, compte utilisateur, mesure d'audience ou paiement.

## 1. Consulter le site avant publication

Décompresser l'archive, ouvrir le Terminal dans le dossier contenant `index.html`, puis saisir :

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvrir http://127.0.0.1:8000 dans Safari ou Chrome. Arrêter le serveur avec Ctrl+C dans le Terminal. Le serveur local n'est utilisé que pour la prévisualisation : GitHub Pages hébergera ensuite ces fichiers sans serveur à administrer.

Ne pas ouvrir directement index.html par double-clic : certains navigateurs bloquent la lecture de fichiers JSON via file://.

## 2. Publier sur GitHub Pages (après validation)

1. Dans GitHub, créer un dépôt **public** nommé `BriocheMasquee.github.io` sous le compte `BriocheMasquee`. Si ce dépôt existe déjà, ne rien écraser : vérifier son contenu avant toute modification.
2. Sur GitHub, charger le **contenu** du dossier décompressé à la racine du dépôt (pas le dossier parent). Vérifier que `index.html`, `assets/`, `data/` et le fichier vide `.nojekyll` sont présents. Si le fichier caché n'a pas été envoyé par le navigateur, le créer directement dans GitHub.
3. Valider le commit sur la branche principale (`main`).
4. Dans **Settings → Pages**, sélectionner **Deploy from a branch**, puis `main` et `/ (root)`. Enregistrer.
5. Une fois le déploiement terminé, l'adresse prévue est https://briochemasquee.github.io/ (elle n'est pas encore publiée). Vérifier le résultat, y compris le thème, FR/EN et les liens.

Aucun nouvel abonnement n'est requis pour GitHub Pages avec un dépôt public sur GitHub Free. Tous les fichiers du dépôt public seront accessibles : ne jamais y placer de jeton, mot de passe, données privées ou documents non destinés à la diffusion.

Documentation officielle :
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 3. Maintenir le catalogue

```text
index.html             Structure de la page
assets/css/site.css    Présentation, thèmes et adaptation aux écrans
assets/js/site.js      Interactions et textes de l'interface FR/EN
assets/images/         Logo et illustrations
data/catalogue.json    Les huit projets et leurs traductions
data/site.json         Configuration du serveur Discord
.nojekyll              Désactive le traitement Jekyll
README.md              Ce guide
```

Pour ajouter un projet, modifier uniquement `data/catalogue.json` et ajouter son illustration dans `assets/images/`. Dupliquer une fiche existante et donner à sa clé et à son champ `id` le même identifiant unique (sans espaces). Ne pas modifier le nom des champs.

Champs principaux :
- `cat` : Logiciels, VTT ou JDR.
- `platform` : EncounterPlus ou Alchemy pour les VTT actuelles. Pour ajouter une nouvelle plateforme, ajouter également l'option correspondante au filtre dans index.html.
- `title`, `tag`, `stage`, `type`, `summary`, `text`, `alt` : textes en français.
- `image` : chemin relatif de l'illustration, par exemple assets/images/mon-projet.jpg.
- `languages` : codes de langues confirmées, par exemple ["FR","EN"]. Utiliser [] si non vérifiées.
- `langNote` : précision facultative.
- `features` : liste facultative des fonctions.
- `extra`, `version`, `license` : précisions facultatives.
- `links` : liste de paires ["Intitulé", "https://..."] ; [] pour un projet sans ressource publique.
- `en` : équivalents anglais des champs textuels, notamment title, summary, text, tag, stage, type, alt, links et éventuellement features, extra, langNote, version, license.

Attention à la syntaxe JSON : guillemets doubles, pas de virgule après le dernier élément. Les images actuelles ont un format horizontal et reprennent la palette ardoise, orange, or et crème. Pour les nouvelles illustrations, viser une largeur de 960 px environ et un fichier JPEG/WebP de moins de 350 Ko.

Les langues non confirmées sont volontairement signalées comme telles. Aucune nouvelle ressource n'a été ajoutée au catalogue validé. Les captures réelles de Campagnol ne sont pas incluses dans cette version.

## 4. Activer Discord

Dans `data/site.json`, remplacer le champ vide `discordUrl` par une invitation publique valide, par exemple une URL commençant par https://discord.gg/. Le bouton Discord devient automatiquement cliquable. Tant que le champ est vide, il reste indiqué « À venir ».

## 5. Mettre à jour après publication

Modifier les fichiers concernés dans GitHub (ou travailler sur une copie locale du dépôt), puis valider les changements par un commit sur la branche de publication. GitHub Pages redéploie le site. Ne pas modifier le code lorsque seul le catalogue évolue.
