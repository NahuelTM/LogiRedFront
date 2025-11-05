"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Play, Loader2, ArrowRight } from "lucide-react"

interface DijkstraResult {
  sourceNodeName: string
  targetNodeName: string
  totalCost: number
  nodeNames: string[]
  costs: number[]
}

export default function DijkstraForm() {
  const [origen, setOrigen] = useState("Buenos Aires")
  const [destino, setDestino] = useState("Mendoza")
  const [metrica, setMetrica] = useState("distancia")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<DijkstraResult[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await fetch("http://localhost:8082/algoritmos/dijkstra", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ origen, destino, metrica }),
      })

      if (!response.ok) throw new Error("Error en la solicitud")
      const data = await response.json()
      setResults(data)
    } catch (err) {
      setError("Error al ejecutar Dijkstra. Verifica que el backend esté corriendo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Dijkstra - Camino Más Corto</CardTitle>
              <CardDescription>Encuentra la ruta óptima entre dos almacenes</CardDescription>
            </div>
            <Badge variant="secondary">O((V+E) log V)</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="origen">Origen</Label>
                <Select value={origen} onValueChange={setOrigen}>
                  <SelectTrigger id="origen">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Buenos Aires">Buenos Aires</SelectItem>
                    <SelectItem value="Rosario">Rosario</SelectItem>
                    <SelectItem value="Cordoba">Córdoba</SelectItem>
                    <SelectItem value="Mendoza">Mendoza</SelectItem>
                    <SelectItem value="La Plata">La Plata</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="destino">Destino</Label>
                <Select value={destino} onValueChange={setDestino}>
                  <SelectTrigger id="destino">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Buenos Aires">Buenos Aires</SelectItem>
                    <SelectItem value="Rosario">Rosario</SelectItem>
                    <SelectItem value="Cordoba">Córdoba</SelectItem>
                    <SelectItem value="Mendoza">Mendoza</SelectItem>
                    <SelectItem value="La Plata">La Plata</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="metrica">Métrica</Label>
                <Select value={metrica} onValueChange={setMetrica}>
                  <SelectTrigger id="metrica">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="distancia">Distancia (km)</SelectItem>
                    <SelectItem value="tiempo">Tiempo (min)</SelectItem>
                    <SelectItem value="costo">Costo ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Calculando...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Calcular Ruta Óptima
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-sm text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {results && results[0] && (
        <Card>
          <CardHeader>
            <CardTitle>Ruta Óptima</CardTitle>
            <CardDescription>
              De {results[0].sourceNodeName} a {results[0].targetNodeName}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-primary/10 p-4">
              <p className="text-sm text-muted-foreground">Costo Total</p>
              <p className="text-3xl font-bold text-primary">
                {results[0].totalCost.toFixed(1)}{" "}
                <span className="text-lg">{metrica === "distancia" ? "km" : metrica === "tiempo" ? "min" : "$"}</span>
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Camino:</p>
              <div className="flex flex-wrap items-center gap-2">
                {results[0].nodeNames.map((node, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Badge variant="outline" className="text-sm">
                      {node}
                    </Badge>
                    {index < results[0].nodeNames.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Costos Acumulados:</p>
              <div className="space-y-1">
                {results[0].nodeNames.map((node, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{node}</span>
                    <span className="font-mono text-foreground">
                      {results[0].costs[index].toFixed(1)}{" "}
                      {metrica === "distancia" ? "km" : metrica === "tiempo" ? "min" : "$"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
