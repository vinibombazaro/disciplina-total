"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { X, Send, Star } from "lucide-react"

interface FeedbackModalProps {
  onClose: () => void
  onSubmit: (feedback: { rating: number; message: string; type: string }) => void
}

export function FeedbackModal({ onClose, onSubmit }: FeedbackModalProps) {
  const [rating, setRating] = useState(0)
  const [message, setMessage] = useState("")
  const [type, setType] = useState<"bug" | "suggestion" | "praise">("suggestion")

  const handleSubmit = () => {
    if (rating > 0 && message.trim()) {
      onSubmit({ rating, message, type })
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-slate-800 rounded-2xl p-6 max-w-md w-full border border-slate-700 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Enviar Feedback</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Rating */}
          <div>
            <Label className="text-gray-200 mb-2 block">Como você avalia o app?</Label>
            <div className="flex gap-2 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating
                        ? "fill-orange-400 text-orange-400"
                        : "text-gray-600"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Type */}
          <div>
            <Label className="text-gray-200 mb-2 block">Tipo de feedback</Label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setType("bug")}
                className={`p-3 rounded-lg border transition-all ${
                  type === "bug"
                    ? "bg-red-500/20 border-red-500 text-red-300"
                    : "bg-slate-900 border-slate-700 text-gray-400 hover:border-slate-600"
                }`}
              >
                Bug
              </button>
              <button
                onClick={() => setType("suggestion")}
                className={`p-3 rounded-lg border transition-all ${
                  type === "suggestion"
                    ? "bg-blue-500/20 border-blue-500 text-blue-300"
                    : "bg-slate-900 border-slate-700 text-gray-400 hover:border-slate-600"
                }`}
              >
                Sugestão
              </button>
              <button
                onClick={() => setType("praise")}
                className={`p-3 rounded-lg border transition-all ${
                  type === "praise"
                    ? "bg-green-500/20 border-green-500 text-green-300"
                    : "bg-slate-900 border-slate-700 text-gray-400 hover:border-slate-600"
                }`}
              >
                Elogio
              </button>
            </div>
          </div>

          {/* Message */}
          <div>
            <Label htmlFor="message" className="text-gray-200 mb-2 block">
              Sua mensagem
            </Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Conte-nos mais sobre sua experiência..."
              className="bg-slate-900 border-slate-700 text-white min-h-[120px] resize-none"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={rating === 0 || !message.trim()}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white disabled:opacity-50"
          >
            <Send className="w-4 h-4 mr-2" />
            Enviar Feedback
          </Button>
        </div>
      </div>
    </div>
  )
}
