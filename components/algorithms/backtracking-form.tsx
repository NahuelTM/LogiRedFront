"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Play, Loader2, CheckCircle2, XCircle } from "lucide-react"

interface BacktrackingResult {
  objetivo: number
  encontrado: boolean
  solucion: number[]
  suma: number
}

export default function BacktrackingForm() {
  const [valores, setValores] = useState("3,34,4,12,5,2")
  const [objetivo, setObjetivo] = useState("9")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<BacktrackingResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const valoresArray = valores.split(",").map((v) => Number.parseInt(v.trim()))

      const response = await fetch("http://localhost:8082/algoritmos/backtracking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          valores: valoresArray,
          objetivo: Number.parseInt(objetivo),
        }),
      })

      if (!response.ok) throw new Error("Error en la solicitud")
      const data = await response.json()
      setResult(data)
    } catch (err: any) {
      setError(err.message || "Error al ejecutar Backtracking. Verifica que el backend esté corriendo.")
    } finally {
      setLoading(false)
    }
  }

  const valoresArray = valores.split(",").map((v) => Number.parseInt(v.trim()))

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Backtracking - Subset Sum</CardTitle>
              <CardDescription>Encuentra un subconjunto que sume exactamente el objetivo</CardDescription>
            </div>
            <Badge variant="secondary">O(2^n)</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="valores">Valores Disponibles (separados por coma)</Label>
              <Input
                id="valores"
                value={valores}
                onChange={(e) => setValores(e.target.value)}
                placeholder="3,34,4,12,5,2"
              />
              <p className="text-xs text-muted-foreground">Ejemplo: 3,34,4,12,5,2</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="objetivo">Suma Objetivo</Label>
              <Input
                id="objetivo"
                type="number"
                value={objetivo}
                onChange={(e) => setObjetivo(e.target.value)}
                placeholder="9"
                min="1"
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Buscando...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Buscar Subconjunto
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

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {result.encontrado ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  Solución Encontrada
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-destructive" />
                  No Hay Solución
                </>
              )}
            </CardTitle>
            <CardDescription>Objetivo: {result.objetivo}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.encontrado ? (
              <>
                <div className="rounded-lg bg-green-500/10 p-4">
                  <p className="text-sm text-muted-foreground">Suma Alcanzada</p>
                  <p className="text-3xl font-bold text-green-500">{result.suma}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">Valores Seleccionados:</p>
                  <div className="flex flex-wrap gap-2">
                    {result.solucion.map((index, i) => (
                      <Badge key={i} variant="outline" className="text-base">
                        {valoresArray[index]}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">Índices: [{result.solucion.join(", ")}]</p>
                </div>
              </>
            ) : (
              <div className="rounded-lg bg-destructive/10 p-4 text-center">
                <p className="text-sm text-muted-foreground">
                  No existe un subconjunto que sume exactamente {result.objetivo}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
