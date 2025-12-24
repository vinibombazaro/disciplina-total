"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Play, Pause, CheckCircle2, Timer } from "lucide-react"
import { UserProfile, Mission } from "../types"

interface WorkoutViewProps {
  userProfile: UserProfile
  mission: Mission
  onComplete: () => void
  onBack: () => void
}

export function WorkoutView({ userProfile, mission, onComplete, onBack }: WorkoutViewProps) {
  const [isActive, setIsActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(mission.duration * 60)
  const [currentExercise, setCurrentExercise] = useState(0)

  const exercises = getExercisesForLevel(userProfile.fitnessLevel, mission.type)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      handleComplete()
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft])

  const handleComplete = () => {
    setIsActive(false)
    onComplete()
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const progress = ((mission.duration * 60 - timeLeft) / (mission.duration * 60)) * 100

  return (
    <div className="min-h-screen bg-slate-900 p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="hover:bg-slate-800 text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-white">{mission.type}</h1>
          <p className="text-sm text-gray-300">{mission.duration} minutos</p>
        </div>
      </div>

      {/* Timer Card */}
      <div className="bg-gradient-to-br from-orange-500/20 to-red-600/20 border border-orange-500/30 rounded-2xl p-8 mb-6 text-center">
        <div className="mb-4">
          <Timer className="w-12 h-12 text-orange-400 mx-auto mb-2" />
          <p className="text-sm text-gray-300 mb-2">Tempo Restante</p>
          <p className="text-6xl font-bold tracking-tight text-white">{formatTime(timeLeft)}</p>
        </div>
        
        <Progress value={progress} className="h-3 bg-slate-800 mb-6" />

        <Button
          onClick={() => setIsActive(!isActive)}
          className={`w-full h-14 text-lg font-semibold ${
            isActive
              ? "bg-slate-700 hover:bg-slate-600 text-white"
              : "bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
          }`}
        >
          {isActive ? (
            <>
              <Pause className="w-5 h-5 mr-2" />
              Pausar
            </>
          ) : timeLeft === mission.duration * 60 ? (
            <>
              <Play className="w-5 h-5 mr-2" />
              Iniciar Treino
            </>
          ) : (
            <>
              <Play className="w-5 h-5 mr-2" />
              Continuar
            </>
          )}
        </Button>
      </div>

      {/* Exercise List */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6">
        <h2 className="text-lg font-bold mb-4 text-white">Exercícios de Hoje</h2>
        <div className="space-y-3">
          {exercises.map((exercise, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border transition-all ${
                index === currentExercise && isActive
                  ? "bg-orange-500/10 border-orange-500/50"
                  : "bg-slate-900 border-slate-700"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold mb-1 text-white">{exercise.name}</h3>
                  <p className="text-sm text-gray-300">
                    {exercise.sets && exercise.reps && `${exercise.sets}x${exercise.reps} repetições`}
                    {exercise.duration && `${exercise.duration} segundos`}
                    {exercise.rest && ` • ${exercise.rest}s descanso`}
                  </p>
                </div>
                {index < currentExercise && (
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
        <h3 className="font-semibold mb-3 text-white">Instruções</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-orange-400 mt-1">•</span>
            <span>Execute cada exercício com atenção à forma correta</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-400 mt-1">•</span>
            <span>Respeite os intervalos de descanso entre séries</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-400 mt-1">•</span>
            <span>Mantenha a respiração controlada durante todo o treino</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-400 mt-1">•</span>
            <span>Se sentir dor, pare imediatamente e consulte um profissional</span>
          </li>
        </ul>
      </div>

      {/* Motivational Message */}
      <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
        <p className="text-sm text-red-200 font-semibold text-center">
          "A dor é temporária. Desistir é permanente. Continue."
        </p>
      </div>
    </div>
  )
}

function getExercisesForLevel(level: string, type: string) {
  if (type === "Caminhada") {
    return [
      { name: "Aquecimento", duration: 120 },
      { name: "Caminhada em ritmo moderado", duration: 480 },
      { name: "Alongamento final", duration: 120 }
    ]
  }

  if (type === "Corrida") {
    return [
      { name: "Aquecimento (caminhada)", duration: 180 },
      { name: "Corrida leve", duration: 600 },
      { name: "Desaquecimento (caminhada)", duration: 120 }
    ]
  }

  // Treino Funcional
  if (level === "beginner") {
    return [
      { name: "Polichinelos", sets: 3, reps: 10, rest: 30 },
      { name: "Agachamento", sets: 3, reps: 12, rest: 30 },
      { name: "Flexão de joelhos", sets: 3, reps: 8, rest: 30 },
      { name: "Prancha", sets: 3, duration: 20, rest: 30 }
    ]
  }

  if (level === "intermediate") {
    return [
      { name: "Burpees", sets: 3, reps: 10, rest: 30 },
      { name: "Agachamento com salto", sets: 3, reps: 15, rest: 30 },
      { name: "Flexão tradicional", sets: 3, reps: 12, rest: 30 },
      { name: "Prancha lateral", sets: 3, duration: 30, rest: 30 },
      { name: "Mountain climbers", sets: 3, reps: 20, rest: 30 }
    ]
  }

  // Advanced
  return [
    { name: "Burpees com flexão", sets: 4, reps: 15, rest: 20 },
    { name: "Pistol squat", sets: 4, reps: 10, rest: 20 },
    { name: "Flexão diamante", sets: 4, reps: 15, rest: 20 },
    { name: "Prancha com elevação", sets: 4, duration: 45, rest: 20 },
    { name: "Jump lunges", sets: 4, reps: 20, rest: 20 },
    { name: "Handstand hold", sets: 3, duration: 30, rest: 30 }
  ]
}
