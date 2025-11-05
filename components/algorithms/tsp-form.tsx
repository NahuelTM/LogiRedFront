"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Play, Loader2, ArrowRight } from "lucide-react"

interface TSPResult {
  origen: string
  ruta: string[]
  costoTotal: number
  almacenesVisitados: number
}

const almacenesDisponibles = ["Rosario", "Cordoba", "Mendoza", "La Plata"]

export default function TSPForm() {
  const [origen, setOrigen] = useState("Buenos Aires")
  const [almacenesSeleccionados, setAlmacenesSeleccionados] = useState<string[]>(["Rosario", "Cordoba"])
  const [metrica, setMetrica] = useState("distancia")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<TSPResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const toggleAlmacen = (almacen: string) => {
    setAlmacenesSeleccionados((prev) =>
      prev.includes(almacen) ? prev.filter((a) => a !== almacen) : [...prev, almacen],
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (almacenesSeleccionados.length === 0) {
      setError("Selecciona al menos un almacén para visitar")
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch("http://localhost:8082/algoritmos/tsp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origen,
          almacenes: almacenesSeleccionados,
          metrica,
        }),
      })

      if (!response.ok) throw new Error("Error en la solicitud")
      const data = await response.json()
      setResult(data)
    } catch (err: any) {
      setError(err.message || "Error al ejecutar TSP. Verifica que el backend esté corriendo.")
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
              <CardTitle>TSP - Problema del Viajante</CardTitle>
              <CardDescription>Encuentra la ruta más corta que visita todos los almacenes</CardDescription>
            </div>
            <Badge variant="secondary">Exponencial</Badge>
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

            <div className="space-y-2">
              <Label>Almacenes a Visitar</Label>
              <div className="space-y-2 rounded-lg border border-border p-4">
                {almacenesDisponibles.map((almacen) => (
                  <div key={almacen} className="flex items-center space-x-2">
                    <Checkbox
                      id={almacen}
                      checked={almacenesSeleccionados.includes(almacen)}
                      onCheckedChange={() => toggleAlmacen(almacen)}
                    />
                    <label
                      htmlFor={almacen}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {almacen}
                    </label>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">Seleccionados: {almacenesSeleccionados.length}</p>
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Calculando ruta óptima...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Resolver TSP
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
            <CardTitle>Ruta Óptima Encontrada</CardTitle>
            <CardDescription>Circuito completo desde {result.origen}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-primary/10 p-4">
              <p className="text-sm text-muted-foreground">Costo Total del Circuito</p>
              <p className="text-3xl font-bold text-primary">
                {result.costoTotal.toFixed(1)}{" "}
                <span className="text-lg">{metrica === "distancia" ? "km" : metrica === "tiempo" ? "min" : "$"}</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{result.almacenesVisitados} almacenes visitados</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Ruta Completa:</p>
              <div className="flex flex-wrap items-center gap-2">
                {result.ruta.map((almacen, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Badge
                      variant={index === 0 || index === result.ruta.length - 1 ? "default" : "outline"}
                      className="text-sm"
                    >
                      {almacen}
                    </Badge>
                    {index < result.ruta.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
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
