# Interface Mandataire (Module A)

Une interface web React + TypeScript pour la gestion de mandats d'investigation numérique. Ce module permet aux mandataires (juges, chefs d'entreprise, particuliers) de créer, suivre et gérer des mandats d'investigation de manière sécurisée et traçable.

## Fonctionnalités

### Fonctionnalités Principales (MVP)
- **Création de mandat** : Formulaire pour saisir le type de cas, description et priorité
- **Visualisation des experts** : Affichage automatique des 3 meilleurs experts proposés
- **Téléchargement PDF** : Génération et téléchargement du mandat au format PDF
- **Tableau de bord** : Liste des mandats avec statuts et navigation
- **Suivi en temps réel** : Mise à jour des statuts et progression

### Fonctionnalités Avancées
- **Historique complet** : Recherche et filtrage des mandats
- **Notifications** : Alertes sur les changements de statut
- **Responsive Design** : Interface adaptée mobile et tablette
- **Sécurité** : Authentification JWT et traçabilité complète

## Technologies Utilisées

- **Frontend** : React 19 + TypeScript
- **Routing** : React Router DOM
- **Styling** : Tailwind CSS
- **API** : Axios pour les appels REST
- **Build** : Vite
- **Linting** : ESLint

## Architecture

```
src/
├── components/          # Composants React
│   ├── Dashboard.tsx    # Tableau de bord des mandats
│   ├── CreateMandate.tsx # Formulaire de création
│   └── MandateDetails.tsx # Détails et experts
├── types.ts            # Interfaces TypeScript
├── api.ts              # Services API
├── App.tsx             # Application principale
└── index.css           # Styles globaux (Tailwind)
```

## Installation

1. **Cloner le repository**
   ```bash
   git clone <repository-url>
   cd mandataire-ui
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configuration de l'API**
   - Modifier `src/api.ts` pour pointer vers l'URL de l'API backend (par défaut : http://localhost:8000)

4. **Lancer en développement**
   ```bash
   npm run dev
   ```
   L'application sera disponible sur http://localhost:5173

5. **Build pour production**
   ```bash
   npm run build
   ```

## Utilisation

### Créer un Mandat
1. Accéder à la page d'accueil
2. Cliquer sur "Créer un mandat"
3. Remplir le formulaire :
   - Type de cas (fraude bancaire, intrusion réseau, malware, autre)
   - Description détaillée
   - Priorité (haute, normale, basse)
4. Soumettre le formulaire

### Consulter les Experts
Après création, les 3 meilleurs experts sont automatiquement proposés avec :
- Nom et prénom
- Compétences
- Score et justification

### Télécharger le PDF
- Dans les détails du mandat, cliquer sur "Télécharger le PDF du Mandat"
- Le fichier PDF est généré et téléchargé automatiquement

## API Endpoints

L'interface communique avec l'API backend via les endpoints suivants :

- `POST /api/v1/cases` : Créer un nouveau mandat
- `GET /api/v1/cases` : Récupérer la liste des mandats
- `GET /api/v1/cases/{case_id}` : Détails d'un mandat
- `GET /api/v1/cases/{case_id}/experts` : Experts proposés
- `GET /api/v1/cases/{case_id}/mandate.pdf` : Téléchargement PDF

## Sécurité

- Authentification via JWT (à implémenter)
- Traçabilité complète des actions
- Validation des données côté client
- Gestion des erreurs et états de chargement

## Développement

### Scripts Disponibles
- `npm run dev` : Serveur de développement
- `npm run build` : Build de production
- `npm run lint` : Linting du code
- `npm run preview` : Prévisualisation du build

### Structure des Données

#### Mandat (Case)
```typescript
interface Case {
  case_id: string;
  case_type: string;
  description: string;
  priority: 'haute' | 'normale' | 'basse';
  mandataire: Mandataire;
  status: 'en_attente' | 'en_cours' | 'termine';
  created_at: string;
  updated_at: string;
}
```

#### Expert
```typescript
interface Expert {
  nom: string;
  prenom: string;
  competences: string[];
  score: string;
  justification: string;
}
```

## Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -am 'Ajout nouvelle fonctionnalité'`)
4. Push la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Créer une Pull Request

## Licence

Ce projet est sous licence [MIT](LICENSE).

## Contact

Pour toute question ou support, contacter l'équipe de développement.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
