"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, User, Trophy, TrendingUp, Award, Settings } from "lucide-react"
import { UserProfile } from "../types"

interface ProfileViewProps {
  userProfile: UserProfile
  onBack: () => void
  onUpdateProfile: (profile: UserProfile) => void
}

export function ProfileView({ userProfile, onBack, onUpdateProfile }: ProfileViewProps) {
  const badges = [
    { id: "first_workout", name: "Primeiro Treino", icon: "🎯", unlocked: userProfile.totalWorkouts >= 1 },
    { id: "week_streak", name: "7 Dias Seguidos", icon: "🔥", unlocked: userProfile.streak >= 7 },
    { id: "month_streak", name: "30 Dias Seguidos", icon: "💪", unlocked: userProfile.streak >= 30 },
    { id: "workout_10", name: "10 Treinos", icon: "⚡", unlocked: userProfile.totalWorkouts >= 10 },
    { id: "workout_30", name: "30 Treinos", icon: "🏆", unlocked: userProfile.totalWorkouts >= 30 },
    { id: "workout_100", name: "100 Treinos", icon: "👑", unlocked: userProfile.totalWorkouts >= 100 },
    { id: "level_5", name: "Nível 5", icon: "🌟", unlocked: userProfile.level >= 5 },
    { id: "level_10", name: "Nível 10", icon: "💎", unlocked: userProfile.level >= 10 },
  ]

  const handleReset = () => {
    if (confirm("Tem certeza que deseja resetar seu progresso? Esta ação não pode ser desfeita.")) {
      localStorage.removeItem("userProfile")
      window.location.reload()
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
          <h1 className="text-2xl font-bold text-white">Perfil</h1>
          <p className="text-sm text-gray-300">Seu progresso e conquistas</p>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-orange-500/20 to-red-600/20 border border-orange-500/30 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{userProfile.name}</h2>
            <p className="text-gray-300">Nível {userProfile.level} • {userProfile.xp} XP</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-orange-500/30">
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-500">{userProfile.streak}</p>
            <p className="text-xs text-gray-300">Dias Seguidos</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-500">{userProfile.totalWorkouts}</p>
            <p className="text-xs text-gray-300">Treinos</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-500">{badges.filter(b => b.unlocked).length}</p>
            <p className="text-xs text-gray-300">Conquistas</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2 text-white">
          <TrendingUp className="w-5 h-5 text-orange-500" />
          Estatísticas
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Objetivo</span>
            <span className="font-semibold text-white">
              {userProfile.goal === "lose_weight" && "Perder Peso"}
              {userProfile.goal === "gain_muscle" && "Ganhar Massa"}
              {userProfile.goal === "maintain" && "Manter Forma"}
              {userProfile.goal === "improve_health" && "Melhorar Saúde"}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Nível de Treino</span>
            <span className="font-semibold capitalize text-white">{userProfile.fitnessLevel}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Peso</span>
            <span className="font-semibold text-white">{userProfile.weight} kg</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Altura</span>
            <span className="font-semibold text-white">{userProfile.height} cm</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Idade</span>
            <span className="font-semibold text-white">{userProfile.age} anos</span>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2 text-white">
          <Trophy className="w-5 h-5 text-orange-500" />
          Conquistas ({badges.filter(b => b.unlocked).length}/{badges.length})
        </h3>
        
        <div className="grid grid-cols-4 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center p-3 border transition-all ${
                badge.unlocked
                  ? "bg-orange-500/10 border-orange-500/30"
                  : "bg-slate-900 border-slate-700 opacity-40"
              }`}
            >
              <span className="text-3xl mb-1">{badge.icon}</span>
              <span className="text-xs text-center font-semibold text-white">{badge.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Supplements */}
      {userProfile.useSupplements && userProfile.supplements && userProfile.supplements.length > 0 && (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6">
          <h3 className="font-semibold mb-4 text-white">Suplementos em Uso</h3>
          <div className="flex flex-wrap gap-2">
            {userProfile.supplements.map((supplement, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/30 rounded-full text-sm text-white"
              >
                {supplement}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-3">
        <Button
          variant="outline"
          className="w-full bg-red-600 border-red-500 hover:bg-red-700 text-white text-base font-semibold py-5 h-auto"
          onClick={() => alert("Funcionalidade em desenvolvimento")}
        >
          <Settings className="w-4 h-4 mr-2" />
          Editar Perfil
        </Button>
        
        <Button
          variant="outline"
          className="w-full bg-red-600 border-red-500 hover:bg-red-700 text-white text-base font-semibold py-5 h-auto"
          onClick={handleReset}
        >
          Resetar Progresso
        </Button>
      </div>

      {/* Motivational Quote */}
      <div className="mt-6 p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl">
        <p className="text-sm text-orange-200 font-semibold text-center">
          "Você não é definido por onde começou, mas por onde está disposto a chegar."
        </p>
      </div>
    </div>
  )
}
