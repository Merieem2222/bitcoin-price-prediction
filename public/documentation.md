# CryptoAI - Documentation Technique et Guide Utilisateur

## Plateforme de Prediction du Prix Bitcoin avec Intelligence Artificielle

---

## Table des matieres

1. [Introduction](#1-introduction)
2. [Architecture Technique](#2-architecture-technique)
3. [Tableau de Bord (Dashboard)](#3-tableau-de-bord-dashboard)
4. [Module de Prediction IA](#4-module-de-prediction-ia)
5. [Donnees Historiques](#5-donnees-historiques)
6. [Le Modele LSTM en Detail](#6-le-modele-lstm-en-detail)
7. [API et Sources de Donnees](#7-api-et-sources-de-donnees)
8. [Guide d'Utilisation](#8-guide-dutilisation)
9. [Limitations et Avertissements](#9-limitations-et-avertissements)

---

## 1. Introduction

### 1.1 Presentation du Projet

CryptoAI est une plateforme web innovante de prediction du prix du Bitcoin utilisant des reseaux de neurones recurrents de type LSTM (Long Short-Term Memory). Cette application permet aux utilisateurs de :

- Visualiser les donnees de marche Bitcoin en temps reel
- Entrainer un modele d'intelligence artificielle directement dans le navigateur
- Obtenir des predictions de prix pour les periodes futures
- Analyser les donnees historiques avec des graphiques interactifs

### 1.2 Technologies Utilisees

| Composant | Technologie |
|-----------|-------------|
| Framework Frontend | Next.js 16 (React) |
| Langage | TypeScript |
| Bibliotheque IA | TensorFlow.js |
| Graphiques | Recharts |
| Styles | Tailwind CSS |
| Composants UI | shadcn/ui |
| API Donnees | Binance Public API |

### 1.3 Objectifs du Projet

Ce projet a ete developpe dans le cadre d'un projet academique en IA Finance avec les objectifs suivants :

1. **Comprendre les reseaux LSTM** : Implementation pratique d'un modele de deep learning pour la prediction de series temporelles financieres.

2. **Application Web Moderne** : Demonstration de l'integration d'algorithmes d'IA dans une interface web interactive.

3. **Analyse de Donnees Financieres** : Collecte, traitement et visualisation de donnees de marche cryptocurrency.

---

## 2. Architecture Technique

### 2.1 Structure du Projet

```
cryptoai/
├── app/
│   ├── page.tsx              # Tableau de bord principal
│   ├── prediction/
│   │   └── page.tsx          # Page de prediction IA
│   ├── historical/
│   │   └── page.tsx          # Donnees historiques
│   ├── about/
│   │   └── page.tsx          # Page A propos
│   ├── layout.tsx            # Layout principal
│   └── globals.css           # Styles globaux
├── components/
│   ├── navigation.tsx        # Barre de navigation
│   ├── price-chart.tsx       # Graphique des prix
│   └── volume-chart.tsx      # Graphique des volumes
├── lib/
│   ├── binance-api.ts        # Client API Binance
│   ├── lstm-model.ts         # Implementation du modele LSTM
│   ├── types.ts              # Types TypeScript
│   └── utils.ts              # Fonctions utilitaires
└── public/
    └── documentation.md      # Ce document
```

### 2.2 Flux de Donnees

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Binance   │────>│   API       │────>│   State     │
│   API       │     │   Client    │     │   (React)   │
└─────────────┘     └─────────────┘     └─────────────┘
                                              │
                                              v
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   UI        │<────│   Graphiques│<────│   Traitement│
│   Composants│     │   (Recharts)│     │   Donnees   │
└─────────────┘     └─────────────┘     └─────────────┘
                                              │
                                              v
                                        ┌─────────────┐
                                        │   LSTM      │
                                        │   Model     │
                                        │(TensorFlow) │
                                        └─────────────┘
```

### 2.3 Theme et Design

L'application utilise un theme sombre professionnel avec les couleurs suivantes :

| Element | Couleur | Code Hex |
|---------|---------|----------|
| Arriere-plan | Bleu tres fonce | #0a0e17 |
| Cartes | Gris fonce | #111827 |
| Primaire | Bleu | #3b82f6 |
| Accent | Cyan | #06b6d4 |
| Positif | Vert | #22c55e |
| Negatif | Rouge | #ef4444 |

---

## 3. Tableau de Bord (Dashboard)

### 3.1 Fonctionnalites

Le tableau de bord offre une vue d'ensemble complete du marche Bitcoin :

#### Prix en Temps Reel
- **Prix actuel BTC/USDT** : Affichage du dernier prix de cloture
- **Variation 24h** : Pourcentage de changement sur les dernieres 24 heures
- **Plus haut 24h** : Prix maximum atteint dans les dernieres 24h
- **Plus bas 24h** : Prix minimum atteint dans les dernieres 24h

#### Indicateurs de Marche
- **Volume 24h** : Volume total des echanges en BTC et equivalent USD
- **Volatilite 30j** : Mesure du risque basee sur l'ecart-type des rendements
- **Resistance 7j** : Plus haut prix atteint sur 7 jours (niveau de resistance)
- **Support 7j** : Plus bas prix atteint sur 7 jours (niveau de support)

#### Graphique de Prix
- Visualisation des 100 dernieres periodes (intervalles de 12h)
- Graphique en aire avec remplissage degrade
- Infobulle interactive avec details de prix

### 3.2 Calculs Techniques

**Calcul de la Volatilite :**
```
Volatilite = Ecart-type(Rendements journaliers) × √30
Rendement = (Prix_t - Prix_t-1) / Prix_t-1
```

**Calcul Support/Resistance :**
```
Resistance = max(Prix sur 14 periodes)
Support = min(Prix sur 14 periodes)
```

### 3.3 Rafraichissement des Donnees

- Les donnees sont chargees automatiquement au demarrage
- Bouton "Actualiser" pour mise a jour manuelle
- Horodatage de la derniere mise a jour affiche

---

## 4. Module de Prediction IA

### 4.1 Vue d'Ensemble

Le module de prediction IA est le coeur de l'application. Il permet aux utilisateurs de :

1. Charger les donnees historiques depuis Binance
2. Configurer et entrainer un modele LSTM
3. Obtenir des predictions pour les 9 prochaines periodes
4. Visualiser les resultats et metriques

### 4.2 Parametres du Modele

| Parametre | Valeur | Description |
|-----------|--------|-------------|
| Lookback | 80 | Nombre de periodes passees utilisees pour la prediction |
| Periodes de prediction | 9 | Nombre de periodes futures predites |
| Couches LSTM | 3 | Nombre de couches du reseau |
| Unites par couche | 30 | Nombre de neurones par couche LSTM |
| Dropout | 20% | Taux de regularisation pour eviter le surapprentissage |
| Epochs | 100 | Nombre de cycles d'entrainement |
| Batch Size | 32 | Taille des lots pour l'entrainement |
| Optimiseur | Adam | Algorithme d'optimisation |
| Fonction de perte | MSE | Erreur quadratique moyenne |

### 4.3 Pipeline de Traitement

#### Etape 1 : Collecte des Donnees
```
Donnees brutes Binance (OHLCV)
    │
    v
Extraction des prix de cloture
    │
    v
Creation du jeu de donnees
```

#### Etape 2 : Normalisation
```
Prix bruts [30000, 35000, 32000, ...]
    │
    v
Normalisation Min-Max → [0, 1]
    │
    v
Prix normalises [0.2, 0.8, 0.4, ...]
```

**Formule de normalisation :**
```
X_normalise = (X - X_min) / (X_max - X_min)
```

#### Etape 3 : Creation des Sequences
```
Pour chaque position i :
    X[i] = Prix[i : i + lookback]        # 80 valeurs d'entree
    Y[i] = Prix[i + lookback]            # 1 valeur de sortie
```

**Exemple concret :**
```
Donnees : [p1, p2, p3, ..., p100]
Lookback : 80

Sequence 1:
  X = [p1, p2, ..., p80]
  Y = p81

Sequence 2:
  X = [p2, p3, ..., p81]
  Y = p82

etc.
```

#### Etape 4 : Entrainement
```
┌─────────────────────────────────────────┐
│           Modele LSTM                   │
│                                         │
│  Input (80) → LSTM(30) → Dropout(0.2)  │
│           → LSTM(30) → Dropout(0.2)    │
│           → LSTM(30) → Dense(1)        │
│                                         │
└─────────────────────────────────────────┘
```

#### Etape 5 : Prediction
```
Dernieres 80 valeurs → Modele → Prediction periode n+1
                              → Prediction periode n+2
                              → ...
                              → Prediction periode n+9
```

### 4.4 Metriques d'Evaluation

Apres l'entrainement, le modele fournit :

- **Perte finale (Loss)** : Valeur de la fonction de perte (MSE) sur les donnees d'entrainement
- **Prix predit** : Prediction pour chaque periode future
- **Direction du marche** : Indication haussiere ou baissiere basee sur la comparaison avec le prix actuel

---

## 5. Donnees Historiques

### 5.1 Fonctionnalites

La page des donnees historiques permet une analyse approfondie :

#### Filtres de Periode
- 1 heure (1h)
- 4 heures (4h)
- 12 heures (12h)
- 1 jour (1d)
- 1 semaine (1w)

#### Types de Graphiques
- **Graphique en aire** : Visualisation fluide de l'evolution des prix
- **Graphique OHLC** : Chandelier japonais avec ouverture, haut, bas, cloture

#### Statistiques Affichees
- Plus haut de la periode
- Plus bas de la periode
- Prix moyen
- Volume total
- Variation totale (%)

### 5.2 Tableau de Donnees

Le tableau interactif affiche pour chaque periode :

| Colonne | Description |
|---------|-------------|
| Date | Date et heure de la bougie |
| Ouverture | Prix d'ouverture |
| Plus haut | Prix maximum de la periode |
| Plus bas | Prix minimum de la periode |
| Cloture | Prix de cloture |
| Volume | Volume echange en BTC |
| Variation | Pourcentage de changement |

### 5.3 Export des Donnees

Bouton "Exporter CSV" pour telecharger les donnees au format CSV compatible avec :
- Microsoft Excel
- Google Sheets
- Python (pandas)
- R

---

## 6. Le Modele LSTM en Detail

### 6.1 Qu'est-ce qu'un LSTM ?

LSTM (Long Short-Term Memory) est un type de reseau de neurones recurrent (RNN) concu pour apprendre les dependances a long terme dans les sequences de donnees.

### 6.2 Architecture d'une Cellule LSTM

```
                    ┌─────────────────────────────────────┐
                    │           Cellule LSTM              │
                    │                                     │
    c(t-1) ────────>│  ┌───┐   ┌───┐   ┌───┐   ┌───┐    │────> c(t)
                    │  │ f │   │ i │   │ c̃ │   │ o │    │
                    │  │ t │   │ t │   │ t │   │ t │    │
    h(t-1) ────────>│  └───┘   └───┘   └───┘   └───┘    │────> h(t)
                    │    │       │       │       │       │
    x(t) ──────────>│    └───────┴───────┴───────┘       │
                    │                                     │
                    └─────────────────────────────────────┘

Ou :
- f_t : Porte d'oubli (Forget Gate)
- i_t : Porte d'entree (Input Gate)
- c̃_t : Candidat de cellule
- o_t : Porte de sortie (Output Gate)
- c(t) : Etat de la cellule
- h(t) : Sortie cachee
```

### 6.3 Les Portes LSTM

#### Porte d'Oubli (Forget Gate)
Decide quelles informations de l'etat precedent doivent etre oubliees.
```
f_t = σ(W_f · [h_{t-1}, x_t] + b_f)
```

#### Porte d'Entree (Input Gate)
Decide quelles nouvelles informations doivent etre stockees.
```
i_t = σ(W_i · [h_{t-1}, x_t] + b_i)
c̃_t = tanh(W_c · [h_{t-1}, x_t] + b_c)
```

#### Mise a Jour de l'Etat
```
c_t = f_t * c_{t-1} + i_t * c̃_t
```

#### Porte de Sortie (Output Gate)
Determine la sortie basee sur l'etat filtre.
```
o_t = σ(W_o · [h_{t-1}, x_t] + b_o)
h_t = o_t * tanh(c_t)
```

### 6.4 Pourquoi LSTM pour la Finance ?

| Avantage | Description |
|----------|-------------|
| Memoire longue | Capture les tendances sur plusieurs periodes |
| Gestion des gaps | Tolerant aux discontinuites dans les donnees |
| Non-linearite | Modelise les relations complexes des marches |
| Sequences | Naturellement adapte aux series temporelles |

### 6.5 Limites du Modele

1. **Marches imprevisibles** : Les evenements externes (news, regulations) ne sont pas captures
2. **Surapprentissage possible** : Le modele peut memoriser au lieu de generaliser
3. **Retard de prediction** : Les predictions sont basees sur des donnees passees
4. **Pas de garantie** : Les performances passees ne garantissent pas les resultats futurs

---

## 7. API et Sources de Donnees

### 7.1 API Binance

L'application utilise l'API publique de Binance pour recuperer les donnees :

#### Endpoints Utilises

**Klines (Chandeliers)**
```
GET https://api.binance.com/api/v3/klines
Parametres:
  - symbol: BTCUSDT
  - interval: 12h, 1d, etc.
  - limit: 100-500
```

**Ticker 24h**
```
GET https://api.binance.com/api/v3/ticker/24hr
Parametres:
  - symbol: BTCUSDT
```

### 7.2 Format des Donnees

Chaque bougie (kline) contient :
```typescript
{
  openTime: number,      // Timestamp d'ouverture
  open: string,          // Prix d'ouverture
  high: string,          // Plus haut
  low: string,           // Plus bas
  close: string,         // Prix de cloture
  volume: string,        // Volume
  closeTime: number,     // Timestamp de cloture
  quoteAssetVolume: string,
  trades: number,        // Nombre de transactions
  takerBuyBaseAssetVolume: string,
  takerBuyQuoteAssetVolume: string
}
```

### 7.3 Gestion des Erreurs

L'application gere plusieurs cas d'erreur :
- Timeout de connexion
- API indisponible
- Donnees invalides
- Rate limiting

---

## 8. Guide d'Utilisation

### 8.1 Demarrage Rapide

1. **Acceder au Tableau de Bord**
   - Ouvrez l'application
   - Le dashboard charge automatiquement les donnees actuelles

2. **Entrainer le Modele IA**
   - Cliquez sur "Prediction IA" dans le menu
   - Cliquez sur "Charger les donnees"
   - Attendez le chargement (500 periodes)
   - Cliquez sur "Entrainer le modele"
   - L'entrainement prend 1-3 minutes selon votre appareil

3. **Obtenir une Prediction**
   - Apres l'entrainement, cliquez sur "Faire une prediction"
   - Les resultats s'affichent avec le graphique

4. **Analyser l'Historique**
   - Allez dans "Historique"
   - Selectionnez l'intervalle souhaite
   - Consultez les graphiques et statistiques

### 8.2 Conseils d'Utilisation

- **Entrainement regulier** : Re-entrainez le modele regulierement pour des predictions a jour
- **Contexte de marche** : Utilisez les predictions comme un outil parmi d'autres
- **Verification** : Comparez les predictions avec d'autres sources d'analyse

### 8.3 Interpretation des Resultats

| Indicateur | Signification |
|------------|---------------|
| Prediction verte | Le modele anticipe une hausse |
| Prediction rouge | Le modele anticipe une baisse |
| Loss faible (< 0.01) | Bon apprentissage du modele |
| Loss eleve (> 0.1) | Modele peu fiable |

---

## 9. Limitations et Avertissements

### 9.1 Avertissement Legal

**IMPORTANT : Cette application est fournie a des fins educatives et de demonstration uniquement.**

- Les predictions generees ne constituent pas des conseils financiers
- Ne prenez jamais de decisions d'investissement basees uniquement sur ces predictions
- Les marches de cryptomonnaies sont extremement volatils et risques
- Les performances passees ne garantissent pas les resultats futurs

### 9.2 Limitations Techniques

1. **Facteurs non modelises**
   - Actualites et evenements
   - Sentiment du marche
   - Regulations gouvernementales
   - Mouvements des baleines (gros investisseurs)

2. **Contraintes de donnees**
   - Historique limite a 500 periodes
   - Un seul actif (BTC/USDT)
   - Un seul exchange (Binance)

3. **Performance**
   - L'entrainement peut etre lent sur appareils anciens
   - Necessite une connexion internet stable

### 9.3 Bonnes Pratiques

- Utilisez cette application comme outil d'apprentissage
- Combinez avec d'autres methodes d'analyse (fondamentale, technique)
- Ne jamais investir plus que ce que vous pouvez vous permettre de perdre
- Consultez un conseiller financier pour les decisions d'investissement

---

## Annexes

### A. Glossaire

| Terme | Definition |
|-------|------------|
| LSTM | Long Short-Term Memory, type de reseau de neurones |
| Epoch | Un cycle complet d'entrainement sur toutes les donnees |
| Batch | Sous-ensemble de donnees traite ensemble |
| Dropout | Technique de regularisation desactivant des neurones |
| MSE | Mean Squared Error, mesure de l'erreur de prediction |
| OHLC | Open, High, Low, Close (prix d'ouverture, haut, bas, cloture) |
| Kline | Bougie ou chandelier japonais |

### B. References

- TensorFlow.js Documentation : https://www.tensorflow.org/js
- Binance API Documentation : https://binance-docs.github.io/apidocs
- Next.js Documentation : https://nextjs.org/docs
- Understanding LSTM Networks : https://colah.github.io/posts/2015-08-Understanding-LSTMs/

### C. Contact et Support

Pour toute question concernant ce projet :
- Consultez la page "A propos" de l'application
- Referez-vous a la documentation technique
- Contactez votre responsable de projet academique

---

*Document genere pour le projet CryptoAI - Plateforme de Prediction Bitcoin*
*Version 1.0 - Mars 2026*
