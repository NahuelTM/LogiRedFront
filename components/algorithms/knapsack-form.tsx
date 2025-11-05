"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Play, Loader2 } from "lucide-react"

export default function KnapsackForm() {
  const [capacidad, setCapacidad] = useState("50")
  const [pesos, setPesos] = useState("10,20,30")
  const [valores, setValores] = useState("60,100,120")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const pesosArray = pesos.split(",").map((p) => Number.parseInt(p.trim()))
      const valoresArray = valores.split(",").map((v) => Number.parseInt(v.trim()))

      if (pesosArray.length !== valoresArray.length) {
        throw new Error("La cantidad de pesos y valores debe ser igual")
      }

      const response = await fetch("http://localhost:8082/algoritmos/knapsack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pesos: pesosArray,
          valores: valoresArray,
          capacidad: Number.parseInt(capacidad),
        }),
      })

      if (!response.ok) throw new Error("Error en la solicitud")
      const data = await response.json()
      setResult(data)
    } catch (err: any) {
      setError(err.message || "Error al ejecutar Knapsack. Verifica que el backend esté corriendo.")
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
              <CardTitle>Knapsack - Problema de la Mochila</CardTitle>
              <CardDescription>Maximiza el valor sin exceder la capacidad</CardDescription>
            </div>
            <Badge variant="secondary">O(n × W)</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="capacidad">Capacidad del Camión (kg)</Label>
              <Input
                id="capacidad"
                type="number"
                value={capacidad}
                onChange={(e) => setCapacidad(e.target.value)}
                placeholder="50"
                min="1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pesos">Pesos de Items (kg, separados por coma)</Label>
              <Input id="pesos" value={pesos} onChange={(e) => setPesos(e.target.value)} placeholder="10,20,30" />
              <p className="text-xs text-muted-foreground">Ejemplo: 10,20,30</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="valores">Valores de Items ($, separados por coma)</Label>
              <Input
                id="valores"
                value={valores}
                onChange={(e) => setValores(e.target.value)}
                placeholder="60,100,120"
              />
              <p className="text-xs text-muted-foreground">Ejemplo: 60,100,120</p>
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
                  Resolver Knapsack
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

      {result !== null && (
        <Card>
          <CardHeader>
            <CardTitle>Valor Máximo Alcanzable</CardTitle>
            <CardDescription>Solución óptima con programación dinámica</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">Valor Total</p>
              <p className="text-4xl font-bold text-primary">${result}</p>
              <p className="mt-2 text-xs text-muted-foreground">Capacidad utilizada: máximo {capacidad}kg</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
