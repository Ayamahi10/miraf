# MIRAF — تطبيق تفاعلي للبرنامج الجزائري

## Installation

```bash
npm install
npm run dev
```

L'app sera disponible sur http://localhost:5173

## Avant de lancer

1. Place ton logo MIRAF (PNG) dans `public/logo.png`.
2. Pour le chatbot IA (`مستشار التوجيه الآلي`) :
   - Crée un fichier `.env` à la racine avec `ANTHROPIC_API_KEY=ta_clé`
   - Déploie sur Vercel (la fonction `api/guidance.js` sera automatiquement
     reconnue), ou adapte-la à ton propre serveur (Express, etc.)
   - En local sans backend, le chatbot affichera un message d'erreur — c'est normal.

## Structure

- `src/theme.js` — couleurs, styles, et les 3 niveaux d'éducation (LEVELS)
- `src/hooks/useSpeak.js` — synthèse vocale arabe
- `src/components/ui.jsx` — composants réutilisables (carte, champ, header)
- `src/screens/` — tous les écrans, regroupés par thème
- `src/App.jsx` — routage principal (splash → niveaux → inscription → connexion → espace)

## Build pour production

```bash
npm run build
```
