# BiblioApp

Une application web pour explorer des millions de livres grâce à l'API OpenLibrary.

## 📸 Captures d'écran

### Page d'accueil
![Accueil](screenshots/Acceuil.png)

### Page d'acceuil
![Accueil](screenshots/Livres.png)

### Recherche
![Recherche](screenshots/search.png)

### Drawer détail
![Drawer](screenshots/drawer.png)

### Favoris
![Favoris](screenshots/favoris.png)

##  Fonctionnalités

-  Recherche de livres par titre, auteur ou ISBN
-  Panneau de détail latéral (drawer) au clic sur un livre
-  Système de favoris persistant
-  Livres tendances du jour

##  Stack technique

| Outil | Rôle |
|---|---|
| React 19 + TypeScript | Framework UI |
| Vite | Bundler |
| Tailwind CSS v4 | Styles |
| Axios | Appels API |
| TanStack Query | Cache et gestion des données |
| React Router | Navigation |
| Lucide React | Icônes |
| React Hot Toast | Notifications |

##  API utilisée

[OpenLibrary API](https://openlibrary.org/developers) — API gratuite et open source pour explorer des millions de livres.

##  Installation

```bash
git clone https://github.com/TonUsername/openlibrary.git
cd openlibrary
pnpm install
pnpm dev
```

##  Structure du projet

src/
├── api/          # Appels Axios vers OpenLibrary
├── components/   # Composants réutilisables (BookCard, BookDrawer...)
├── context/      # Contexte global (Favoris)
└── pages/        # Pages (Home, Search, Favoris)

