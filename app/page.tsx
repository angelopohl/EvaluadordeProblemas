"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Thermometer, Heart, Users, Shield, AlertTriangle, CheckCircle, BarChart3 } from "lucide-react"

interface Problem {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  category: string
}

const problems: Problem[] = [
  {
    id: "climate",
    title: "Cambio Climático",
    description:
      "Preocupación global que moviliza a la sociedad peruana debido a sus impactos en ecosistemas y calidad de vida.",
    icon: <Thermometer className="h-6 w-6" />,
    category: "Ambiental",
  },
  {
    id: "health",
    title: "Salud Pública",
    description: "Deficiencias en servicios de salud y retos en la gestión frente a pandemias y enfermedades crónicas.",
    icon: <Heart className="h-6 w-6" />,
    category: "Social",
  },
  {
    id: "inequality",
    title: "Desigualdad Social",
    description:
      "La brecha socioeconómica y la pobreza constituyen un problema relevante que coincide con preocupaciones mundiales.",
    icon: <Users className="h-6 w-6" />,
    category: "Económico",
  },
  {
    id: "gender-violence",
    title: "Violencia de Género",
    description:
      "La violencia contra las mujeres y la intolerancia social son temas de gran preocupación global y nacional.",
    icon: <Shield className="h-6 w-6" />,
    category: "Social",
  },
  {
    id: "security",
    title: "Conflictos y Seguridad",
    description:
      "La inseguridad ciudadana representa una problemática que coincide con preocupaciones sociales generales.",
    icon: <AlertTriangle className="h-6 w-6" />,
    category: "Seguridad",
  },
]

const scaleLabels = [
  "Muy Bajo",
  "Bajo",
  "Moderado Bajo",
  "Moderado",
  "Moderado Alto",
  "Alto",
  "Muy Alto",
  "Crítico",
  "Extremo",
  "Máximo",
]

export default function ProblemEvaluator() {
  const [ratings, setRatings] = useState<Record<string, number>>({})
  const [currentProblem, setCurrentProblem] = useState<string | null>(null)
  const [showResults, setShowResults] = useState(false)

  const handleRatingChange = (problemId: string, value: number[]) => {
    setRatings((prev) => ({ ...prev, [problemId]: value[0] }))
  }

  const handleSubmit = () => {
    if (Object.keys(ratings).length === problems.length) {
      setShowResults(true)
    }
  }

  const getAverageRating = () => {
    const values = Object.values(ratings)
    return values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0
  }

  const getRatingColor = (rating: number) => {
    if (rating <= 3) return "bg-green-500"
    if (rating <= 6) return "bg-yellow-500"
    if (rating <= 8) return "bg-orange-500"
    return "bg-red-500"
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-primary mx-auto" />
            <h1 className="text-3xl font-bold text-foreground">Evaluación Completada</h1>
            <p className="text-muted-foreground">Gracias por tu participación en la evaluación de problemas sociales</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Resumen de Resultados
              </CardTitle>
              <CardDescription>Promedio general: {getAverageRating().toFixed(1)}/10</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {problems.map((problem) => {
                const rating = ratings[problem.id] || 0
                return (
                  <div key={problem.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {problem.icon}
                        <span className="font-medium">{problem.title}</span>
                      </div>
                      <Badge variant="secondary">{rating}/10</Badge>
                    </div>
                    <Progress value={rating * 10} className="h-2" />
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <div className="text-center">
            <Button
              onClick={() => {
                setShowResults(false)
                setRatings({})
                setCurrentProblem(null)
              }}
              variant="outline"
            >
              Realizar Nueva Evaluación
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Evaluador de Problemas Sociales</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Evalúa la gravedad de los principales problemas sociales en Perú usando una escala del 1 al 10
          </p>
          <div className="flex justify-center">
            <Badge variant="secondary" className="text-sm">
              {Object.keys(ratings).length}/{problems.length} evaluaciones completadas
            </Badge>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          {problems.map((problem) => {
            const isRated = problem.id in ratings
            const rating = ratings[problem.id] || 5

            return (
              <Card
                key={problem.id}
                className={`transition-all duration-200 ${
                  currentProblem === problem.id ? "ring-2 ring-primary" : ""
                } ${isRated ? "bg-muted/50" : ""}`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">{problem.icon}</div>
                      <div>
                        <CardTitle className="text-lg">{problem.title}</CardTitle>
                        <Badge variant="outline" className="mt-1">
                          {problem.category}
                        </Badge>
                      </div>
                    </div>
                    {isRated && <CheckCircle className="h-5 w-5 text-primary" />}
                  </div>
                  <CardDescription className="text-sm leading-relaxed">{problem.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Nivel de Preocupación:</span>
                      <span className="text-lg font-bold text-primary">{rating}/10</span>
                    </div>

                    <Slider
                      value={[rating]}
                      onValueChange={(value) => handleRatingChange(problem.id, value)}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full"
                      onFocus={() => setCurrentProblem(problem.id)}
                      onBlur={() => setCurrentProblem(null)}
                    />

                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>1 - Muy Bajo</span>
                      <span>5 - Moderado</span>
                      <span>10 - Máximo</span>
                    </div>

                    {isRated && (
                      <div className="text-center">
                        <Badge variant="secondary" className={`${getRatingColor(rating)} text-white`}>
                          {scaleLabels[rating - 1]}
                        </Badge>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center space-y-4">
          <Progress value={(Object.keys(ratings).length / problems.length) * 100} className="max-w-md mx-auto" />
          <Button
            onClick={handleSubmit}
            disabled={Object.keys(ratings).length !== problems.length}
            size="lg"
            className="px-8"
          >
            {Object.keys(ratings).length === problems.length
              ? "Ver Resultados"
              : `Completa ${problems.length - Object.keys(ratings).length} evaluaciones más`}
          </Button>
        </div>
      </div>
    </div>
  )
}
