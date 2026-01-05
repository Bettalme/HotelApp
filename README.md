# 🏨 Application de Gestion Hôtelière

Une application mobile moderne et riche en fonctionnalités pour la réservation d'hôtels, construite avec React Native et Expo, intégrant Firebase pour la gestion des données en temps réel.

## 📱 Fonctionnalités

### Fonctionnalités Principales
- **🔐 Authentification** : Authentification sécurisée par email/mot de passe avec Firebase Auth
- **🏠 Tableau de Bord** : Chambres en vedette avec filtrage par catégorie (Tous, Suite, Villa, Penthouse, Standard)
- **🔍 Exploration des Chambres** : Parcourir toutes les chambres disponibles avec recherche en temps réel
- **📋 Détails des Chambres** : Informations complètes avec images, équipements et tarifs
- **📅 Système de Réservation** : Sélection de dates, nombre d'invités et confirmation instantanée
- **📜 Historique des Réservations** : Consulter et gérer les réservations passées et à venir
- **👤 Profil Utilisateur** : Voir et modifier les informations de profil avec déconnexion

### Points Forts UI/UX
- ✨ Animations fluides et micro-interactions
- 📱 Design responsive pour téléphones et tablettes
- 🎨 Design premium avec palette Bleu Profond & Or
- 🔄 Fonctionnalité pull-to-refresh
- 📌 En-tête fixe avec recherche et filtres
- ⚡ États de chargement et gestion des erreurs
- 🎯 Cibles tactiles minimum de 44x44 pour l'accessibilité

## 🛠️ Stack Technique

- **Framework** : React Native avec Expo SDK 54
- **Langage** : TypeScript
- **Navigation** : React Navigation (Stack & Bottom Tabs)
- **Backend** : Firebase (Authentication & Firestore)
- **Gestion d'État** : React Context API
- **Composants UI** : Composants personnalisés avec Expo Vector Icons
- **Sélecteur de Date** : @react-native-community/datetimepicker
- **Stockage** : AsyncStorage pour la persistance de l'authentification

## 📁 Structure du Projet

```
HotelApp/
├── src/
│   ├── components/          # Composants UI réutilisables
│   │   └── RoomCard.tsx    # Composant de carte de chambre animé
│   ├── config/             # Fichiers de configuration
│   │   └── firebase.ts     # Initialisation Firebase
│   ├── context/            # Fournisseurs React Context
│   │   └── AuthContext.tsx # Gestion de l'état d'authentification
│   ├── navigation/         # Configuration de navigation
│   │   ├── AuthNavigator.tsx
│   │   ├── TabNavigator.tsx
│   │   └── RootNavigator.tsx
│   ├── screens/            # Écrans de l'application
│   │   ├── Auth/          # Connexion & Inscription
│   │   ├── Home/          # Tableau de bord
│   │   ├── Room/          # Liste & Détails des chambres
│   │   ├── Booking/       # Formulaire & Historique des réservations
│   │   └── Profile/       # Profil utilisateur
│   ├── services/          # Services API
│   │   ├── RoomService.ts
│   │   └── BookingService.ts
│   ├── theme/             # Système de design
│   │   └── colors.ts      # Couleurs, typographie, ombres
│   ├── types/             # Définitions TypeScript
│   │   ├── auth.ts
│   │   ├── booking.ts
│   │   ├── navigation.ts
│   │   └── room.ts
│   └── utils/             # Fonctions utilitaires
│       └── responsive.ts  # Helpers de design responsive
├── App.tsx                # Composant racine
└── package.json
```

## 🚀 Démarrage

### Prérequis
- Node.js (v16 ou supérieur)
- npm ou yarn
- Expo CLI
- Simulateur iOS (Mac) ou Émulateur Android
- Compte Firebase

### Installation

1. **Cloner le dépôt**
   ```bash
   cd HotelApp
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer Firebase**
   - Créer un projet Firebase sur [console.firebase.google.com](https://console.firebase.google.com)
   - Activer l'authentification (Email/Mot de passe)
   - Activer Firestore Database
   - Copier votre configuration Firebase dans `src/config/firebase.ts`

4. **Démarrer le serveur de développement**
   ```bash
   npx expo start
   ```

5. **Exécuter sur appareil/simulateur**
   - Appuyer sur `i` pour le simulateur iOS
   - Appuyer sur `a` pour l'émulateur Android
   - Scanner le QR code avec l'application Expo Go sur un appareil physique

### Configuration Initiale

1. **Créer un nouveau compte** dans l'application
2. **Aller dans Profil** → Appuyer sur **"Seed Database (Dev)"** pour remplir les chambres d'exemple
3. **Explorer** l'application et commencer à réserver !

## 🔥 Configuration Firebase

### Collections Firestore

L'application utilise les collections Firestore suivantes :

- **`rooms`** : Listings des chambres d'hôtel
  ```typescript
  {
    id: string
    name: string
    type: 'Suite' | 'Villa' | 'Penthouse' | 'Standard'
    price: number
    rating: number
    reviewsCount: number
    image: string
    description: string
    amenities: string[]
    maxGuests: number
  }
  ```

- **`bookings`** : Réservations des utilisateurs
  ```typescript
  {
    id: string
    userId: string
    roomId: string
    roomName: string
    roomImage: string
    checkInDate: string
    checkOutDate: string
    guests: number
    totalPrice: number
    status: 'confirmed' | 'completed' | 'cancelled'
  }
  ```

### Règles de Sécurité (Recommandées)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /rooms/{roomId} {
      allow read: if true;
      allow write: if false; // Seulement les admins via Console Firebase
    }
    
    match /bookings/{bookingId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
      allow update: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

## 📖 Guide d'Utilisation

### Réserver une Chambre

1. Parcourir les chambres dans l'onglet **Accueil** ou **Explorer**
2. Appuyer sur une chambre pour voir les détails
3. Appuyer sur **"Réserver Maintenant"**
4. Sélectionner les dates d'arrivée/départ
5. Choisir le nombre d'invités
6. Vérifier le prix total
7. Appuyer sur **"Confirmer & Payer"**

### Gérer les Réservations

- Voir toutes les réservations dans l'onglet **Réservations**
- **Tirer vers le bas** pour actualiser
- Appuyer sur **"Annuler"** sur les réservations confirmées pour annuler

### Gestion du Profil

- Voir votre profil dans l'onglet **Profil**
- Appuyer sur **"Modifier le Profil"** pour mettre à jour les informations
- Accéder à **"Mes Réservations"** directement depuis le profil

## 🎨 Système de Design

### Palette de Couleurs
- **Primaire** : Bleu Profond (#1E3A8A)
- **Secondaire** : Or (#F59E0B)
- **Arrière-plan** : Gris Clair (#F3F4F6)
- **Carte** : Blanc (#FFFFFF)
- **Danger** : Rouge (#EF4444)

### Typographie
- **H1** : 32px, Gras
- **H2** : 24px, Semi-Gras
- **H3** : 18px, Semi-Gras
- **Corps** : 16px, Normal
- **Légende** : 14px, Normal

## 🧪 Tests

L'application a été testée sur :
- ✅ Simulateur iOS (iPhone 14 Pro)
- ✅ Émulateur Android (Pixel 5)
- ✅ Appareils physiques via Expo Go

## 🔧 Scripts de Développement

```bash
# Démarrer le serveur de développement
npm start

# Démarrer avec cache vidé
npx expo start -c

# Vérification TypeScript
npx tsc --noEmit

# Exécuter sur plateforme spécifique
npm run ios
npm run android
```

## 📝 Limitations Connues

- L'intégration de paiement est simulée (pas de traitement de paiement réel)
- La disponibilité des chambres n'est pas vérifiée (toutes les chambres sont toujours disponibles)
- Panneau d'administration pour la gestion des chambres non inclus
- Notifications push non implémentées

## 🚀 Améliorations Futures

- [ ] Intégration de passerelle de paiement réelle (Stripe/PayPal)
- [ ] Calendrier de disponibilité des chambres
- [ ] Système d'avis et de notes
- [ ] Notifications push pour les confirmations de réservation
- [ ] Tableau de bord administrateur pour la gestion de l'hôtel
- [ ] Support multi-langues
- [ ] Mode sombre
- [ ] Authentification sociale (Google, Apple)

## 👥 Contributeurs

Développé dans le cadre d'un projet de cours de Développement Mobile.

## 📄 Licence

Ce projet est à des fins éducatives.

---

**Construit avec ❤️ en utilisant React Native & Firebase**
