"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Trophy, Users, Target, Clock, TrendingUp, Award, Dumbbell } from "lucide-react"
import { UserProfile, Challenge } from "../types"

interface ChallengesViewProps {
  userProfile: UserProfile
  onBack: () => void
}

export function ChallengesView({ userProfile, onBack }: ChallengesViewProps) {
  const [activeTab, setActiveTab] = useState<"active" | "available" | "completed">("active")
  
  const challenges = generateChallenges(userProfile)
  const activeChallenges = challenges.filter(c => c.progress > 0 && c.progress < c.goal)
  const availableChallenges = challenges.filter(c => c.progress === 0)
  const completedChallenges = challenges.filter(c => c.progress >= c.goal)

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
          <h1 className="text-2xl font-bold text-white">Desafios</h1>
          <p className="text-sm text-gray-300">Supere seus limites</p>
        </div>
      </div>

      {/* Stats Card */}
      <div className="bg-gradient-to-br from-purple-500/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-6 mb-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Trophy className="w-6 h-6 text-purple-500" />
            </div>
            <p className="text-2xl font-bold text-white">{completedChallenges.length}</p>
            <p className="text-xs text-gray-300">Completos</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Target className="w-6 h-6 text-orange-500" />
            </div>
            <p className="text-2xl font-bold text-white">{activeChallenges.length}</p>
            <p className="text-xs text-gray-300">Ativos</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-white">{userProfile.level}</p>
            <p className="text-xs text-gray-300">Ranking</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 bg-slate-800 p-1 rounded-xl border border-slate-700">
        <button
          onClick={() => setActiveTab("active")}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "active"
              ? "bg-orange-500 text-white"
              : "text-gray-400 hover:text-gray-300"
          }`}
        >
          Ativos ({activeChallenges.length})
        </button>
        <button
          onClick={() => setActiveTab("available")}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "available"
              ? "bg-orange-500 text-white"
              : "text-gray-400 hover:text-gray-300"
          }`}
        >
          Disponíveis ({availableChallenges.length})
        </button>
        <button
          onClick={() => setActiveTab("completed")}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "completed"
              ? "bg-orange-500 text-white"
              : "text-gray-400 hover:text-gray-300"
          }`}
        >
          Completos ({completedChallenges.length})
        </button>
      </div>

      {/* Challenges List */}
      <div className="space-y-4">
        {activeTab === "active" && activeChallenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} status="active" />
        ))}
        
        {activeTab === "available" && availableChallenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} status="available" />
        ))}
        
        {activeTab === "completed" && completedChallenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} status="completed" />
        ))}

        {((activeTab === "active" && activeChallenges.length === 0) ||
          (activeTab === "available" && availableChallenges.length === 0) ||
          (activeTab === "completed" && completedChallenges.length === 0)) && (
          <div className="text-center py-12">
            <Trophy className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-400">
              {activeTab === "active" && "Nenhum desafio ativo no momento"}
              {activeTab === "available" && "Nenhum desafio disponível"}
              {activeTab === "completed" && "Nenhum desafio completado ainda"}
            </p>
          </div>
        )}
      </div>

      {/* Leaderboard Section */}
      <div className="mt-6 bg-slate-800 rounded-2xl p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">Ranking Semanal</h3>
          <TrendingUp className="w-5 h-5 text-orange-500" />
        </div>
        
        <div className="space-y-3">
          {[
            { rank: 1, name: "Você", xp: userProfile.xp, streak: userProfile.streak },
            { rank: 2, name: "Alex M.", xp: 2340, streak: 45 },
            { rank: 3, name: "Maria S.", xp: 2180, streak: 38 },
            { rank: 4, name: "João P.", xp: 1950, streak: 32 },
            { rank: 5, name: "Ana L.", xp: 1820, streak: 28 }
          ].map((user) => (
            <div
              key={user.rank}
              className={`flex items-center justify-between p-3 rounded-xl ${
                user.name === "Você"
                  ? "bg-orange-500/10 border border-orange-500/30"
                  : "bg-slate-900"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                  user.rank === 1 ? "bg-yellow-500/20 text-yellow-500" :
                  user.rank === 2 ? "bg-gray-400/20 text-gray-400" :
                  user.rank === 3 ? "bg-orange-500/20 text-orange-500" :
                  "bg-slate-800 text-gray-400"
                }`}>
                  {user.rank}
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">{user.name}</p>
                  <p className="text-xs text-gray-400">{user.streak} dias de sequência</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-orange-500">{user.xp}</p>
                <p className="text-xs text-gray-400">XP</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ChallengeCard({ challenge, status }: { challenge: Challenge; status: "active" | "available" | "completed" }) {
  const progress = (challenge.progress / challenge.goal) * 100

  return (
    <div className={`rounded-2xl p-5 border ${
      status === "completed"
        ? "bg-green-500/10 border-green-500/30"
        : "bg-slate-800 border-slate-700"
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            challenge.type === "individual"
              ? "bg-orange-500/20"
              : "bg-blue-500/20"
          }`}>
            {challenge.type === "individual" ? (
              <Target className="w-6 h-6 text-orange-500" />
            ) : (
              <Users className="w-6 h-6 text-blue-500" />
            )}
          </div>
          <div>
            <h3 className="font-semibold mb-1 text-white">{challenge.name}</h3>
            <p className="text-sm text-gray-300">{challenge.description}</p>
          </div>
        </div>
        {status === "completed" && (
          <Award className="w-6 h-6 text-green-500 flex-shrink-0" />
        )}
      </div>

      {status !== "available" && (
        <div className="mb-3">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-300">Progresso</span>
            <span className="font-semibold text-white">
              {challenge.progress}/{challenge.goal}
            </span>
          </div>
          <Progress value={progress} className="h-2 bg-slate-900" />
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-slate-700">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 text-gray-300">
            <Clock className="w-4 h-4" />
            <span>{challenge.duration} dias</span>
          </div>
          {challenge.type === "community" && challenge.participants && (
            <div className="flex items-center gap-1 text-gray-300">
              <Users className="w-4 h-4" />
              <span>{challenge.participants} pessoas</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-orange-500" />
          <span className="text-sm font-semibold text-orange-500">+{challenge.reward.xp} XP</span>
        </div>
      </div>

      {status === "available" && (
        <Button className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white">
          Aceitar Desafio
        </Button>
      )}
    </div>
  )
}

function generateChallenges(profile: UserProfile): Challenge[] {
  const baseExerciseChallenges = [
    {
      id: "flexoes_100",
      name: "100 Flexões",
      description: "Complete 100 flexões ao longo de 7 dias",
      type: "individual" as const,
      duration: 7,
      goal: 100,
      progress: 0,
      reward: { xp: 500, badge: "pushup_master" }
    },
    {
      id: "abdominais_200",
      name: "200 Abdominais",
      description: "Complete 200 abdominais em 7 dias",
      type: "individual" as const,
      duration: 7,
      goal: 200,
      progress: 0,
      reward: { xp: 500, badge: "abs_warrior" }
    },
    {
      id: "agachamentos_150",
      name: "150 Agachamentos",
      description: "Complete 150 agachamentos em 7 dias",
      type: "individual" as const,
      duration: 7,
      goal: 150,
      progress: 0,
      reward: { xp: 500, badge: "squat_king" }
    },
    {
      id: "burpees_50",
      name: "50 Burpees",
      description: "Complete 50 burpees ao longo de 5 dias",
      type: "individual" as const,
      duration: 5,
      goal: 50,
      progress: 0,
      reward: { xp: 400, badge: "burpee_beast" }
    }
  ]

  const gymChallenges = profile.goesToGym ? [
    {
      id: "supino_challenge",
      name: "Desafio Supino",
      description: "Complete 20 séries de supino em 7 dias",
      type: "individual" as const,
      duration: 7,
      goal: 20,
      progress: 0,
      reward: { xp: 600, badge: "bench_master" }
    },
    {
      id: "leg_day_warrior",
      name: "Guerreiro do Leg Day",
      description: "Complete 5 treinos de perna completos",
      type: "individual" as const,
      duration: 14,
      goal: 5,
      progress: 0,
      reward: { xp: 800, badge: "leg_warrior" }
    }
  ] : []

  return [
    {
      id: "1",
      name: "Sequência de Ferro",
      description: "Complete 7 dias consecutivos sem falhar",
      type: "individual",
      duration: 7,
      goal: 7,
      progress: profile.streak >= 7 ? 7 : profile.streak,
      reward: { xp: 500, badge: "iron_streak" }
    },
    {
      id: "2",
      name: "30 Treinos",
      description: "Complete 30 treinos físicos",
      type: "individual",
      duration: 60,
      goal: 30,
      progress: profile.totalWorkouts,
      reward: { xp: 1000, badge: "workout_master" }
    },
    ...baseExerciseChallenges,
    ...gymChallenges,
    {
      id: "3",
      name: "Maratona Mental",
      description: "Complete 20 sessões de respiração",
      type: "individual",
      duration: 30,
      goal: 20,
      progress: 0,
      reward: { xp: 750, badge: "mental_warrior" }
    },
    {
      id: "4",
      name: "Desafio Comunitário",
      description: "Participe do desafio semanal com a comunidade",
      type: "community",
      duration: 7,
      goal: 7,
      progress: 0,
      participants: 1247,
      reward: { xp: 300 }
    },
    {
      id: "5",
      name: "Disciplina Total",
      description: "30 dias sem quebrar a sequência",
      type: "individual",
      duration: 30,
      goal: 30,
      progress: 0,
      reward: { xp: 2500, badge: "discipline_master" }
    },
    {
      id: "6",
      name: "Evolução Constante",
      description: "Suba 5 níveis de disciplina",
      type: "individual",
      duration: 90,
      goal: 5,
      progress: profile.level - 1,
      reward: { xp: 1500, badge: "level_up" }
    }
  ]
}
