"use client"

import { useEffect, useState } from "react"
import { Trophy, X } from "lucide-react"

interface AchievementNotificationProps {
  badge: {
    name: string
    description: string
    icon: string
  }
  onClose: () => void
}

export function AchievementNotification({ badge, onClose }: AchievementNotificationProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onClose, 300)
    }, 5000)

    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div
      className={`fixed top-4 right-4 z-50 transition-all duration-300 ${
        isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
    >
      <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-4 shadow-2xl border border-orange-400 max-w-sm">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-white mb-1">Nova Conquista!</h3>
            <p className="text-sm text-white/90 font-semibold">{badge.name}</p>
            <p className="text-xs text-white/70 mt-1">{badge.description}</p>
          </div>
          <button
            onClick={() => {
              setIsVisible(false)
              setTimeout(onClose, 300)
            }}
            className="text-white/70 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
