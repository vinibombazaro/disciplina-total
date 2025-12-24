"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { UserProfile } from "../types"
import { Target, TrendingUp, Activity, Dumbbell, Apple } from "lucide-react"

interface OnboardingViewProps {
  onComplete: (profile: UserProfile) => void
}

export function OnboardingView({ onComplete }: OnboardingViewProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    weight: "",
    height: "",
    goal: "",
    fitnessLevel: "",
    activityLevel: "",
    useSupplements: false,
    supplements: [] as string[],
    goesToGym: false,
    dietaryRestrictions: [] as string[]
  })

  const handleNext = () => {
    if (step < 5) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleComplete = () => {
    const profile: UserProfile = {
      name: formData.name,
      age: parseInt(formData.age),
      weight: parseFloat(formData.weight),
      height: parseFloat(formData.height),
      goal: formData.goal as any,
      fitnessLevel: formData.fitnessLevel as any,
      activityLevel: formData.activityLevel as any,
      useSupplements: formData.useSupplements,
      supplements: formData.supplements,
      goesToGym: formData.goesToGym,
      dietaryRestrictions: formData.dietaryRestrictions,
      xp: 0,
      level: 1,
      streak: 0,
      totalWorkouts: 0,
      lastCompletionDate: new Date().toISOString(),
      badges: [],
      weeklyProgress: [0, 0, 0, 0, 0, 0, 0]
    }
    onComplete(profile)
  }

  const supplementOptions = [
    "Whey Protein",
    "Creatina",
    "Cafeína",
    "Vitamina D",
    "Ômega 3",
    "Multivitamínico",
    "BCAA",
    "Pré-treino"
  ]

  const dietaryRestrictionOptions = [
    "Lactose",
    "Glúten",
    "Nozes",
    "Frutos do mar",
    "Ovo",
    "Soja",
    "Vegetariano",
    "Vegano",
    "Diabetes",
    "Hipertensão"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl mb-4">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
            Disciplina Total
          </h1>
          <p className="text-gray-300">Constância acima de intensidade</p>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-2xl">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-300 mb-2">
              <span>Etapa {step} de 5</span>
              <span>{Math.round((step / 5) * 100)}%</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-orange-500 to-red-600 transition-all duration-300"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: Dados Pessoais */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4 text-white">Dados Pessoais</h2>
              
              <div>
                <Label htmlFor="name" className="text-gray-200">Nome</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-slate-900 border-slate-700 text-white mt-1"
                  placeholder="Seu nome"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <Label htmlFor="age" className="text-gray-200">Idade</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white mt-1"
                    placeholder="25"
                  />
                </div>
                <div>
                  <Label htmlFor="weight" className="text-gray-200">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white mt-1"
                    placeholder="70"
                  />
                </div>
                <div>
                  <Label htmlFor="height" className="text-gray-200">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white mt-1"
                    placeholder="175"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Objetivo e Nível */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4 text-white">Objetivo e Nível</h2>
              
              <div>
                <Label className="text-gray-200">Objetivo Principal</Label>
                <Select value={formData.goal} onValueChange={(value) => setFormData({ ...formData, goal: value })}>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white mt-1">
                    <SelectValue placeholder="Selecione seu objetivo" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="lose_weight">Perder Peso</SelectItem>
                    <SelectItem value="gain_muscle">Ganhar Massa Muscular</SelectItem>
                    <SelectItem value="maintain">Manter Forma</SelectItem>
                    <SelectItem value="improve_health">Melhorar Saúde Geral</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-gray-200">Nível de Condicionamento</Label>
                <Select value={formData.fitnessLevel} onValueChange={(value) => setFormData({ ...formData, fitnessLevel: value })}>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white mt-1">
                    <SelectValue placeholder="Selecione seu nível" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="beginner">Iniciante</SelectItem>
                    <SelectItem value="intermediate">Intermediário</SelectItem>
                    <SelectItem value="advanced">Avançado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-gray-200">Nível de Atividade Diária</Label>
                <Select value={formData.activityLevel} onValueChange={(value) => setFormData({ ...formData, activityLevel: value })}>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white mt-1">
                    <SelectValue placeholder="Selecione seu nível" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="sedentary">Sedentário</SelectItem>
                    <SelectItem value="light">Levemente Ativo</SelectItem>
                    <SelectItem value="moderate">Moderadamente Ativo</SelectItem>
                    <SelectItem value="active">Muito Ativo</SelectItem>
                    <SelectItem value="very_active">Extremamente Ativo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* Step 3: Academia e Treinos */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                <Dumbbell className="w-6 h-6 text-orange-500" />
                Treinos e Academia
              </h2>
              
              <div className="flex items-center space-x-2 p-4 bg-slate-900 rounded-lg border border-slate-700">
                <Checkbox
                  id="goesToGym"
                  checked={formData.goesToGym}
                  onCheckedChange={(checked) => setFormData({ ...formData, goesToGym: checked as boolean })}
                />
                <Label htmlFor="goesToGym" className="cursor-pointer text-gray-200">
                  Eu frequento academia
                </Label>
              </div>

              <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <p className="text-sm text-blue-200 mb-2 font-semibold">
                  💪 Treinos Personalizados
                </p>
                <p className="text-xs text-blue-200">
                  {formData.goesToGym 
                    ? "Você receberá treinos específicos para academia com exercícios de musculação, além de treinos em casa."
                    : "Você receberá treinos completos que podem ser feitos em casa, sem necessidade de equipamentos especiais."}
                </p>
              </div>

              <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                <h3 className="font-semibold text-white mb-2">Exemplos de Exercícios:</h3>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                  {formData.goesToGym ? (
                    <>
                      <div>• Supino</div>
                      <div>• Agachamento</div>
                      <div>• Levantamento Terra</div>
                      <div>• Rosca Direta</div>
                      <div>• Desenvolvimento</div>
                      <div>• Leg Press</div>
                    </>
                  ) : (
                    <>
                      <div>• Flexões</div>
                      <div>• Abdominais</div>
                      <div>• Agachamentos</div>
                      <div>• Burpees</div>
                      <div>• Prancha</div>
                      <div>• Polichinelos</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Restrições Alimentares */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                <Apple className="w-6 h-6 text-orange-500" />
                Restrições Alimentares
              </h2>
              
              <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                <p className="text-sm text-yellow-200">
                  ⚠️ Selecione alergias ou restrições alimentares para que possamos montar uma dieta personalizada e segura para você.
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-200">Selecione suas restrições:</Label>
                <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                  {dietaryRestrictionOptions.map((restriction) => (
                    <div key={restriction} className="flex items-center space-x-2 p-3 bg-slate-900 rounded-lg border border-slate-700">
                      <Checkbox
                        id={restriction}
                        checked={formData.dietaryRestrictions.includes(restriction)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setFormData({ ...formData, dietaryRestrictions: [...formData.dietaryRestrictions, restriction] })
                          } else {
                            setFormData({ ...formData, dietaryRestrictions: formData.dietaryRestrictions.filter(r => r !== restriction) })
                          }
                        }}
                      />
                      <Label htmlFor={restriction} className="text-sm cursor-pointer text-gray-200">
                        {restriction}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {formData.dietaryRestrictions.length > 0 && (
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <p className="text-sm text-green-200 font-semibold mb-2">
                    ✅ Restrições selecionadas:
                  </p>
                  <p className="text-xs text-green-200">
                    {formData.dietaryRestrictions.join(", ")}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Suplementação */}
          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4 text-white">Suplementação</h2>
              
              <div className="flex items-center space-x-2 p-4 bg-slate-900 rounded-lg border border-slate-700">
                <Checkbox
                  id="useSupplements"
                  checked={formData.useSupplements}
                  onCheckedChange={(checked) => setFormData({ ...formData, useSupplements: checked as boolean })}
                />
                <Label htmlFor="useSupplements" className="cursor-pointer text-gray-200">
                  Eu utilizo suplementos
                </Label>
              </div>

              {formData.useSupplements && (
                <div className="space-y-2">
                  <Label className="text-gray-200">Selecione os suplementos que você usa:</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {supplementOptions.map((supplement) => (
                      <div key={supplement} className="flex items-center space-x-2 p-3 bg-slate-900 rounded-lg border border-slate-700">
                        <Checkbox
                          id={supplement}
                          checked={formData.supplements.includes(supplement)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFormData({ ...formData, supplements: [...formData.supplements, supplement] })
                            } else {
                              setFormData({ ...formData, supplements: formData.supplements.filter(s => s !== supplement) })
                            }
                          }}
                        />
                        <Label htmlFor={supplement} className="text-sm cursor-pointer text-gray-200">
                          {supplement}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                <p className="text-xs text-yellow-200">
                  ⚠️ As orientações de suplementação são informativas e não substituem acompanhamento médico ou nutricional.
                </p>
              </div>

              <div className="space-y-3 mt-4">
                <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                  <div className="flex items-center gap-3 mb-2">
                    <Activity className="w-5 h-5 text-orange-400" />
                    <h3 className="font-semibold text-white">Missões Diárias</h3>
                  </div>
                  <p className="text-sm text-gray-300">
                    Você receberá treinos de 5-20 minutos que não podem ser pulados. Constância é tudo.
                  </p>
                </div>

                <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="w-5 h-5 text-orange-400" />
                    <h3 className="font-semibold text-white">Progressão Adaptativa</h3>
                  </div>
                  <p className="text-sm text-gray-300">
                    Seus treinos evoluem automaticamente conforme seu desempenho e frequência.
                  </p>
                </div>

                <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                  <div className="flex items-center gap-3 mb-2">
                    <Target className="w-5 h-5 text-orange-400" />
                    <h3 className="font-semibold text-white">Sistema de Disciplina</h3>
                  </div>
                  <p className="text-sm text-gray-300">
                    Mantenha sua sequência ativa. Quebrar a constância significa perder progresso.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-sm text-red-200 font-semibold">
                  Não há desculpas. Não há "amanhã eu faço". Apenas ação diária.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {step > 1 && (
              <Button
                onClick={handleBack}
                variant="outline"
                className="flex-1 border-slate-700 hover:bg-slate-700 text-white"
              >
                Voltar
              </Button>
            )}
            {step < 5 ? (
              <Button
                onClick={handleNext}
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
                disabled={
                  (step === 1 && (!formData.name || !formData.age || !formData.weight || !formData.height)) ||
                  (step === 2 && (!formData.goal || !formData.fitnessLevel || !formData.activityLevel))
                }
              >
                Continuar
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
              >
                Começar Jornada
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
