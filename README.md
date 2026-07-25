# Portfolio — Kenn Kikwanza

Site one-page statique (HTML/CSS/JS pur, sans dépendance backend) présentant le profil Data Analyst / Network Engineer de Kenn Kikwanza, avec le dashboard interactif du projet Congo Top Moderne intégré en démo live.

## Fichiers

- `index.html` — structure et contenu de la page portfolio
- `styles.css` — direction design (palette "Réseau de signal", typographie, responsive)
- `script.js` — comportements légers (header sticky, année du footer)
- `favicon.svg` — favicon monogramme "KK"
- `_Kenn_.jpeg` — photo utilisée en hero
- `dashboard.html` — dashboard interactif réel du projet Congo Top Moderne (KPI, segmentation RFM, recommandations), embarqué en direct dans l'étude de cas via iframe et accessible en plein écran
- `Kenn_Kikwanza_CV.pdf` — CV repositionné autour du profil data/réseaux, avec section "Projet phare" reprenant les chiffres du portfolio ; téléchargeable depuis le hero et la section contact

## Déployer sur GitHub Pages

1. Crée un dépôt GitHub (ex. `portfolio`) et pousse-y ce dossier :
   ```bash
   git init
   git add .
   git commit -m "Portfolio initial"
   git branch -M main
   git remote add origin https://github.com/kanengejakenn-spec/NOM-DU-DEPOT.git
   git push -u origin main
   ```
2. Sur GitHub : **Settings → Pages**.
3. Dans **Build and deployment**, choisis **Source: Deploy from a branch**, puis branche `main` et dossier `/ (root)`.
4. Le site sera disponible à l'adresse `https://kanengejakenn-spec.github.io/NOM-DU-DEPOT/` après quelques minutes.
5. Mets à jour la balise `<meta property="og:url">` dans `index.html` avec cette URL finale (pour un aperçu propre sur LinkedIn).

## Informations encore à fournir

- **Lien GitHub réel du projet Congo Top Moderne** — actuellement en placeholder ("Code source — lien à venir") dans la section étude de cas. Le dashboard lui-même est déjà intégré et fonctionnel ; seul le dépôt du code source Python/pipeline manque.
- **URL LinkedIn confirmée** — actuellement affichée comme "lien à confirmer" plutôt qu'un lien factice.
- Confirmer que la photo `_Kenn_.jpeg` (actuellement utilisée en hero, recadrée et atténuée en arrière-plan) convient, ou en fournir une autre.
- Une fois le site déployé, ajouter l'URL réelle du portfolio dans `Kenn_Kikwanza_CV.pdf` (actuellement "mon portfolio en ligne" sans lien cliquable) — régénérer le PDF depuis son fichier source si besoin de le modifier.
