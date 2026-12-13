export interface Exercise { id: number; name: string; muscle: string }
export interface SetEntry { exerciseId: number; sets: number; reps: number; weight: number }
export interface Workout { id: number; date: string; title: string; durationMin: number; note?: string; entries: SetEntry[] }
export interface Advice { id: number; type: 'нагрузка' | 'отдых' | 'прогресс'; text: string; date: string }
export interface UserProfile { name: string; email: string; goal: string; heightCm: number; weightKg: number }
