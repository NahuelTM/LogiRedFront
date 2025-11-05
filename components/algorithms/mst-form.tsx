"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Loader2 } from "lucide-react"

interface MSTEdge {
  source: string
  target: string
  weight: number
}

export default function MSTForm() {
  const [metrica, setMetrica] = useState("distancia")
  const [algorithm, setAlgorithm] = useState<"prim" | "kruskal">("prim")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<MSTEdge[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const endpoint = algorithm === "prim" ? "mst" : "kruskal"
      const response = await fetch(`http://localhost:8082/algoritmos/${endpoint}/${metrica}`)

      if (!response.ok) throw new Error("Error en la solicitud")
      const data = await response.json()
      setResults(data)
    } catch (err) {
      setError(`Error al ejecutar ${algorithm.toUpperCase()}. Verifica que el backend esté corriendo.`)
    } finally {
      setLoading(false)
    }
  }

  const totalWeight = results?.reduce((sum, edge) => sum + edge.weight, 0) || 0

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>MST - Árbol de Expansión Mínima</CardTitle>
              <CardDescription>Conecta todos los almacenes con el menor costo total</CardDescription>
            </div>
            <Badge variant="secondary">O(E log V)</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={algorithm} onValueChange={(v) => setAlgorithm(v as "prim" | "kruskal")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="prim">Prim</TabsTrigger>
              <TabsTrigger value="kruskal">Kruskal</TabsTrigger>
            </TabsList>
          </Tabs>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="metrica">Métrica a Minimizar</Label>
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

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Calculando...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Calcular MST con {algorithm === "prim" ? "Prim" : "Kruskal"}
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

      {results && (
        <Card>
          <CardHeader>
            <CardTitle>Árbol de Expansión Mínima</CardTitle>
            <CardDescription>Algoritmo: {algorithm === "prim" ? "Prim" : "Kruskal"}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-primary/10 p-4">
              <p className="text-sm text-muted-foreground">Peso Total</p>
              <p className="text-3xl font-bold text-primary">
                {totalWeight.toFixed(1)}{" "}
                <span className="text-lg">{metrica === "distancia" ? "km" : metrica === "tiempo" ? "min" : "$"}</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{results.length} aristas</p>
            </div>

            <div className="space-y-2">
              {results.map((edge, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{edge.source}</Badge>
                    <span className="text-muted-foreground">→</span>
                    <Badge variant="outline">{edge.target}</Badge>
                  </div>
                  <span className="font-mono text-sm text-foreground">
                    {edge.weight.toFixed(1)} {metrica === "distancia" ? "km" : metrica === "tiempo" ? "min" : "$"}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
