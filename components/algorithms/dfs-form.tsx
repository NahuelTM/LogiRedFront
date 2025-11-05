"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Play, Loader2 } from "lucide-react"

interface DFSResult {
  almacen: string
  profundidad: number
}

export default function DFSForm() {
  const [origen, setOrigen] = useState("Buenos Aires")
  const [profundidadMaxima, setProfundidadMaxima] = useState("2")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<DFSResult[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await fetch("http://localhost:8082/algoritmos/dfs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origen,
          profundidadMaxima: Number.parseInt(profundidadMaxima),
        }),
      })

      if (!response.ok) throw new Error("Error en la solicitud")
      const data = await response.json()
      setResults(data)
    } catch (err) {
      setError("Error al ejecutar DFS. Verifica que el backend esté corriendo.")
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
              <CardTitle>DFS - Búsqueda en Profundidad</CardTitle>
              <CardDescription>Explora el grafo en profundidad siguiendo cada rama</CardDescription>
            </div>
            <Badge variant="secondary">O(V + E)</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="origen">Almacén Origen</Label>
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
                <Label htmlFor="profundidad">Profundidad Máxima</Label>
                <Input
                  id="profundidad"
                  type="number"
                  value={profundidadMaxima}
                  onChange={(e) => setProfundidadMaxima(e.target.value)}
                  placeholder="2"
                  min="1"
                />
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Ejecutando...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Ejecutar DFS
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
            <CardTitle>Resultados</CardTitle>
            <CardDescription>Almacenes explorados desde {origen}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {results.map((result, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                >
                  <p className="font-medium text-foreground">{result.almacen}</p>
                  <Badge variant="outline">Profundidad: {result.profundidad}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
