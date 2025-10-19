# Portfolio Lucie Thiebault

Un portfolio moderne et performant pour Lucie Thiebault, Community Manager et Créatrice de Contenu Vidéo.

## 🚀 Technologies Utilisées

- **React 18** - Framework JavaScript moderne
- **Vite** - Outil de build ultra-rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **React Router** - Navigation entre les pages

## 🎨 Design

- **Couleurs principales** : 
  - Primary: #9907EF (Violet)
  - Secondary: #5deF07 (Vert)
  - Background: Blanc
- **Typographie** : Inter (Google Fonts)
- **Responsive Design** : Optimisé pour tous les écrans

## 📱 Pages

### Pages Principales
- **Accueil** (`/`) - Présentation de Lucie et aperçu des services
- **Projets** (`/projets`) - Portfolio avec sections Community Management et Créations Vidéo
- **Contact** (`/contact`) - Formulaire de contact et informations

### Pages Légales (Conformité France)
- **Mentions Légales** (`/mentions-legales`)
- **Politique de Confidentialité** (`/politique-confidentialite`)
- **Conditions Générales de Vente** (`/cgv`)

## 🎬 Fonctionnalités

### Page Projets
- **Section Community Management** : Présentation de 2 comptes gérés avec métriques
- **Section Créations Vidéo** :
  - Intégration Canva pour les vidéos verticales
  - Showreel horizontal
  - Galerie de vidéos

### Page Contact
- Formulaire de contact fonctionnel
- Liens vers réseaux sociaux (Instagram, LinkedIn)
- Informations de contact (email, téléphone)

## 🚀 Installation et Lancement

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn

### Installation
```bash
npm install
```

### Développement
```bash
npm run dev
```
Le site sera accessible sur `http://localhost:3000`

### Production
```bash
npm run build
npm run preview
```

## 📁 Structure du Projet

```
src/
├── components/
│   ├── Header.jsx          # Navigation principale
│   └── Footer.jsx          # Pied de page avec liens légaux
├── pages/
│   ├── Home.jsx            # Page d'accueil
│   ├── Projects.jsx        # Page projets
│   ├── Contact.jsx         # Page contact
│   ├── MentionsLegales.jsx # Mentions légales
│   ├── PolitiqueConfidentialite.jsx # Politique de confidentialité
│   └── CGV.jsx             # Conditions générales de vente
├── App.jsx                 # Composant principal avec routing
├── main.jsx               # Point d'entrée
└── index.css              # Styles Tailwind
```

## 🎯 Optimisations Performance

- **Code Splitting** : Chargement optimisé des composants
- **Lazy Loading** : Chargement différé des ressources
- **Minification** : Code optimisé pour la production
- **Cache Strategy** : Gestion intelligente du cache
- **Responsive Images** : Images optimisées par taille d'écran

## 🔧 Personnalisation

### Couleurs
Modifiez les couleurs dans `tailwind.config.js` :
```javascript
colors: {
  primary: '#9907EF',    // Violet principal
  secondary: '#5deF07',  // Vert secondaire
}
```

### Contenu
- Modifiez les textes directement dans les composants
- Ajoutez vos propres images dans le dossier `public/`
- Mettez à jour les liens sociaux dans `Footer.jsx` et `Contact.jsx`

## 📞 Contact

Pour toute question ou personnalisation :
- Email : lucie.thiebault@email.com
- Téléphone : +33 1 23 45 67 89

---

*Développé avec ❤️ pour Lucie Thiebault*
