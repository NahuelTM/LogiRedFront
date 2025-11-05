"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Network, Route, Zap } from "lucide-react"
import BFSForm from "@/components/algorithms/bfs-form"
import DFSForm from "@/components/algorithms/dfs-form"
import DijkstraForm from "@/components/algorithms/dijkstra-form"
import MSTForm from "@/components/algorithms/mst-form"
import GreedyForm from "@/components/algorithms/greedy-form"
import QuicksortForm from "@/components/algorithms/quicksort-form"
import KnapsackForm from "@/components/algorithms/knapsack-form"
import BacktrackingForm from "@/components/algorithms/backtracking-form"
import TSPForm from "@/components/algorithms/tsp-form"
import HealthCheck from "@/components/health-check"

const algorithmCategories = [
  {
    id: "graph",
    name: "Grafos",
    icon: Network,
    algorithms: [
      { id: "bfs", name: "BFS", description: "Búsqueda en Amplitud", complexity: "O(V + E)" },
      { id: "dfs", name: "DFS", description: "Búsqueda en Profundidad", complexity: "O(V + E)" },
    ],
  },
  {
    id: "optimization",
    name: "Optimización",
    icon: Route,
    algorithms: [
      { id: "dijkstra", name: "Dijkstra", description: "Camino más corto", complexity: "O((V+E) log V)" },
      { id: "mst", name: "MST", description: "Árbol de Expansión Mínima", complexity: "O(E log V)" },
      { id: "tsp", name: "TSP", description: "Problema del Viajante", complexity: "Exponencial" },
    ],
  },
  {
    id: "classic",
    name: "Clásicos",
    icon: Zap,
    algorithms: [
      { id: "greedy", name: "Greedy", description: "Cambio de Moneda", complexity: "O(n log n)" },
      { id: "quicksort", name: "Quicksort", description: "Ordenamiento", complexity: "O(n log n)" },
      { id: "knapsack", name: "Knapsack", description: "Problema de la Mochila", complexity: "O(n × W)" },
      { id: "backtracking", name: "Backtracking", description: "Subset Sum", complexity: "O(2^n)" },
    ],
  },
]

export default function Home() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("bfs")

  const renderAlgorithmForm = () => {
    switch (selectedAlgorithm) {
      case "bfs":
        return <BFSForm />
      case "dfs":
        return <DFSForm />
      case "dijkstra":
        return <DijkstraForm />
      case "mst":
        return <MSTForm />
      case "greedy":
        return <GreedyForm />
      case "quicksort":
        return <QuicksortForm />
      case "knapsack":
        return <KnapsackForm />
      case "backtracking":
        return <BacktrackingForm />
      case "tsp":
        return <TSPForm />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Activity className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">LogiRed Optimizer</h1>
                <p className="text-sm text-muted-foreground">Visualizador de Algoritmos</p>
              </div>
            </div>
            <HealthCheck />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          {/* Sidebar */}
          <aside className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Categorías</CardTitle>
                <CardDescription>Selecciona un algoritmo para ejecutar</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {algorithmCategories.map((category) => {
                  const Icon = category.icon
                  return (
                    <div key={category.id} className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <Icon className="h-4 w-4 text-primary" />
                        {category.name}
                      </div>
                      <div className="space-y-1 pl-6">
                        {category.algorithms.map((algo) => (
                          <button
                            key={algo.id}
                            onClick={() => setSelectedAlgorithm(algo.id)}
                            className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                              selectedAlgorithm === algo.id
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            }`}
                          >
                            <div className="font-medium">{algo.name}</div>
                            <div className="text-xs opacity-80">{algo.description}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Información</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-muted-foreground">
                <p>
                  Backend: <span className="text-foreground">Spring Boot + Neo4j</span>
                </p>
                <p>
                  Puerto: <span className="text-foreground">8082</span>
                </p>
                <p>
                  Almacenes: <span className="text-foreground">5</span>
                </p>
                <p>
                  Rutas: <span className="text-foreground">10</span>
                </p>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main>{renderAlgorithmForm()}</main>
        </div>
      </div>
    </div>
  )
}
