"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Play, Loader2 } from "lucide-react"

interface Entrega {
  id: string
  destino: string
  urgencia: number
  distancia: number
  valor: number
}

export default function QuicksortForm() {
  const [criterio, setCriterio] = useState("urgencia")
  const [entregas, setEntregas] = useState<Entrega[]>([
    { id: "E001", destino: "Mendoza", urgencia: 5, distancia: 1350, valor: 50000 },
    { id: "E002", destino: "La Plata", urgencia: 9, distancia: 60, valor: 5000 },
    { id: "E003", destino: "Rosario", urgencia: 7, distancia: 300, valor: 25000 },
    { id: "E004", destino: "Cordoba", urgencia: 3, distancia: 700, valor: 35000 },
  ])
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<Entrega[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await fetch("http://localhost:8082/algoritmos/quicksort", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entregas, criterio }),
      })

      if (!response.ok) throw new Error("Error en la solicitud")
      const data = await response.json()
      setResults(data)
    } catch (err) {
      setError("Error al ejecutar Quicksort. Verifica que el backend esté corriendo.")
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
              <CardTitle>Quicksort - Ordenamiento</CardTitle>
              <CardDescription>Ordena entregas usando divide y vencerás</CardDescription>
            </div>
            <Badge variant="secondary">O(n log n)</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="criterio">Criterio de Ordenamiento</Label>
              <Select value={criterio} onValueChange={setCriterio}>
                <SelectTrigger id="criterio">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgencia">Urgencia (mayor primero)</SelectItem>
                  <SelectItem value="distancia">Distancia (menor primero)</SelectItem>
                  <SelectItem value="valor">Valor (mayor primero)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Entregas a Ordenar</Label>
              <div className="space-y-2">
                {entregas.map((entrega, index) => (
                  <div key={index} className="rounded-lg border border-border bg-muted/50 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">{entrega.id}</span>
                      <Badge variant="outline">{entrega.destino}</Badge>
                    </div>
                    <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
                      <span>Urgencia: {entrega.urgencia}</span>
                      <span>Distancia: {entrega.distancia}km</span>
                      <span>Valor: ${entrega.valor}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Ordenando...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Ordenar con Quicksort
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
            <CardTitle>Entregas Ordenadas</CardTitle>
            <CardDescription>Por {criterio}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {results.map((entrega, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary">{index + 1}</Badge>
                    <div>
                      <p className="font-medium text-foreground">
                        {entrega.id} - {entrega.destino}
                      </p>
                      <div className="flex gap-3 text-xs text-muted-foreground">
                        <span>Urgencia: {entrega.urgencia}</span>
                        <span>Distancia: {entrega.distancia}km</span>
                        <span>Valor: ${entrega.valor}</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline">
                    {criterio === "urgencia" && entrega.urgencia}
                    {criterio === "distancia" && `${entrega.distancia}km`}
                    {criterio === "valor" && `$${entrega.valor}`}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
