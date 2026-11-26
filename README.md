# Courses — app de liste de courses (PWA)

Application web installable (Chrome Android / iPhone) pour gérer sa liste de courses :
imprime une feuille avec cases à cocher + QR code, coche au stylo, puis **photographie la feuille** : les articles cochés sont ajoutés à ta liste dans le téléphone.

- Fonctionne hors ligne, aucune donnée envoyée : tout reste dans ton téléphone.
- Un seul fichier `site/index.html` (QR : jsQR + qrcode-generator intégrés).

## Utiliser
Héberge le dossier `site/` en HTTPS (GitHub Pages, Caddy, nginx…), ouvre l'adresse sur le téléphone, puis « Ajouter à l'écran d'accueil ».

Avec GitHub Pages : Settings → Pages → Branch `main`, dossier `/site` (ou copie `site/` à la racine).

## Contenu
- `site/` : l'application
- `impression/liste_courses_A4x4.pdf` : feuille simple 4 listes par A4, 10 colonnes de cases
