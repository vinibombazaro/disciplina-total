"use client"

import { Home, Dumbbell, Apple, Trophy, User, Users } from "lucide-react"

interface NavigationProps {
  currentView: string
  onNavigate: (view: "dashboard" | "workout" | "diet" | "challenges" | "profile" | "community") => void
}

export function Navigation({ currentView, onNavigate }: NavigationProps) {
  const navItems = [
    { id: "dashboard", icon: Home, label: "Início" },
    { id: "workout", icon: Dumbbell, label: "Treino" },
    { id: "diet", icon: Apple, label: "Dieta" },
    { id: "community", icon: Users, label: "Comunidade" },
    { id: "profile", icon: User, label: "Perfil" }
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 px-4 py-3 z-50">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as any)}
              className={`flex flex-col items-center gap-1 transition-all ${
                isActive ? "text-orange-400" : "text-gray-400 hover:text-gray-300"
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? "scale-110" : ""}`} />
              <span className="text-xs font-semibold">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
