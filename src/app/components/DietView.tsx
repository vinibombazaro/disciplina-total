"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Apple, Coffee, Utensils, Moon, AlertCircle, Pill } from "lucide-react"
import { UserProfile } from "../types"

interface DietViewProps {
  userProfile: UserProfile
  onBack: () => void
}

export function DietView({ userProfile, onBack }: DietViewProps) {
  const [selectedDay, setSelectedDay] = useState("today")
  
  const dietPlan = calculateDietPlan(userProfile)
  const meals = generateMeals(userProfile)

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
          <h1 className="text-2xl font-bold text-white">Plano Alimentar</h1>
          <p className="text-sm text-gray-300">Personalizado para seu objetivo</p>
        </div>
      </div>

      {/* Macros Card */}
      <div className="bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-500/30 rounded-2xl p-6 mb-6">
        <h2 className="font-semibold mb-4 text-white">Metas Diárias</h2>
        <div className="grid grid-cols-4 gap-3">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Utensils className="w-6 h-6 text-green-500" />
            </div>
            <p className="text-2xl font-bold text-white">{dietPlan.calories}</p>
            <p className="text-xs text-gray-300">kcal</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-lg font-bold text-red-500">P</span>
            </div>
            <p className="text-2xl font-bold text-white">{dietPlan.protein}g</p>
            <p className="text-xs text-gray-300">Proteína</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-lg font-bold text-blue-500">C</span>
            </div>
            <p className="text-2xl font-bold text-white">{dietPlan.carbs}g</p>
            <p className="text-xs text-gray-300">Carbos</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-lg font-bold text-yellow-500">G</span>
            </div>
            <p className="text-2xl font-bold text-white">{dietPlan.fats}g</p>
            <p className="text-xs text-gray-300">Gordura</p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl mb-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-yellow-200">
            Este plano alimentar é orientativo e não substitui acompanhamento profissional de nutricionista ou médico.
          </p>
        </div>
      </div>

      {/* Meals */}
      <div className="space-y-4 mb-6">
        {meals.map((meal, index) => (
          <div key={index} className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
            <div className="flex items-center gap-3 mb-3">
              {meal.icon}
              <div>
                <h3 className="font-semibold text-white">{meal.name}</h3>
                <p className="text-sm text-gray-300">{meal.time}</p>
              </div>
            </div>
            
            <div className="space-y-2 mb-3">
              <p className="text-sm font-semibold text-gray-200">Sugestão:</p>
              <ul className="space-y-1">
                {meal.foods.map((food, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>{food}</span>
                  </li>
                ))}
              </ul>
            </div>

            {meal.alternatives.length > 0 && (
              <div className="pt-3 border-t border-slate-700">
                <p className="text-xs font-semibold text-gray-300 mb-2">Alternativas:</p>
                <div className="flex flex-wrap gap-2">
                  {meal.alternatives.map((alt, i) => (
                    <span key={i} className="text-xs bg-slate-900 px-3 py-1 rounded-full border border-slate-700 text-gray-300">
                      {alt}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Supplements Section */}
      {userProfile.useSupplements && userProfile.supplements && userProfile.supplements.length > 0 && (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Pill className="w-5 h-5 text-purple-500" />
            <h2 className="font-semibold text-white">Suplementação</h2>
          </div>

          <div className="space-y-3 mb-4">
            {userProfile.supplements.map((supplement, index) => (
              <div key={index} className="p-4 bg-slate-900 rounded-xl border border-slate-700">
                <h3 className="font-semibold text-sm mb-2 text-white">{supplement}</h3>
                <p className="text-xs text-gray-300 mb-2">
                  {getSupplementInfo(supplement).dosage}
                </p>
                <p className="text-xs text-gray-400">
                  {getSupplementInfo(supplement).timing}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-purple-200">
                As orientações de suplementação são informativas e não substituem orientação médica ou nutricional.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hydration */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
        <h3 className="font-semibold mb-3 text-white">Hidratação</h3>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center">
            <Coffee className="w-8 h-8 text-blue-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{calculateWaterIntake(userProfile)}L</p>
            <p className="text-sm text-gray-300">Meta diária de água</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-3">
          Beba água regularmente ao longo do dia, especialmente antes e após treinos.
        </p>
      </div>
    </div>
  )
}

function calculateDietPlan(profile: UserProfile) {
  // Calcular TMB (Taxa Metabólica Basal)
  let bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age
  bmr += profile.age > 18 ? 5 : -161 // Ajuste de gênero (simplificado)

  // Fator de atividade
  const activityFactors = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  }

  let calories = Math.round(bmr * activityFactors[profile.activityLevel])

  // Ajustar baseado no objetivo
  if (profile.goal === "lose_weight") calories -= 500
  if (profile.goal === "gain_muscle") calories += 300

  // Calcular macros
  const protein = Math.round(profile.weight * 2) // 2g por kg
  const fats = Math.round((calories * 0.25) / 9) // 25% das calorias
  const carbs = Math.round((calories - (protein * 4 + fats * 9)) / 4)

  return { calories, protein, carbs, fats }
}

function generateMeals(profile: UserProfile) {
  const isLowCarb = profile.goal === "lose_weight"
  
  return [
    {
      name: "Café da Manhã",
      time: "07:00 - 08:00",
      icon: <Coffee className="w-5 h-5 text-orange-500" />,
      foods: [
        isLowCarb ? "3 ovos mexidos" : "2 ovos mexidos + 2 fatias de pão integral",
        "1 banana",
        "Café preto ou chá verde"
      ],
      alternatives: ["Tapioca com queijo", "Iogurte grego com granola", "Panqueca de aveia"]
    },
    {
      name: "Lanche da Manhã",
      time: "10:00 - 10:30",
      icon: <Apple className="w-5 h-5 text-green-500" />,
      foods: [
        "1 porção de frutas (maçã, pera ou laranja)",
        "10 castanhas ou amêndoas"
      ],
      alternatives: ["Iogurte natural", "Pasta de amendoim com banana", "Queijo branco"]
    },
    {
      name: "Almoço",
      time: "12:00 - 13:00",
      icon: <Utensils className="w-5 h-5 text-blue-500" />,
      foods: [
        "150g de proteína (frango, peixe ou carne)",
        isLowCarb ? "Salada verde abundante" : "4 colheres de arroz integral",
        "Legumes cozidos",
        "Feijão ou lentilha"
      ],
      alternatives: ["Batata doce no lugar do arroz", "Quinoa", "Macarrão integral"]
    },
    {
      name: "Lanche da Tarde",
      time: "16:00 - 16:30",
      icon: <Coffee className="w-5 h-5 text-purple-500" />,
      foods: [
        "Whey protein ou iogurte grego",
        "1 fruta",
        "Aveia ou granola"
      ],
      alternatives: ["Sanduíche natural", "Vitamina de frutas", "Mix de nuts"]
    },
    {
      name: "Jantar",
      time: "19:00 - 20:00",
      icon: <Moon className="w-5 h-5 text-indigo-500" />,
      foods: [
        "150g de proteína magra",
        "Salada verde",
        isLowCarb ? "Legumes grelhados" : "2 colheres de arroz ou batata",
        "Sopa de legumes (opcional)"
      ],
      alternatives: ["Omelete com legumes", "Peixe grelhado", "Frango com vegetais"]
    }
  ]
}

function getSupplementInfo(supplement: string) {
  const info: Record<string, { dosage: string; timing: string }> = {
    "Whey Protein": {
      dosage: "30g (1 scoop)",
      timing: "Pós-treino ou entre refeições"
    },
    "Creatina": {
      dosage: "5g por dia",
      timing: "Qualquer horário, preferencialmente pós-treino"
    },
    "Cafeína": {
      dosage: "200-400mg",
      timing: "30-60 minutos antes do treino"
    },
    "Vitamina D": {
      dosage: "2000-4000 UI",
      timing: "Pela manhã com alimentos"
    },
    "Ômega 3": {
      dosage: "1-2g (EPA+DHA)",
      timing: "Com refeições principais"
    },
    "Multivitamínico": {
      dosage: "1 cápsula",
      timing: "Pela manhã com café da manhã"
    },
    "BCAA": {
      dosage: "5-10g",
      timing: "Durante ou pós-treino"
    },
    "Pré-treino": {
      dosage: "Conforme indicação do produto",
      timing: "20-30 minutos antes do treino"
    }
  }

  return info[supplement] || { dosage: "Conforme orientação", timing: "Consulte profissional" }
}

function calculateWaterIntake(profile: UserProfile) {
  // 35ml por kg de peso corporal
  return ((profile.weight * 35) / 1000).toFixed(1)
}
