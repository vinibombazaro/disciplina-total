"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Wind, Brain, Heart, CheckCircle2 } from "lucide-react"

interface AnxietyModeViewProps {
  onComplete: () => void
  onBack: () => void
}

export function AnxietyModeView({ onComplete, onBack }: AnxietyModeViewProps) {
  const [isActive, setIsActive] = useState(false)
  const [currentPhase, setCurrentPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutos
  const [cycleCount, setCycleCount] = useState(0)

  const breathingCycle = {
    inhale: 4,
    hold: 4,
    exhale: 6
  }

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

  useEffect(() => {
    if (!isActive) return

    const phaseInterval = setInterval(() => {
      setCurrentPhase((phase) => {
        if (phase === "inhale") return "hold"
        if (phase === "hold") return "exhale"
        setCycleCount((count) => count + 1)
        return "inhale"
      })
    }, currentPhase === "inhale" ? breathingCycle.inhale * 1000 : currentPhase === "hold" ? breathingCycle.hold * 1000 : breathingCycle.exhale * 1000)

    return () => clearInterval(phaseInterval)
  }, [isActive, currentPhase])

  const handleComplete = () => {
    setIsActive(false)
    onComplete()
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const progress = ((300 - timeLeft) / 300) * 100

  const getPhaseText = () => {
    switch (currentPhase) {
      case "inhale":
        return "Inspire profundamente"
      case "hold":
        return "Segure o ar"
      case "exhale":
        return "Expire lentamente"
    }
  }

  const getPhaseColor = () => {
    switch (currentPhase) {
      case "inhale":
        return "from-blue-500 to-cyan-600"
      case "hold":
        return "from-purple-500 to-blue-600"
      case "exhale":
        return "from-green-500 to-teal-600"
    }
  }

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
          <h1 className="text-2xl font-bold text-white">Modo Ansiedade</h1>
          <p className="text-sm text-gray-300">Respiração guiada para controle mental</p>
        </div>
      </div>

      {/* Breathing Circle */}
      <div className="flex items-center justify-center mb-8">
        <div className="relative">
          <div
            className={`w-64 h-64 rounded-full bg-gradient-to-br ${getPhaseColor()} transition-all duration-1000 flex items-center justify-center ${
              isActive ? "scale-110 opacity-100" : "scale-100 opacity-50"
            }`}
            style={{
              transform: isActive
                ? currentPhase === "inhale"
                  ? "scale(1.2)"
                  : currentPhase === "exhale"
                  ? "scale(0.9)"
                  : "scale(1.1)"
                : "scale(1)",
              transition: "transform 4s ease-in-out"
            }}
          >
            <div className="text-center">
              <Wind className="w-12 h-12 text-white mx-auto mb-2" />
              <p className="text-white text-lg font-semibold">{getPhaseText()}</p>
              {isActive && (
                <p className="text-white/80 text-sm mt-2">
                  {currentPhase === "inhale" && `${breathingCycle.inhale}s`}
                  {currentPhase === "hold" && `${breathingCycle.hold}s`}
                  {currentPhase === "exhale" && `${breathingCycle.exhale}s`}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Timer and Progress */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-300 mb-1">Tempo Restante</p>
            <p className="text-3xl font-bold text-white">{formatTime(timeLeft)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-300 mb-1">Ciclos</p>
            <p className="text-3xl font-bold text-purple-500">{cycleCount}</p>
          </div>
        </div>
        
        <Progress value={progress} className="h-2 bg-slate-900" />
      </div>

      {/* Control Button */}
      <Button
        onClick={() => setIsActive(!isActive)}
        className={`w-full h-14 text-lg font-semibold mb-6 ${
          isActive
            ? "bg-slate-700 hover:bg-slate-600 text-white"
            : "bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white"
        }`}
      >
        {isActive ? "Pausar Sessão" : timeLeft === 300 ? "Iniciar Sessão" : "Continuar"}
      </Button>

      {/* Benefits */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6">
        <h3 className="font-semibold mb-4 text-white">Benefícios da Respiração Guiada</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Brain className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-1 text-white">Clareza Mental</h4>
              <p className="text-xs text-gray-300">Reduz pensamentos acelerados e melhora o foco</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-1 text-white">Controle Emocional</h4>
              <p className="text-xs text-gray-300">Diminui ansiedade e estresse imediato</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Wind className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-1 text-white">Equilíbrio Físico</h4>
              <p className="text-xs text-gray-300">Regula batimentos cardíacos e pressão arterial</p>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
        <h3 className="font-semibold mb-3 text-white">Como Fazer</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-purple-500 mt-1">1.</span>
            <span>Sente-se confortavelmente com a coluna ereta</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500 mt-1">2.</span>
            <span>Inspire pelo nariz quando o círculo expandir</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500 mt-1">3.</span>
            <span>Segure o ar quando o círculo estabilizar</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500 mt-1">4.</span>
            <span>Expire pela boca quando o círculo contrair</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500 mt-1">5.</span>
            <span>Mantenha o foco apenas na respiração</span>
          </li>
        </ul>
      </div>

      {/* Motivational Message */}
      <div className="mt-6 p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl">
        <p className="text-sm text-purple-200 font-semibold text-center">
          "Controle sua respiração. Controle sua mente. Controle sua vida."
        </p>
      </div>
    </div>
  )
}
