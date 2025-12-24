export interface UserProfile {
  name: string
  age: number
  weight: number
  height: number
  goal: "lose_weight" | "gain_muscle" | "maintain" | "improve_health"
  fitnessLevel: "beginner" | "intermediate" | "advanced"
  activityLevel: "sedentary" | "light" | "moderate" | "active" | "very_active"
  useSupplements: boolean
  supplements?: string[]
  goesToGym: boolean
  dietaryRestrictions: string[]
  xp: number
  level: number
  streak: number
  totalWorkouts: number
  lastCompletionDate: string
  badges: Badge[]
  weeklyProgress: number[]
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  unlockedAt: string
}

export interface DailyMission {
  physical: Mission
  mental: Mission
}

export interface Mission {
  type: string
  duration: number
  completed: boolean
  description: string
  exercises?: ExerciseSet[]
}

export interface ExerciseSet {
  name: string
  sets: number
  reps: number | string
  rest: number
}

export interface Workout {
  id: string
  name: string
  exercises: Exercise[]
  duration: number
  level: "beginner" | "intermediate" | "advanced"
}

export interface Exercise {
  name: string
  sets?: number
  reps?: number
  duration?: number
  rest?: number
}

export interface DietPlan {
  calories: number
  protein: number
  carbs: number
  fats: number
  meals: Meal[]
}

export interface Meal {
  name: string
  time: string
  foods: string[]
  alternatives: string[]
}

export interface Challenge {
  id: string
  name: string
  description: string
  type: "individual" | "community"
  duration: number
  goal: number
  progress: number
  participants?: number
  reward: {
    xp: number
    badge?: string
  }
}
