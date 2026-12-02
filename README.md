# Site de Boutiko

Landing page statique (HTML/CSS/JS, sans build) publiée avec **GitHub Pages**.

- Adresse : https://time-store-2.github.io/boutiko/
- Dépôt : `time-store-2/boutiko`, **public** (GitHub Pages gratuit ne marche que sur un dépôt public).
- Le code de l'application reste dans le dépôt privé `time-store-2/edami`.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html`, `styles.css`, `main.js` | La page |
| `confidentialite.html`, `conditions.html` | Pages légales (liées depuis la page et à donner à Chariow) |
| `version.json` | Dernière version de l'APK. **L'application le lit** pour proposer les mises à jour |
| `img/` | Icônes, image de partage `og.png`, captures `screen-*.png` |
| `.nojekyll` | Demande à GitHub Pages de servir les fichiers tels quels |

## Réglages à remplir

En haut de `main.js` :

```js
const CONFIG = {
  whatsapp: "228XXXXXXXX",            // numéro support, sans + ni espaces
  buy: { month: "https://…", quarter: "https://…", year: "https://…" }, // liens Chariow
};
```

Tant qu'une valeur est vide, le bouton affiche « bientôt disponible » au lieu d'un lien cassé.

## Première mise en ligne

1. Sur GitHub, créer le dépôt **public** `time-store-2/boutiko`, vide.
2. Pousser ce dossier sur la branche `main`.
3. Dépôt → **Settings → Pages** → Source : *Deploy from a branch* → `main` / `/ (root)` → Save.
4. Une à deux minutes plus tard, le site est en ligne à l'adresse ci-dessus.

## Publier une version de l'APK

L'APK n'est **pas** dans le dépôt git (trop lourd). Il est joint à une *Release* GitHub :

1. Dépôt → **Releases → Draft a new release**.
2. Tag : `v1.0.0` (même numéro que `version` dans `version.json`).
3. Joindre le fichier sous le nom exact **`boutiko.apk`** (le lien
   `…/releases/latest/download/boutiko.apk` pointe toujours vers la dernière release).
4. Facultatif : joindre aussi `boutiko-arm64.apk` (21 Mo) et `boutiko-arm32.apk` (19 Mo), plus légers.
5. Publier la release, **puis** mettre à jour `version.json` (`version`, `build`, `notes`)
   et le pousser. Les téléphones verront la mise à jour dans les 24 h.

> ⚠️ Mettre à jour `version.json` *après* la release, sinon l'app proposerait un lien vers un fichier qui n'existe pas encore.
> ⚠️ Toujours signer avec la clé de `~/.boutiko/` : sinon Android refuse d'installer par-dessus.

## Tester en local

```sh
python3 -m http.server 8765
# puis ouvrir http://127.0.0.1:8765
```
