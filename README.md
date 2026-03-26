#  IA Finance — Prédiction du Prix Bitcoin avec LSTM & API Binance

> Application web de prédiction du prix du Bitcoin en temps réel, propulsée par un réseau de neurones LSTM (Deep Learning) et alimentée par l'API Binance. Dashboard interactif avec analyse technique, données historiques et prédictions IA.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-FF6F00?style=flat-square&logo=tensorflow&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-000000?style=flat-square)

---

##  Fonctionnalités

###  Dashboard temps réel
- Prix BTC/USDT en direct via l'API Binance (rafraîchissement toutes les 30s)
- Variation 24h, plus haut/bas, volume de trading
- Calcul de volatilité sur 30 jours
- Niveaux de support et résistance sur 7 jours
- Graphique interactif des prix historiques

###  Prédiction IA (LSTM)
- Réseau de neurones **LSTM à 3 couches** (30 unités chacune)
- Dropout de 20% pour éviter l'overfitting
- Entraînement sur **500 périodes** de données historiques (intervalles 12h)
- Rétrospection : **80 périodes** pour prédire **9 périodes** (~4,5 jours)
- Score de confiance sur chaque prédiction
- Entraînement et prédiction directement dans le navigateur (TensorFlow.js)

###  Données historiques
- Exploration des données avec intervalles configurables (1h, 4h, 12h, 1j, 1 semaine)
- Graphiques en chandeliers (candlestick)
- Graphique de volumes
- Tableau détaillé avec export CSV
- Jusqu'à 500 périodes de données

###  Documentation
- Page complète expliquant l'architecture LSTM
- Détail du pipeline : collecte → prétraitement → entraînement → prédiction
- Disclaimer sur les risques financiers

---

##  Architecture du projet

```
ia-finance/
├── app/
│   ├── page.tsx                # Dashboard principal (prix temps réel)
│   ├── prediction/page.tsx     # Page de prédiction IA (LSTM)
│   ├── historical/page.tsx     # Données historiques & chandeliers
│   ├── documentation/page.tsx  # Documentation technique
│   ├── about/page.tsx          # À propos du projet
│   ├── layout.tsx              # Layout global (navigation, thème)
│   └── globals.css             # Styles globaux
├── components/
│   ├── navigation.tsx          # Barre de navigation
│   ├── price-chart.tsx         # Composant graphique des prix
│   ├── theme-provider.tsx      # Gestion du thème (dark/light)
│   └── ui/                     # Composants shadcn/ui
├── lib/
│   ├── binance-api.ts          # Client API Binance (klines, ticker 24h)
│   ├── lstm-model.ts           # Modèle LSTM (TensorFlow.js)
│   └── types.ts                # Types TypeScript
└── package.json
```

---

##  Architecture du modèle LSTM

```
Entrée (80 périodes de prix)
        ↓
   LSTM Layer 1 (30 unités, return_sequences=true)
        ↓
   Dropout (20%)
        ↓
   LSTM Layer 2 (30 unités, return_sequences=true)
        ↓
   Dropout (20%)
        ↓
   LSTM Layer 3 (30 unités)
        ↓
   Dropout (20%)
        ↓
   Dense Layer (9 unités)
        ↓
Sortie : 9 prix prédits (~4,5 jours)
```

---

##  Installation

```bash
# Cloner le repo
git clone https://github.com/Merieem2222/ia-finance.git
cd ia-finance

# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Ouvrir dans le navigateur
# http://localhost:3000
```

---

##  Stack technique

| Composant | Technologies |
|-----------|-------------|
| **Framework** | Next.js 14 (App Router) |
| **Frontend** | React, TypeScript |
| **Deep Learning** | TensorFlow.js (LSTM dans le navigateur) |
| **API** | Binance API (données marché temps réel) |
| **UI** | shadcn/ui, Tailwind CSS, Lucide Icons |
| **Graphiques** | Recharts (line charts, candlestick) |
| **Thème** | Dark/Light mode |

---

##  API Binance utilisée

| Endpoint | Utilisation |
|----------|-------------|
| `GET /api/v3/klines` | Données historiques (OHLCV) par intervalles |
| `GET /api/v3/ticker/24hr` | Statistiques de trading 24h |

Aucune clé API requise — les endpoints publics de Binance sont utilisés.

---

##  Disclaimer

Ce projet est un **exercice académique**. Les prédictions générées par le modèle LSTM ne constituent en aucun cas un conseil financier. Les marchés crypto sont hautement volatils et les performances passées ne garantissent pas les résultats futurs.

---

##  Ce que j'ai appris

- Implémenter un réseau **LSTM (Deep Learning)** directement dans le navigateur avec TensorFlow.js
- Consommer une **API financière en temps réel** (Binance)
- Construire une **application full-stack** avec Next.js 14 et TypeScript
- Créer des **visualisations financières** interactives (chandeliers, volumes)
- Gérer le **cycle de vie d'un modèle ML** côté client (entraînement, prédiction, métriques)
- Appliquer des concepts d'**analyse technique** (support, résistance, volatilité)

---

##  Auteure

**Meriem DABDOUBI** — Étudiante B3 Data & IA @ ECE Paris  
[GitHub](https://github.com/Merieem2222)

---

*Projet réalisé dans le cadre de ma formation en Data & Intelligence Artificielle à l'ECE Paris — 2025*
