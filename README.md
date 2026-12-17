# Launcher Purple Premium

PWA locale pour iPhone, conçue avec HTML, CSS et JavaScript sans backend ni compte.

## Contenu
- Lanceur de 6 emplacements (YouTube, ChatGPT et TikTok préconfigurés).
- Catalogue intégré organisé par catégories.
- Favoris automatiques basés sur les applications présentes dans le Launcher.
- Remplacement immédiat et échange automatique si l'application est déjà présente.
- Sauvegarde locale automatique dans `localStorage`.
- Mise en cache hors ligne via Service Worker.
- Interface sombre OLED avec accents violets.

## Installation
1. Héberger le dossier sur un site HTTPS (par exemple GitHub Pages).
2. Ouvrir l'adresse dans Safari sur l'iPhone.
3. Utiliser **Partager → Sur l'écran d'accueil**.
4. Ouvrir l'icône installée.

## Limites iOS importantes
- Une PWA ne peut pas lire la liste des applications installées sur l'iPhone.
- Le catalogue est une sélection intégrée et ses liens ouvrent les sites web. iOS peut parfois proposer l'application correspondante, mais une PWA ne peut pas garantir l'ouverture directe de toutes les apps natives.
- Ce projet est une PWA plein écran, pas un widget natif iOS de l'écran d'accueil. Un vrai widget nécessite une application native utilisant WidgetKit.
- La sauvegarde automatique est locale au navigateur/PWA sur cet appareil. Elle ne synchronise pas les données avec iCloud ou un autre appareil.

## Modifier le catalogue
Modifier le tableau `CATALOG` au début de `app.js`, puis redéployer le dossier.
