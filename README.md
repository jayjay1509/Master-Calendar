# 📅 LifeFlow — Assistant Personnel & Planning Intelligent

Une application mobile multiplateforme développée avec **React Native** et **Expo**, conçue pour simplifier l'organisation quotidienne avec une interface épurée, accessible et multilingue.

---

## ✨ Fonctionnalités actuelles

* **Interface Épurée & Accessible** : Design pensé pour une lecture confortable (notamment adapté aux seniors), avec une hiérarchie visuelle claire.
* **Support Multilingue (i18n)** : Bascule dynamique entre le **Français** et l'**Anglais**, avec des formulations naturelles et localisées.
* **Sélecteur de Dates Dynamique** : Navigation rapide entre *Aujourd'hui*, *Demain* et *Après-demain*, avec formats de dates courts universels (`Lun 22` / `Mon 22`).
* **Thèmes & Préférences** : Gestion centralisée du mode sombre/clair, du format de date et de la langue via React Context et `AsyncStorage`.
* **Carte Découverte (Fun Fact)** : Affichage quotidien d'une anecdote scientifique pour enrichir l'écran d'accueil.

---

## 🛠️ Stack Technique

* **Framework** : React Native & Expo
* **Langage** : TypeScript
* **Gestion d'état** : React Context API (`ThemeContext`, `PreferencesContext`) & Hooks optimisés (`useMemo`)
* **Stockage local** : `@react-native-async-storage/async-storage`

---

## 🚀 Installation & Lancement

1. **Cloner le dépôt** :
   ```bash
   git clone <url-de-ton-depot>
   cd <nom-du-dossier>
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Démarrer le serveur de développement** :
   ```bash
   npx expo start -c
   ```
   *(Scannez le QR code avec l'application **Expo Go** sur iOS/Android ou lancez un émulateur).*

---

## 🗺️ Feuille de route (Roadmap)

- [x] Architecture de base, navigation et gestion des thèmes
- [x] Système d'internationalisation (FR / EN) et sélecteur de dates
- [ ] **Modélisation des Événements (`Event`)** et persistance locale
- [ ] **Timeline dynamique** et formulaire d'ajout/édition d'événements
- [ ] **Modules avancés** : Suivi Sport & Nutrition
- [ ] **Système Freemium hybride** : Accès aux modules avancés via publicités récompensées (*Rewarded Ads*) ou abonnement Premium

---

## 📂 Structure du projet

```text
src/
├── components/       # Écrans principaux (HomeScreen, SettingsScreen, etc.) et styles associés
├── i18n/             # Dictionnaires de traductions (translations.ts)
├── themes/           # Contextes de thème et préférences utilisateur
└── utils/            # Utilitaires de formatage et de manipulation de dates
```
