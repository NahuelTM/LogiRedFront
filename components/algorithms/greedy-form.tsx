"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Play, Loader2 } from "lucide-react"

interface GreedyResult {
  montoOriginal: number
  resto: number
  cambio: Record<string, number>
  totalEntregado: number
}

export default function GreedyForm() {
  const [monto, setMonto] = useState("1250")
  const [denominaciones, setDenominaciones] = useState<Record<string, string>>({
    "1000": "5",
    "500": "10",
    "200": "20",
    "100": "50",
  })
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<GreedyResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const denomsAsNumbers: Record<string, number> = {}
      Object.entries(denominaciones).forEach(([key, value]) => {
        denomsAsNumbers[key] = Number.parseInt(value)
      })

      const response = await fetch("http://localhost:8082/algoritmos/greedy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          monto: Number.parseFloat(monto),
          denominaciones: denomsAsNumbers,
        }),
      })

      if (!response.ok) throw new Error("Error en la solicitud")
      const data = await response.json()
      setResults(data)
    } catch (err) {
      setError("Error al ejecutar Greedy. Verifica que el backend esté corriendo.")
    } finally {
      setLoading(false)
    }
  }

  const updateDenominacion = (denom: string, cantidad: string) => {
    setDenominaciones((prev) => ({ ...prev, [denom]: cantidad }))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Greedy - Cambio de Moneda</CardTitle>
              <CardDescription>Algoritmo voraz para dar cambio con mínima cantidad de billetes</CardDescription>
            </div>
            <Badge variant="secondary">O(n log n)</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="monto">Monto a Cambiar ($)</Label>
              <Input
                id="monto"
                type="number"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                placeholder="1250"
                step="0.01"
              />
            </div>

            <div className="space-y-2">
              <Label>Denominaciones Disponibles</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                {Object.entries(denominaciones).map(([denom, cantidad]) => (
                  <div key={denom} className="flex items-center gap-2">
                    <span className="w-16 text-sm text-muted-foreground">${denom}</span>
                    <Input
                      type="number"
                      value={cantidad}
                      onChange={(e) => updateDenominacion(denom, e.target.value)}
                      placeholder="0"
                      min="0"
                      className="flex-1"
                    />
                    <span className="text-xs text-muted-foreground">unidades</span>
                  </div>
                ))}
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
                  Calcular Cambio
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
            <CardTitle>Resultado</CardTitle>
            <CardDescription>Cambio calculado con estrategia greedy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Monto Original</p>
                <p className="text-xl font-bold text-foreground">${results.montoOriginal}</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Total Entregado</p>
                <p className="text-xl font-bold text-primary">${results.totalEntregado}</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Resto</p>
                <p className={`text-xl font-bold ${results.resto > 0 ? "text-destructive" : "text-green-500"}`}>
                  ${results.resto}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Billetes Utilizados:</p>
              {Object.entries(results.cambio).length > 0 ? (
                <div className="space-y-2">
                  {Object.entries(results.cambio).map(([denom, cantidad]) => (
                    <div
                      key={denom}
                      className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
                    >
                      <span className="font-medium text-foreground">${denom}</span>
                      <Badge variant="outline">{cantidad} billetes</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No se utilizaron billetes</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
