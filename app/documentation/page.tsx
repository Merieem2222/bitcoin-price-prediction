"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Download, 
  BookOpen, 
  Cpu, 
  BarChart3, 
  Brain, 
  Database, 
  AlertTriangle,
  ChevronRight,
  ExternalLink,
  Layers,
  TrendingUp,
  Clock,
  Settings
} from "lucide-react"

export default function DocumentationPage() {
  const handleDownload = () => {
    window.open('/documentation.md', '_blank')
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Documentation</h1>
          <p className="text-muted-foreground mt-1">
            Guide complet de la plateforme CryptoAI
          </p>
        </div>
        <Button onClick={handleDownload} className="bg-primary hover:bg-primary/90">
          <Download className="mr-2 h-4 w-4" />
          Telecharger le guide (MD)
        </Button>
      </div>

      {/* Quick Navigation */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <BookOpen className="h-5 w-5 text-primary" />
            Navigation Rapide
          </CardTitle>
          <CardDescription>
            Acces direct aux differentes sections de la documentation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a href="#introduction" className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
              <FileText className="h-4 w-4 text-primary" />
              <span className="text-sm text-foreground">Introduction</span>
              <ChevronRight className="h-4 w-4 ml-auto text-muted-foreground" />
            </a>
            <a href="#architecture" className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
              <Layers className="h-4 w-4 text-primary" />
              <span className="text-sm text-foreground">Architecture</span>
              <ChevronRight className="h-4 w-4 ml-auto text-muted-foreground" />
            </a>
            <a href="#lstm" className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
              <Brain className="h-4 w-4 text-primary" />
              <span className="text-sm text-foreground">Modele LSTM</span>
              <ChevronRight className="h-4 w-4 ml-auto text-muted-foreground" />
            </a>
            <a href="#guide" className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
              <Settings className="h-4 w-4 text-primary" />
              <span className="text-sm text-foreground">Guide d'utilisation</span>
              <ChevronRight className="h-4 w-4 ml-auto text-muted-foreground" />
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Introduction Section */}
      <section id="introduction">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <FileText className="h-5 w-5 text-primary" />
              1. Introduction
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Presentation du Projet</h3>
              <p className="text-muted-foreground leading-relaxed">
                CryptoAI est une plateforme web innovante de prediction du prix du Bitcoin utilisant des reseaux 
                de neurones recurrents de type LSTM (Long Short-Term Memory). Cette application permet aux utilisateurs 
                de visualiser les donnees de marche en temps reel, d'entrainer un modele d'intelligence artificielle 
                directement dans le navigateur, et d'obtenir des predictions pour les periodes futures.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Technologies Utilisees</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-primary text-primary">Next.js 16</Badge>
                <Badge variant="outline" className="border-primary text-primary">TypeScript</Badge>
                <Badge variant="outline" className="border-primary text-primary">TensorFlow.js</Badge>
                <Badge variant="outline" className="border-primary text-primary">Recharts</Badge>
                <Badge variant="outline" className="border-primary text-primary">Tailwind CSS</Badge>
                <Badge variant="outline" className="border-primary text-primary">shadcn/ui</Badge>
                <Badge variant="outline" className="border-primary text-primary">Binance API</Badge>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Objectifs du Projet</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 mt-1 text-primary flex-shrink-0" />
                  <span><strong className="text-foreground">Comprendre les reseaux LSTM</strong> : Implementation pratique d'un modele de deep learning pour la prediction de series temporelles financieres.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 mt-1 text-primary flex-shrink-0" />
                  <span><strong className="text-foreground">Application Web Moderne</strong> : Demonstration de l'integration d'algorithmes d'IA dans une interface web interactive.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 mt-1 text-primary flex-shrink-0" />
                  <span><strong className="text-foreground">Analyse de Donnees Financieres</strong> : Collecte, traitement et visualisation de donnees de marche cryptocurrency.</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Architecture Section */}
      <section id="architecture">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Layers className="h-5 w-5 text-primary" />
              2. Architecture Technique
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Structure du Projet</h3>
              <div className="bg-secondary rounded-lg p-4 font-mono text-sm text-muted-foreground overflow-x-auto">
                <pre>{`cryptoai/
├── app/
│   ├── page.tsx              # Tableau de bord principal
│   ├── prediction/page.tsx   # Page de prediction IA
│   ├── historical/page.tsx   # Donnees historiques
│   ├── about/page.tsx        # Page A propos
│   └── documentation/page.tsx# Cette page
├── components/
│   ├── navigation.tsx        # Barre de navigation
│   ├── price-chart.tsx       # Graphique des prix
│   └── volume-chart.tsx      # Graphique des volumes
├── lib/
│   ├── binance-api.ts        # Client API Binance
│   ├── lstm-model.ts         # Implementation LSTM
│   └── types.ts              # Types TypeScript`}</pre>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Flux de Donnees</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="bg-secondary rounded-lg p-4 text-center">
                  <Database className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="font-medium text-foreground">Binance API</p>
                  <p className="text-xs text-muted-foreground mt-1">Source des donnees</p>
                </div>
                <div className="bg-secondary rounded-lg p-4 text-center">
                  <Cpu className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="font-medium text-foreground">Traitement</p>
                  <p className="text-xs text-muted-foreground mt-1">Normalisation & LSTM</p>
                </div>
                <div className="bg-secondary rounded-lg p-4 text-center">
                  <BarChart3 className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="font-medium text-foreground">Visualisation</p>
                  <p className="text-xs text-muted-foreground mt-1">Graphiques & UI</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Dashboard Features */}
      <section id="dashboard">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <BarChart3 className="h-5 w-5 text-primary" />
              3. Tableau de Bord
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground">
              Le tableau de bord offre une vue d'ensemble complete du marche Bitcoin avec les fonctionnalites suivantes :
            </p>
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-secondary rounded-lg p-4">
                <h4 className="font-semibold text-foreground mb-2">Prix en Temps Reel</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Prix actuel BTC/USDT</li>
                  <li>• Variation sur 24 heures</li>
                  <li>• Plus haut / Plus bas 24h</li>
                </ul>
              </div>
              <div className="bg-secondary rounded-lg p-4">
                <h4 className="font-semibold text-foreground mb-2">Indicateurs de Marche</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Volume des echanges 24h</li>
                  <li>• Volatilite sur 30 jours</li>
                  <li>• Niveaux Support/Resistance</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Calculs Techniques</h3>
              <div className="bg-secondary rounded-lg p-4 font-mono text-sm text-muted-foreground">
                <p className="mb-2"><strong className="text-foreground">Volatilite :</strong></p>
                <p className="mb-4">Volatilite = Ecart-type(Rendements) x racine(30)</p>
                <p className="mb-2"><strong className="text-foreground">Support/Resistance :</strong></p>
                <p>Resistance = max(Prix sur 14 periodes)</p>
                <p>Support = min(Prix sur 14 periodes)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* LSTM Model Section */}
      <section id="lstm">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Brain className="h-5 w-5 text-primary" />
              4. Le Modele LSTM en Detail
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Qu'est-ce qu'un LSTM ?</h3>
              <p className="text-muted-foreground leading-relaxed">
                LSTM (Long Short-Term Memory) est un type de reseau de neurones recurrent (RNN) concu pour 
                apprendre les dependances a long terme dans les sequences de donnees. Contrairement aux RNN 
                classiques, les LSTM peuvent retenir des informations sur de longues periodes grace a leur 
                architecture de "portes" (gates).
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Parametres du Modele</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-4 text-foreground">Parametre</th>
                      <th className="text-left py-2 px-4 text-foreground">Valeur</th>
                      <th className="text-left py-2 px-4 text-foreground">Description</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-b border-border/50">
                      <td className="py-2 px-4">Lookback</td>
                      <td className="py-2 px-4"><Badge variant="secondary">80</Badge></td>
                      <td className="py-2 px-4">Periodes passees utilisees</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-2 px-4">Prediction</td>
                      <td className="py-2 px-4"><Badge variant="secondary">9</Badge></td>
                      <td className="py-2 px-4">Periodes futures predites</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-2 px-4">Couches LSTM</td>
                      <td className="py-2 px-4"><Badge variant="secondary">3</Badge></td>
                      <td className="py-2 px-4">Profondeur du reseau</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-2 px-4">Unites</td>
                      <td className="py-2 px-4"><Badge variant="secondary">30</Badge></td>
                      <td className="py-2 px-4">Neurones par couche</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-2 px-4">Dropout</td>
                      <td className="py-2 px-4"><Badge variant="secondary">20%</Badge></td>
                      <td className="py-2 px-4">Regularisation</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-2 px-4">Epochs</td>
                      <td className="py-2 px-4"><Badge variant="secondary">100</Badge></td>
                      <td className="py-2 px-4">Cycles d'entrainement</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4">Optimiseur</td>
                      <td className="py-2 px-4"><Badge variant="secondary">Adam</Badge></td>
                      <td className="py-2 px-4">Algorithme d'optimisation</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Architecture du Reseau</h3>
              <div className="bg-secondary rounded-lg p-4 font-mono text-sm text-center text-muted-foreground">
                <p className="text-primary font-bold mb-2">Input (80 periodes)</p>
                <p>↓</p>
                <p className="my-2">LSTM (30 unites) → Dropout (0.2)</p>
                <p>↓</p>
                <p className="my-2">LSTM (30 unites) → Dropout (0.2)</p>
                <p>↓</p>
                <p className="my-2">LSTM (30 unites)</p>
                <p>↓</p>
                <p className="my-2">Dense (1 unite)</p>
                <p>↓</p>
                <p className="text-success font-bold mt-2">Output (Prix predit)</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Les Portes LSTM</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="bg-secondary rounded-lg p-3 text-center">
                  <p className="font-semibold text-foreground">Forget Gate</p>
                  <p className="text-xs text-muted-foreground mt-1">Decide quoi oublier</p>
                </div>
                <div className="bg-secondary rounded-lg p-3 text-center">
                  <p className="font-semibold text-foreground">Input Gate</p>
                  <p className="text-xs text-muted-foreground mt-1">Decide quoi stocker</p>
                </div>
                <div className="bg-secondary rounded-lg p-3 text-center">
                  <p className="font-semibold text-foreground">Cell State</p>
                  <p className="text-xs text-muted-foreground mt-1">Memoire a long terme</p>
                </div>
                <div className="bg-secondary rounded-lg p-3 text-center">
                  <p className="font-semibold text-foreground">Output Gate</p>
                  <p className="text-xs text-muted-foreground mt-1">Determine la sortie</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Pourquoi LSTM pour la Finance ?</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 bg-secondary rounded-lg p-3">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Memoire longue</p>
                    <p className="text-xs text-muted-foreground">Capture les tendances sur plusieurs periodes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-secondary rounded-lg p-3">
                  <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Non-linearite</p>
                    <p className="text-xs text-muted-foreground">Modelise les relations complexes</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* User Guide Section */}
      <section id="guide">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Settings className="h-5 w-5 text-primary" />
              5. Guide d'Utilisation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Demarrage Rapide</h3>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">1</div>
                  <div>
                    <p className="font-medium text-foreground">Acceder au Tableau de Bord</p>
                    <p className="text-sm text-muted-foreground">Le dashboard charge automatiquement les donnees actuelles du marche Bitcoin.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">2</div>
                  <div>
                    <p className="font-medium text-foreground">Charger les Donnees</p>
                    <p className="text-sm text-muted-foreground">Dans "Prediction IA", cliquez sur "Charger les donnees" pour recuperer 500 periodes historiques.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">3</div>
                  <div>
                    <p className="font-medium text-foreground">Entrainer le Modele</p>
                    <p className="text-sm text-muted-foreground">Cliquez sur "Entrainer le modele". L'entrainement prend 1-3 minutes selon votre appareil.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">4</div>
                  <div>
                    <p className="font-medium text-foreground">Obtenir une Prediction</p>
                    <p className="text-sm text-muted-foreground">Apres l'entrainement, cliquez sur "Faire une prediction" pour voir les 9 prochaines periodes.</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Interpretation des Resultats</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-success/10 border border-success/30 rounded-lg p-3">
                  <p className="font-medium text-success">Prediction Verte</p>
                  <p className="text-sm text-muted-foreground mt-1">Le modele anticipe une hausse du prix</p>
                </div>
                <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3">
                  <p className="font-medium text-destructive">Prediction Rouge</p>
                  <p className="text-sm text-muted-foreground mt-1">Le modele anticipe une baisse du prix</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Warnings Section */}
      <section id="warnings">
        <Card className="bg-card border-destructive/30 border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              6. Limitations et Avertissements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-destructive/10 rounded-lg p-4">
              <p className="font-semibold text-destructive mb-2">AVERTISSEMENT IMPORTANT</p>
              <p className="text-sm text-muted-foreground">
                Cette application est fournie a des fins educatives et de demonstration uniquement. 
                Les predictions generees ne constituent pas des conseils financiers. Ne prenez jamais 
                de decisions d'investissement basees uniquement sur ces predictions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Facteurs Non Modelises</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-destructive"></span>
                  Actualites et evenements
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-destructive"></span>
                  Sentiment du marche
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-destructive"></span>
                  Regulations gouvernementales
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-destructive"></span>
                  Mouvements des baleines
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Bonnes Pratiques</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Utilisez cette application comme outil d'apprentissage</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Combinez avec d'autres methodes d'analyse (fondamentale, technique)</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Ne jamais investir plus que ce que vous pouvez vous permettre de perdre</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Consultez un conseiller financier pour les decisions d'investissement</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* References */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <ExternalLink className="h-5 w-5 text-primary" />
            References et Ressources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            <a 
              href="https://www.tensorflow.org/js" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <span className="text-sm text-foreground">TensorFlow.js Documentation</span>
              <ExternalLink className="h-4 w-4 ml-auto text-muted-foreground" />
            </a>
            <a 
              href="https://binance-docs.github.io/apidocs" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <span className="text-sm text-foreground">Binance API Documentation</span>
              <ExternalLink className="h-4 w-4 ml-auto text-muted-foreground" />
            </a>
            <a 
              href="https://nextjs.org/docs" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <span className="text-sm text-foreground">Next.js Documentation</span>
              <ExternalLink className="h-4 w-4 ml-auto text-muted-foreground" />
            </a>
            <a 
              href="https://colah.github.io/posts/2015-08-Understanding-LSTMs/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <span className="text-sm text-foreground">Understanding LSTM Networks</span>
              <ExternalLink className="h-4 w-4 ml-auto text-muted-foreground" />
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center text-sm text-muted-foreground">
        <p>Document genere pour le projet CryptoAI - Plateforme de Prediction Bitcoin</p>
        <p>Version 1.0 - Mars 2026</p>
      </div>
    </div>
  )
}
