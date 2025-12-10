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

## Code

### 1. Home screen

```
Crée un composant HomeScreen dans components/HomeScreen.tsx avec un texte placeholder "Home Screen" centré.
Remplace le contenu de App.tsx pour afficher HomeScreen en plein écran.
Utilise uniwind pour le styling.
```

### 2. Movie content grid

```
Mets à jour HomeScreen pour afficher une grille de films :

**Données :**
- Fetch depuis : https://raw.githubusercontent.com/efahsl/scrap-tv-feed/refs/heads/main/catalog-fullUrls-720p.json
- Structure : { items: [...] } - les films sont dans data.items
- Utilise images.thumbnail_450x253 (pas poster)

**Affichage :**
- Header "Latest Releases" au-dessus de la grille
- Images 16:9 dans un FlatList avec expo-image
- Background sombre (#121212), StatusBar light
- Bordure blanche 4px sur l'élément focusé (web)
- Espacement suffisant entre éléments pour que la bordure ne soit pas clippée

**Responsive :**
- Mobile (native) : liste verticale, images pleine largeur
- Desktop (web) : grille responsive avec numColumns calculé selon la largeur écran

**Interactions :**
- Console.log du film sélectionné au press
- Focus automatique sur le premier élément au chargement (web)
- Navigation clavier avec les flèches (←→↑↓) pour déplacer le focus dans la grille (web)
- tabIndex sur chaque élément pour la navigation au clavier

Utilise Platform.OS === "web" pour détecter la plateforme.
```

### 3. Expo Router

```
Configure expo-router pour ce projet avec une navigation Stack.
HomeScreen doit être la route par défaut (index) et la seule route pour l'instant.
Supprime App.tsx et crée la structure app/ avec _layout.tsx et index.tsx.
Le header de la Stack doit être masqué (headerShown: false).
Déplace l'import global.css et StatusBar dans le root layout.
```

### 4. Composition et refactoring

```
Refactore HomeScreen en appliquant les patterns de composition React :

**Composants à extraire :**
- ScreenContainer : container réutilisable avec le layout commun (bg, padding, flex-1), accepte children et une prop "centered" optionnelle
- LoadingView : compose ScreenContainer avec ActivityIndicator centré
- SectionHeader : composant pour les titres de section (accepte title en prop)
- MovieCard : carte film réutilisable avec forwardRef pour le focus web (props: movie, width, height, isFocused, onPress, onFocus, onBlur, onKeyDown, style)
- MovieGrid : grille web avec ScrollView, gestion du focus et navigation clavier
- MovieList : liste native avec FlatList simple

**Hook à extraire :**
- useMovies : custom hook qui retourne { movies, loading, error } et encapsule toute la logique de fetch

**Objectif :**
- HomeScreen ne doit plus que orchestrer les composants (< 40 lignes)
- Chaque composant a une seule responsabilité
- Pattern children pour la composition (ScreenContainer)
- Séparation claire : présentation (composants) vs logique (hooks)
```

### 5. Details screen

```
Crée un écran DetailsScreen accessible via la navigation Stack quand l'utilisateur appuie sur un film.

**Route :**
- Créer app/movie/[id].tsx comme route dynamique expo-router
- Utiliser useLocalSearchParams() pour récupérer les paramètres

**Composant DetailsScreen :**
- Props : banner (image URL), title, description, videoUrl
- Image de fond plein écran avec poster_16x9 (expo-image)
- Zone de texte en bas avec BlurView (expo-blur, intensity=50, tint="dark")
- LinearGradient par-dessus le blur : transparent en haut → noir en bas (rgba(0,0,0,0.9))
- Le blur+gradient ne couvre que la zone du texte, pas tout l'écran
- Titre et description positionnés en bas de l'écran (blanc sur fond flou)
- Utiliser useSafeAreaInsets() pour le padding bottom (respecter les encoches)
- Deux boutons côte à côte sous la description :
  - "Play" : fond blanc, texte noir
  - "Add to Watchlist" : fond gris (bg-gray-700), texte blanc
  - Les deux boutons loggent un message dans la console au press

**Navigation :**
- Dans _layout.tsx, configurer Stack.Screen pour movie/[id] avec :
  - headerShown: true, headerTransparent: true, headerTitle: ""
  - headerTintColor: "white" pour le bouton back blanc
  - headerBackTitle: "Back"
- HomeScreen garde headerShown: false

**Navigation depuis HomeScreen :**
- Remplacer le console.log par router.push() avec les paramètres du film
- Passer : id, title, description, banner (poster_16x9), videoUrl (sources[0].url)

**Interface Movie à étendre :**
- Ajouter description: string
- Ajouter sources: { type: string; url: string }[]
```

### 6. Navigation Tabs (Mobile) + Sidebar (Web)

```
Ajoute une bottom tab bar sur mobile et une sidebar fixe sur web (compatible Expo Go, sans dépendances natives).

**Pages :**
- Home (grille de films existante)
- Search (placeholder)
- Watchlist (placeholder)

**Structure app/ :**
- Créer un groupe (tabs) avec _layout.tsx, index.tsx, search.tsx, watchlist.tsx
- movie/[id] reste hors du groupe (push par-dessus les tabs)

**Layout (tabs)/_layout.tsx :**
- Utiliser Platform.OS pour switcher entre Tabs (mobile) et Sidebar custom (web)
- Mobile : Tabs avec tabBarStyle backgroundColor #121212, icônes Ionicons (home, search, bookmark)
- Web : WebDrawer wrapper avec Slot pour le contenu

**WebDrawer component :**
- Créer components/WebDrawer.tsx
- Header avec burger menu (icône "menu") qui toggle le drawer
- Drawer animé en slide depuis la gauche (Animated.Value + translateX)
- Overlay semi-transparent qui ferme le drawer au clic
- Bouton close (icône "close") dans le drawer
- Liste de liens avec usePathname() pour highlight actif
- Navigation avec router.push() + fermeture auto du drawer
- Animation 250ms avec Animated.parallel pour slide + overlay

**Root _layout.tsx :**
- Stack.Screen name="(tabs)" au lieu de "index"
- movie/[id] garde sa config header transparent

**Composants placeholder :**
- SearchScreen : texte "Search" centré sur fond #121212
- WatchlistScreen : texte "My Watchlist" centré sur fond #121212

**Note :** Pas de dépendances natives supplémentaires, compatible Expo Go.
```

### 7. Search & Watchlist avec persistance

```
Implémente les features Search et Watchlist avec persistance (compatible Expo Go).

**Storage :**
- Utiliser @react-native-async-storage/async-storage (compatible Expo Go, web + mobile)
- Installer avec : npx expo install @react-native-async-storage/async-storage

**WatchlistContext :**
- Créer contexts/WatchlistContext.tsx avec un Provider + hook useWatchlist()
- État partagé : watchlist (Movie[]), loading (boolean)
- Fonctions : addToWatchlist, removeFromWatchlist, isInWatchlist, toggleWatchlist
- Persistance automatique dans AsyncStorage (clé "watchlist")
- Wrapper l'app avec WatchlistProvider dans _layout.tsx

**SearchScreen :**
- TextInput avec icône search (Ionicons) et bouton clear
- Filtrage en temps réel par titre OU description (case-insensitive, useMemo)
- FlatList avec thumbnail (120x68) + titre + description (2 lignes max)
- États vides : "Search for movies..." (pas de query) / "No movies found" (aucun résultat)
- Navigation vers movie/[id] au tap avec tous les params (id, banner, thumbnail, title, description, videoUrl)

**WatchlistScreen :**
- Header "My Watchlist" + compteur de films
- FlatList même layout que SearchScreen
- Bouton suppression (trash rouge) sur chaque item
- État vide : "Your watchlist is empty"

**DetailsScreen :**
- Modifier handlePlay pour naviguer vers video/[id]
- Connecter le bouton Watchlist au context useWatchlist()
- Toggle visuel : "Watchlist" (gris, icône bookmark-outline) ↔ "In Watchlist" (vert, icône checkmark)
- Passer thumbnail dans les params de navigation (pour reconstruire l'objet Movie)

**Navigation params à ajouter partout :**
- thumbnail: movie.images.thumbnail_450x253 (en plus de banner)
```
