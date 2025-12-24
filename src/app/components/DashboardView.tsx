"use client"

import { UserProfile, DailyMission } from "../types"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Flame, Target, Trophy, Zap, Clock, CheckCircle2, Circle, AlertCircle, MessageSquare, Share2 } from "lucide-react"

interface DashboardViewProps {
  userProfile: UserProfile
  dailyMission: DailyMission
  onNavigate: (view: "workout" | "diet" | "anxiety" | "profile" | "challenges") => void
  onShowFeedback?: () => void
  onShowShare?: () => void
}

export function DashboardView({ userProfile, dailyMission, onNavigate, onShowFeedback, onShowShare }: DashboardViewProps) {
  const allMissionsComplete = dailyMission.physical.completed && dailyMission.mental.completed
  const progressPercentage = ((userProfile.xp % 500) / 500) * 100

  return (
    <div className="min-h-screen bg-slate-900 p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Olá, {userProfile.name}</h1>
          <p className="text-gray-300 text-sm">
            {allMissionsComplete 
              ? "Missões completas. Descanse e volte amanhã." 
              : "Suas missões de hoje estão esperando."}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onShowShare}
            className="w-10 h-10 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center hover:border-orange-500/50 transition-all"
          >
            <Share2 className="w-5 h-5 text-gray-300" />
          </button>
          <button
            onClick={onShowFeedback}
            className="w-10 h-10 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center hover:border-orange-500/50 transition-all"
          >
            <MessageSquare className="w-5 h-5 text-gray-300" />
          </button>
        </div>
      </div>

      {/* Streak Card */}
      <div className="bg-gradient-to-br from-orange-500/20 to-red-600/20 border border-orange-500/30 rounded-2xl p-6 mb-6 transform transition-all hover:scale-[1.02]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center animate-pulse">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-300">Sequência Atual</p>
              <p className="text-3xl font-bold text-white">{userProfile.streak} dias</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-300">Nível</p>
            <p className="text-2xl font-bold text-orange-400">{userProfile.level}</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-300">
            <span>XP: {userProfile.xp % 500}/500</span>
            <span>Próximo nível</span>
          </div>
          <Progress value={progressPercentage} className="h-2 bg-slate-800" />
        </div>
      </div>

      {/* Daily Missions */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Missões Diárias</h2>
          {allMissionsComplete ? (
            <div className="flex items-center gap-2 text-green-400 text-sm animate-in fade-in duration-300">
              <CheckCircle2 className="w-4 h-4" />
              <span>Completo</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-orange-400 text-sm animate-pulse">
              <AlertCircle className="w-4 h-4" />
              <span>Pendente</span>
            </div>
          )}
        </div>

        <div className="space-y-3">
          {/* Physical Mission */}
          <div 
            className={`p-4 rounded-xl border transition-all transform hover:scale-[1.02] ${
              dailyMission.physical.completed
                ? "bg-green-500/10 border-green-500/30"
                : "bg-slate-800 border-slate-700 hover:border-orange-500/50 cursor-pointer hover:shadow-lg"
            }`}
            onClick={() => !dailyMission.physical.completed && onNavigate("workout")}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                {dailyMission.physical.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-500" />
                )}
                <div>
                  <h3 className="font-semibold text-white">{dailyMission.physical.type}</h3>
                  <p className="text-sm text-gray-300">{dailyMission.physical.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-300">
                <Clock className="w-4 h-4" />
                <span>{dailyMission.physical.duration}min</span>
              </div>
            </div>
            {!dailyMission.physical.completed && (
              <Button 
                className="w-full mt-3 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white transition-all transform hover:scale-105"
                onClick={() => onNavigate("workout")}
              >
                Iniciar Treino
              </Button>
            )}
          </div>

          {/* Mental Mission */}
          <div 
            className={`p-4 rounded-xl border transition-all transform hover:scale-[1.02] ${
              dailyMission.mental.completed
                ? "bg-green-500/10 border-green-500/30"
                : "bg-slate-800 border-slate-700 hover:border-orange-500/50 cursor-pointer hover:shadow-lg"
            }`}
            onClick={() => !dailyMission.mental.completed && onNavigate("anxiety")}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                {dailyMission.mental.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-500" />
                )}
                <div>
                  <h3 className="font-semibold text-white">{dailyMission.mental.type}</h3>
                  <p className="text-sm text-gray-300">{dailyMission.mental.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-300">
                <Clock className="w-4 h-4" />
                <span>{dailyMission.mental.duration}min</span>
              </div>
            </div>
            {!dailyMission.mental.completed && (
              <Button 
                className="w-full mt-3 bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white transition-all transform hover:scale-105"
                onClick={() => onNavigate("anxiety")}
              >
                Iniciar Sessão
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Button
          variant="outline"
          className="h-24 flex flex-col items-center justify-center gap-2 bg-slate-800/80 border-slate-600 hover:border-orange-400 hover:bg-slate-700 text-gray-100 transition-all transform hover:scale-105"
          onClick={() => onNavigate("diet")}
        >
          <Target className="w-7 h-7 text-orange-400" />
          <span className="text-base font-semibold">Dieta</span>
        </Button>
        
        <Button
          variant="outline"
          className="h-24 flex flex-col items-center justify-center gap-2 bg-slate-800/80 border-slate-600 hover:border-orange-400 hover:bg-slate-700 text-gray-100 transition-all transform hover:scale-105"
          onClick={() => onNavigate("challenges")}
        >
          <Trophy className="w-7 h-7 text-orange-400" />
          <span className="text-base font-semibold">Desafios</span>
        </Button>
      </div>

      {/* Stats */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 transition-all hover:border-slate-600">
        <h3 className="font-semibold mb-4 text-white">Estatísticas</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center transform transition-all hover:scale-110">
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Zap className="w-6 h-6 text-orange-400" />
            </div>
            <p className="text-2xl font-bold text-white">{userProfile.totalWorkouts}</p>
            <p className="text-xs text-gray-300">Treinos</p>
          </div>
          <div className="text-center transform transition-all hover:scale-110">
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Flame className="w-6 h-6 text-orange-400" />
            </div>
            <p className="text-2xl font-bold text-white">{userProfile.streak}</p>
            <p className="text-xs text-gray-300">Dias</p>
          </div>
          <div className="text-center transform transition-all hover:scale-110">
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Trophy className="w-6 h-6 text-orange-400" />
            </div>
            <p className="text-2xl font-bold text-white">{userProfile.badges.length}</p>
            <p className="text-xs text-gray-300">Conquistas</p>
          </div>
        </div>
      </div>

      {/* Motivational Message */}
      {!allMissionsComplete && (
        <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl animate-in fade-in duration-500">
          <p className="text-sm text-red-200 font-semibold text-center">
            "Não existe amanhã. Existe apenas hoje. Aja agora."
          </p>
        </div>
      )}
    </div>
  )
}
