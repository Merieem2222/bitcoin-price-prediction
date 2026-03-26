"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Database,
  LineChart,
  Zap,
  Shield,
  Code,
  Layers,
  TrendingUp,
  GitBranch,
  AlertTriangle,
} from "lucide-react"

const features = [
  {
    icon: Database,
    title: "Donnees en temps reel",
    description:
      "Donnees de marche en direct recuperees directement depuis l'API Binance avec des intervalles de bougies de 12 heures pour une analyse precise.",
  },
  {
    icon: Brain,
    title: "Reseau de neurones LSTM",
    description:
      "Modele d'apprentissage profond utilisant l'architecture Long Short-Term Memory pour capturer les patterns temporels dans les mouvements de prix.",
  },
  {
    icon: LineChart,
    title: "Analyse technique",
    description:
      "Calcul automatique des indicateurs cles incluant le support, la resistance et les metriques de volatilite.",
  },
  {
    icon: Zap,
    title: "Traitement cote client",
    description:
      "TensorFlow.js permet l'entrainement du modele et les predictions entierement dans votre navigateur pour la confidentialite et la rapidite.",
  },
]

const techStack = [
  { name: "Next.js 16", category: "Framework" },
  { name: "React 19", category: "Bibliotheque UI" },
  { name: "TensorFlow.js", category: "Bibliotheque ML" },
  { name: "Tailwind CSS", category: "Style" },
  { name: "Recharts", category: "Graphiques" },
  { name: "API Binance", category: "Source de donnees" },
  { name: "TypeScript", category: "Langage" },
  { name: "shadcn/ui", category: "Composants" },
]

const modelArchitecture = [
  {
    layer: "Couche d'entree",
    description: "Accepte 80 points de prix sequentiels (normalises 0-1)",
    details: "Forme : (batch_size, 80, 1)",
  },
  {
    layer: "Couche LSTM 1",
    description: "Premiere couche recurrente avec sortie de sequence",
    details: "30 unites, return_sequences=true, dropout=0.2",
  },
  {
    layer: "Couche LSTM 2",
    description: "Deuxieme couche recurrente avec sortie de sequence",
    details: "30 unites, return_sequences=true, dropout=0.2",
  },
  {
    layer: "Couche LSTM 3",
    description: "Couche recurrente finale",
    details: "30 unites, dropout=0.2",
  },
  {
    layer: "Sortie Dense",
    description: "Un seul neurone pour la prediction du prix",
    details: "1 unite, activation lineaire",
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-6">
      {/* En-tete */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          A propos de CryptoAI
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Une plateforme d'analyse de cryptomonnaies qui combine des donnees de marche en temps reel avec 
          l'intelligence artificielle pour predire les mouvements de prix du Bitcoin en utilisant des reseaux de neurones LSTM.
        </p>
      </div>

      {/* Grille des fonctionnalites */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <Card key={index} className="bg-card border-border">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 mb-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Architecture du modele */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Layers className="h-5 w-5 text-primary" />
            Architecture du modele LSTM
          </CardTitle>
          <CardDescription>
            Base sur l'implementation Python originale utilisant Keras/TensorFlow
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {modelArchitecture.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 border border-border"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-semibold text-sm shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{item.layer}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                  <code className="text-xs bg-background px-2 py-1 rounded text-accent font-mono">
                    {item.details}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Processus d'entrainement */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <TrendingUp className="h-5 w-5 text-primary" />
              Parametres d'entrainement
            </CardTitle>
            <CardDescription>
              Configuration correspondant au script Python original
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-secondary/50">
                <p className="text-xs text-muted-foreground">Periode de retrospection</p>
                <p className="text-lg font-semibold text-foreground">80 periodes</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/50">
                <p className="text-xs text-muted-foreground">Horizon de prevision</p>
                <p className="text-lg font-semibold text-foreground">9 periodes</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/50">
                <p className="text-xs text-muted-foreground">Epoques d'entrainement</p>
                <p className="text-lg font-semibold text-foreground">25</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/50">
                <p className="text-xs text-muted-foreground">Taille du batch</p>
                <p className="text-lg font-semibold text-foreground">32</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/50">
                <p className="text-xs text-muted-foreground">Optimiseur</p>
                <p className="text-lg font-semibold text-foreground">Adam</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/50">
                <p className="text-xs text-muted-foreground">Fonction de perte</p>
                <p className="text-lg font-semibold text-foreground">MSE</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <GitBranch className="h-5 w-5 text-primary" />
              Pipeline de donnees
            </CardTitle>
            <CardDescription>
              Comment les donnees circulent dans le systeme
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                1
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Recuperation depuis l'API Binance</p>
                <p className="text-xs text-muted-foreground">Donnees de bougies 12h (OHLCV)</p>
              </div>
            </div>
            <div className="ml-4 border-l-2 border-border h-4"></div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                2
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Normalisation MinMax</p>
                <p className="text-xs text-muted-foreground">Mise a l'echelle des prix entre 0 et 1</p>
              </div>
            </div>
            <div className="ml-4 border-l-2 border-border h-4"></div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                3
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Creation des sequences</p>
                <p className="text-xs text-muted-foreground">Fenetres glissantes de 80 periodes</p>
              </div>
            </div>
            <div className="ml-4 border-l-2 border-border h-4"></div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                4
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Entrainement du modele LSTM</p>
                <p className="text-xs text-muted-foreground">25 epoques avec batch de 32</p>
              </div>
            </div>
            <div className="ml-4 border-l-2 border-border h-4"></div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#22c55e] text-[#22c55e]-foreground text-sm font-semibold">
                5
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Generation de la prediction</p>
                <p className="text-xs text-muted-foreground">Prevision du prix 9 periodes a l'avance</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Avertissement */}
      <Card className="bg-destructive/10 border-destructive/30">
        <CardContent className="flex items-start gap-4 p-6">
          <AlertTriangle className="h-6 w-6 text-destructive shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-foreground mb-2">Avertissement important</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Cette plateforme est destinee uniquement a des fins educatives et de demonstration. Les marches 
              des cryptomonnaies sont tres volatils et imprevisibles. Les predictions faites par ce modele d'IA 
              ne doivent pas etre considerees comme des conseils financiers. N'investissez jamais plus que ce que vous pouvez vous permettre de perdre. 
              Les performances passees ne garantissent pas les resultats futurs. Faites toujours vos propres recherches et 
              consultez un conseiller financier qualifie avant de prendre toute decision d'investissement.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Stack technologique */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Code className="h-5 w-5 text-primary" />
            Stack technologique
          </CardTitle>
          <CardDescription>
            Construit avec des technologies web modernes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, index) => (
              <Badge
                key={index}
                variant="outline"
                className="bg-secondary/50 text-foreground border-border px-3 py-1"
              >
                <span className="font-medium">{tech.name}</span>
                <span className="ml-2 text-muted-foreground text-xs">{tech.category}</span>
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Note de securite */}
      <Card className="bg-card border-border">
        <CardContent className="flex items-start gap-4 p-6">
          <Shield className="h-6 w-6 text-[#22c55e] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-foreground mb-2">Confidentialite et securite</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tout l'entrainement du modele et les predictions sont effectues entierement dans votre navigateur en utilisant 
              TensorFlow.js. Aucune donnee n'est envoyee a des serveurs externes au-dela de la recuperation des donnees de marche 
              depuis l'API publique de Binance. Vos predictions et l'etat du modele restent prives 
              et ne sont ni stockes ni partages.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
