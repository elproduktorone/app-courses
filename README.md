# Courses — app de liste de courses (PWA)

Application web installable (Chrome Android / iPhone) pour gérer sa liste de courses :
imprime une feuille avec cases à cocher + QR code, coche au stylo, puis **photographie la feuille** : les articles cochés sont ajoutés à ta liste dans le téléphone.

- Fonctionne hors ligne, aucune donnée envoyée : tout reste dans ton téléphone.
- Un seul fichier `site/index.html` (QR : jsQR + qrcode-generator intégrés).

## Utiliser
Héberge le dossier `site/` en HTTPS (GitHub Pages, Caddy, nginx…), ouvre l'adresse sur le téléphone, puis « Ajouter à l'écran d'accueil ».

Avec GitHub Pages : Settings → Pages → Branch `main`, dossier `/site` (ou copie `site/` à la racine).

## Essayer l'app
Ouvre **https://courses.62-77-157-118.sslip.io** sur ton téléphone (Chrome), puis menu ⋮ → « Installer l'application ». Tes listes restent dans ton téléphone : rien n'est envoyé au serveur.

## Hébergement
L'app est déployée avec Coolify sur un VPS (build pack Static, dossier de base `/site`). Chaque envoi sur la branche `main` déclenche un redéploiement automatique (webhook GitHub → Coolify).

## Contenu
- `site/` : l'application
