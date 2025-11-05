"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"

export default function HealthCheck() {
  const [status, setStatus] = useState<"checking" | "up" | "down">("checking")
  const [loading, setLoading] = useState(false)

  const checkHealth = async () => {
    setLoading(true)
    try {
      const response = await fetch("http://localhost:8082/algoritmos/health")
      if (response.ok) {
        setStatus("up")
      } else {
        setStatus("down")
      }
    } catch (error) {
      setStatus("down")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkHealth()
  }, [])

  return (
    <div className="flex items-center gap-2">
      <Badge variant={status === "up" ? "default" : status === "down" ? "destructive" : "secondary"}>
        {status === "up" ? "● Conectado" : status === "down" ? "● Desconectado" : "● Verificando..."}
      </Badge>
      <Button variant="ghost" size="icon" onClick={checkHealth} disabled={loading} className="h-8 w-8">
        <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
      </Button>
    </div>
  )
}
