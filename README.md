# BordeauxJS Meetup

Application React Native créée avec Expo pour le meetup BordeauxJS.

## Prérequis

- Node.js
- Yarn 4.x

## Initialisation du projet

### 1. Création du projet Expo

https://docs.expo.dev/get-started/create-a-project/

```bash
yarn create expo-app bordeauxjs-meetup --template
```

Template sélectionné : **Blank (TypeScript)**

### 3. Installation des dépendances

```bash
yarn install
```

### 4. Ouverture dans l'éditeur

```bash
cd bordeauxjs-meetup
cursor .
```

### 5. Installation d'Expo MCP

Documentation : https://docs.expo.dev/eas/ai/mcp/

**Prérequis :**

- Un compte Expo avec un plan EAS payant
- Un projet Expo avec SDK 54 et la dernière version du package `expo`
- Un outil IA supportant les serveurs MCP distants (Claude Code, Cursor, VS Code, etc.)

```bash
npx expo install expo-mcp --dev
```

> **WARNING** : Lancer le Metro bundler avec la variable d'environnement :
>
> ```bash
> EXPO_UNSTABLE_MCP_SERVER=1 npx expo start
> ```

### 6. Génération des fichiers AGENTS.md / CLAUDE.md

Ces fichiers fournissent le contexte du projet aux agents IA (Claude Code, Cursor, etc.).

**Prompt à utiliser dans Claude Code :**

```
Génère un fichier AGENTS.md et CLAUDE.md pour ce projet Expo en utilisant Expo MCP
```

### 7. Configuration pour le Web

```bash
npx expo install react-dom react-native-web
```

### 8. Installation et configuration de Uniwind

Documentation : https://docs.uniwind.dev/

Uniwind permet d'utiliser des classes Tailwind CSS dans React Native.

**Prompt à utiliser dans Claude Code :**

```
Installe et configure Uniwind pour ce projet Expo en suivant la documentation https://docs.uniwind.dev/llms-full.txt
```

**Installation manuelle :**

```bash
yarn add uniwind tailwindcss
```

Créer `metro.config.js` :

```js
const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withUniwindConfig(config, {
  cssEntryFile: "./global.css",
  dtsFile: "./uniwind-types.d.ts",
});
```

Créer `global.css` à la racine :

```css
@import "tailwindcss";
@import "uniwind";
```

Importer le CSS dans votre app :

```tsx
import "./global.css";
```

> **IMPORTANT** : Redémarrer Metro avec `EXPO_UNSTABLE_MCP_SERVER=1 npx expo start --clear` après configuration.

## Lancer le projet

```bash
# Android
yarn android

# iOS
yarn ios

# Web
yarn web
```
