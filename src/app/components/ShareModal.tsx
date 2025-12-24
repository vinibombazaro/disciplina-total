"use client"

import { Button } from "@/components/ui/button"
import { X, Share2, Copy, Check } from "lucide-react"
import { useState } from "react"
import { UserProfile } from "../types"

interface ShareModalProps {
  userProfile: UserProfile
  onClose: () => void
}

export function ShareModal({ userProfile, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false)

  const shareText = `🔥 ${userProfile.streak} dias de constância!\n💪 ${userProfile.totalWorkouts} treinos completos\n⚡ Nível ${userProfile.level}\n\nDisciplina Total - Constância acima de intensidade`

  const handleCopy = () => {
    navigator.clipboard.writeText(shareText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Meu Progresso - Disciplina Total",
          text: shareText,
        })
      } catch (err) {
        console.log("Erro ao compartilhar:", err)
      }
    } else {
      handleCopy()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-slate-800 rounded-2xl p-6 max-w-md w-full border border-slate-700 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Compartilhar Progresso</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-gradient-to-br from-orange-500/20 to-red-600/20 border border-orange-500/30 rounded-xl p-6 mb-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-white mb-2">
              {userProfile.streak}
            </div>
            <div className="text-orange-400 font-semibold mb-4">
              dias de constância
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-2xl font-bold text-white">
                  {userProfile.totalWorkouts}
                </div>
                <div className="text-gray-300">Treinos</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">
                  {userProfile.level}
                </div>
                <div className="text-gray-300">Nível</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={handleShare}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Compartilhar
          </Button>

          <Button
            onClick={handleCopy}
            variant="outline"
            className="w-full border-slate-700 hover:bg-slate-700 text-white"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copiar Texto
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
