"use client"

import { useState, useEffect } from "react"
import { DashboardView } from "./components/DashboardView"
import { OnboardingView } from "./components/OnboardingView"
import { WorkoutView } from "./components/WorkoutView"
import { DietView } from "./components/DietView"
import { AnxietyModeView } from "./components/AnxietyModeView"
import { ProfileView } from "./components/ProfileView"
import { ChallengesView } from "./components/ChallengesView"
import { CommunityView } from "./components/CommunityView"
import { Navigation } from "./components/Navigation"
import { FeedbackModal } from "./components/FeedbackModal"
import { AchievementNotification } from "./components/AchievementNotification"
import { ShareModal } from "./components/ShareModal"
import { LoadingState } from "./components/LoadingState"
import { UserProfile, DailyMission, ExerciseSet } from "./types"
import { useToast } from "@/hooks/use-toast"

export default function Home() {
  const [currentView, setCurrentView] = useState<"onboarding" | "dashboard" | "workout" | "diet" | "anxiety" | "profile" | "challenges" | "community">("onboarding")
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [dailyMission, setDailyMission] = useState<DailyMission | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [showShare, setShowShare] = useState(false)
  const [newBadge, setNewBadge] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    // Carregar perfil do localStorage
    const savedProfile = localStorage.getItem("userProfile")
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile))
      setCurrentView("dashboard")
      generateDailyMission(JSON.parse(savedProfile))
    }
    setIsLoading(false)

    // Simular notificação de lembrete
    const notificationTimer = setTimeout(() => {
      if (savedProfile) {
        const profile = JSON.parse(savedProfile)
        const lastCompletion = new Date(profile.lastCompletionDate)
        const today = new Date()
        const diffHours = Math.abs(today.getTime() - lastCompletion.getTime()) / 36e5

        if (diffHours > 20) {
          toast({
            title: "⏰ Lembrete de Disciplina",
            description: "Suas missões diárias estão esperando. Não quebre sua sequência!",
            duration: 5000,
          })
        }
      }
    }, 3000)

    return () => clearTimeout(notificationTimer)
  }, [])

  const generateDailyMission = (profile: UserProfile) => {
    const exercises = generateExercises(profile)
    
    const missions: DailyMission = {
      physical: {
        type: profile.goesToGym ? "Treino de Academia" : "Treino em Casa",
        duration: profile.fitnessLevel === "beginner" ? 10 : profile.fitnessLevel === "intermediate" ? 15 : 20,
        completed: false,
        description: profile.goesToGym 
          ? `Treino de ${profile.fitnessLevel === "beginner" ? "iniciante" : profile.fitnessLevel === "intermediate" ? "intermediário" : "avançado"} na academia`
          : `Treino funcional em casa - ${profile.fitnessLevel === "beginner" ? "iniciante" : profile.fitnessLevel === "intermediate" ? "intermediário" : "avançado"}`,
        exercises: exercises
      },
      mental: {
        type: "Respiração Guiada",
        duration: 5,
        completed: false,
        description: "Sessão de respiração profunda para foco mental"
      }
    }
    setDailyMission(missions)
  }

  const generateExercises = (profile: UserProfile): ExerciseSet[] => {
    if (profile.goesToGym) {
      // Treinos de academia
      if (profile.fitnessLevel === "beginner") {
        return [
          { name: "Supino Reto", sets: 3, reps: 12, rest: 60 },
          { name: "Agachamento Livre", sets: 3, reps: 10, rest: 90 },
          { name: "Remada Curvada", sets: 3, reps: 12, rest: 60 },
          { name: "Desenvolvimento com Halteres", sets: 3, reps: 10, rest: 60 }
        ]
      } else if (profile.fitnessLevel === "intermediate") {
        return [
          { name: "Supino Inclinado", sets: 4, reps: 10, rest: 60 },
          { name: "Agachamento Livre", sets: 4, reps: 12, rest: 90 },
          { name: "Levantamento Terra", sets: 3, reps: 8, rest: 120 },
          { name: "Desenvolvimento Militar", sets: 4, reps: 10, rest: 60 },
          { name: "Rosca Direta", sets: 3, reps: 12, rest: 45 }
        ]
      } else {
        return [
          { name: "Supino Reto", sets: 5, reps: 8, rest: 90 },
          { name: "Agachamento Livre", sets: 5, reps: 10, rest: 120 },
          { name: "Levantamento Terra", sets: 4, reps: 6, rest: 150 },
          { name: "Desenvolvimento Militar", sets: 4, reps: 8, rest: 90 },
          { name: "Barra Fixa", sets: 4, reps: "máximo", rest: 90 },
          { name: "Paralelas", sets: 3, reps: "máximo", rest: 90 }
        ]
      }
    } else {
      // Treinos em casa
      if (profile.fitnessLevel === "beginner") {
        return [
          { name: "Flexões", sets: 3, reps: 10, rest: 60 },
          { name: "Agachamentos", sets: 3, reps: 15, rest: 60 },
          { name: "Abdominais", sets: 3, reps: 15, rest: 45 },
          { name: "Prancha", sets: 3, reps: "30 seg", rest: 60 }
        ]
      } else if (profile.fitnessLevel === "intermediate") {
        return [
          { name: "Flexões", sets: 4, reps: 15, rest: 60 },
          { name: "Agachamentos", sets: 4, reps: 20, rest: 60 },
          { name: "Burpees", sets: 3, reps: 10, rest: 90 },
          { name: "Abdominais", sets: 4, reps: 20, rest: 45 },
          { name: "Prancha", sets: 3, reps: "45 seg", rest: 60 },
          { name: "Mountain Climbers", sets: 3, reps: 20, rest: 60 }
        ]
      } else {
        return [
          { name: "Flexões Diamante", sets: 4, reps: 20, rest: 60 },
          { name: "Agachamento Pistol", sets: 3, reps: 10, rest: 90 },
          { name: "Burpees", sets: 4, reps: 15, rest: 90 },
          { name: "Abdominais V-Up", sets: 4, reps: 20, rest: 45 },
          { name: "Prancha com Elevação", sets: 4, reps: "60 seg", rest: 60 },
          { name: "Jump Squats", sets: 4, reps: 15, rest: 90 },
          { name: "Polichinelos", sets: 3, reps: 30, rest: 45 }
        ]
      }
    }
  }

  const checkForBadges = (profile: UserProfile) => {
    const badges = [
      { id: "first_week", name: "Primeira Semana", description: "Complete 7 dias consecutivos", condition: profile.streak >= 7 },
      { id: "month_warrior", name: "Guerreiro do Mês", description: "Complete 30 dias consecutivos", condition: profile.streak >= 30 },
      { id: "century", name: "Centurião", description: "Complete 100 treinos", condition: profile.totalWorkouts >= 100 },
      { id: "level_5", name: "Nível 5", description: "Alcance o nível 5", condition: profile.level >= 5 },
      { id: "level_10", name: "Nível 10", description: "Alcance o nível 10", condition: profile.level >= 10 },
    ]

    for (const badge of badges) {
      if (badge.condition && !profile.badges.some(b => b.id === badge.id)) {
        const newBadgeObj = {
          id: badge.id,
          name: badge.name,
          description: badge.description,
          icon: "🏆",
          unlockedAt: new Date().toISOString()
        }
        profile.badges.push(newBadgeObj)
        setNewBadge(badge)
        toast({
          title: "🏆 Nova Conquista!",
          description: badge.name,
          duration: 3000,
        })
      }
    }
  }

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile)
    localStorage.setItem("userProfile", JSON.stringify(profile))
    generateDailyMission(profile)
    setCurrentView("dashboard")
    toast({
      title: "Bem-vindo à Disciplina Total!",
      description: "Sua jornada começa agora. Constância acima de intensidade.",
      duration: 5000,
    })
  }

  const handleMissionComplete = (type: "physical" | "mental") => {
    if (!dailyMission || !userProfile) return

    const updatedMission = { ...dailyMission }
    updatedMission[type].completed = true
    setDailyMission(updatedMission)

    // Atualizar XP e streak
    const updatedProfile = { ...userProfile }
    updatedProfile.xp += 50
    updatedProfile.level = Math.floor(updatedProfile.xp / 500) + 1

    // Verificar se completou todas as missões do dia
    if (updatedMission.physical.completed && updatedMission.mental.completed) {
      const today = new Date().toDateString()
      const lastCompletion = new Date(updatedProfile.lastCompletionDate).toDateString()
      
      if (today !== lastCompletion) {
        updatedProfile.streak += 1
        updatedProfile.lastCompletionDate = new Date().toISOString()
        updatedProfile.totalWorkouts += 1
        
        toast({
          title: "🔥 Dia Completo!",
          description: `Sequência de ${updatedProfile.streak} dias mantida!`,
          duration: 5000,
        })
      }
    }

    checkForBadges(updatedProfile)
    setUserProfile(updatedProfile)
    localStorage.setItem("userProfile", JSON.stringify(updatedProfile))

    toast({
      title: "✅ Missão Completa!",
      description: `+50 XP ganhos`,
      duration: 3000,
    })
  }

  const handleFeedbackSubmit = (feedback: { rating: number; message: string; type: string }) => {
    // Salvar feedback no localStorage (em produção, enviaria para backend)
    const feedbacks = JSON.parse(localStorage.getItem("feedbacks") || "[]")
    feedbacks.push({
      ...feedback,
      date: new Date().toISOString(),
      userId: userProfile?.name
    })
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks))

    toast({
      title: "Obrigado pelo feedback!",
      description: "Sua opinião nos ajuda a melhorar o app.",
      duration: 3000,
    })
  }

  if (isLoading) {
    return <LoadingState message="Carregando seu progresso..." />
  }

  if (currentView === "onboarding" && !userProfile) {
    return <OnboardingView onComplete={handleOnboardingComplete} />
  }

  return (
    <div className="min-h-screen bg-slate-900 text-gray-100">
      <div className="pb-20">
        {currentView === "dashboard" && userProfile && dailyMission && (
          <DashboardView 
            userProfile={userProfile}
            dailyMission={dailyMission}
            onNavigate={setCurrentView}
            onShowFeedback={() => setShowFeedback(true)}
            onShowShare={() => setShowShare(true)}
          />
        )}
        {currentView === "workout" && userProfile && dailyMission && (
          <WorkoutView 
            userProfile={userProfile}
            mission={dailyMission.physical}
            onComplete={() => handleMissionComplete("physical")}
            onBack={() => setCurrentView("dashboard")}
          />
        )}
        {currentView === "diet" && userProfile && (
          <DietView 
            userProfile={userProfile}
            onBack={() => setCurrentView("dashboard")}
          />
        )}
        {currentView === "anxiety" && (
          <AnxietyModeView 
            onComplete={() => handleMissionComplete("mental")}
            onBack={() => setCurrentView("dashboard")}
          />
        )}
        {currentView === "profile" && userProfile && (
          <ProfileView 
            userProfile={userProfile}
            onBack={() => setCurrentView("dashboard")}
            onUpdateProfile={setUserProfile}
          />
        )}
        {currentView === "challenges" && userProfile && (
          <ChallengesView 
            userProfile={userProfile}
            onBack={() => setCurrentView("dashboard")}
          />
        )}
        {currentView === "community" && userProfile && (
          <CommunityView 
            userProfile={userProfile}
            onBack={() => setCurrentView("dashboard")}
          />
        )}
      </div>
      
      {userProfile && (
        <Navigation 
          currentView={currentView}
          onNavigate={setCurrentView}
        />
      )}

      {showFeedback && (
        <FeedbackModal
          onClose={() => setShowFeedback(false)}
          onSubmit={handleFeedbackSubmit}
        />
      )}

      {showShare && userProfile && (
        <ShareModal
          userProfile={userProfile}
          onClose={() => setShowShare(false)}
        />
      )}

      {newBadge && (
        <AchievementNotification
          badge={newBadge}
          onClose={() => setNewBadge(null)}
        />
      )}
    </div>
  )
}
