import type { Advice, Exercise, UserProfile, Workout } from './types';

export const exercises: Exercise[] = [
  { id: 1, name: 'Жим лёжа', muscle: 'Грудь' },
  { id: 2, name: 'Приседания', muscle: 'Ноги' },
  { id: 3, name: 'Становая тяга', muscle: 'Спина' },
  { id: 4, name: 'Подтягивания', muscle: 'Спина' },
  { id: 5, name: 'Жим стоя', muscle: 'Плечи' },
];

export const workouts: Workout[] = [
  { id: 1, date: '2026-12-08', title: 'Грудь и плечи', durationMin: 65, note: 'Лёгкая усталость',
    entries: [{ exerciseId: 1, sets: 4, reps: 8, weight: 60 }, { exerciseId: 5, sets: 3, reps: 10, weight: 30 }] },
  { id: 2, date: '2026-12-10', title: 'Ноги', durationMin: 75,
    entries: [{ exerciseId: 2, sets: 4, reps: 8, weight: 80 }, { exerciseId: 3, sets: 3, reps: 5, weight: 100 }] },
  { id: 3, date: '2026-12-12', title: 'Спина', durationMin: 60, note: 'Новый рекорд в подтягиваниях',
    entries: [{ exerciseId: 4, sets: 4, reps: 8, weight: 0 }, { exerciseId: 3, sets: 3, reps: 5, weight: 105 }] },
];

export const advices: Advice[] = [
  { id: 1, type: 'нагрузка', date: '2026-12-12', text: 'Объём ног за неделю вырос на 5%. Не повышайте вес в приседаниях ещё одну тренировку.' },
  { id: 2, type: 'отдых', date: '2026-12-11', text: 'Три тренировки подряд с высокой нагрузкой. Запланируйте день отдыха.' },
  { id: 3, type: 'прогресс', date: '2026-12-09', text: 'Жим лёжа растёт стабильно. Попробуйте добавить 5 кг на следующей тренировке.' },
];

export const weeklyVolume = [
  { week: 'Нед 1', volume: 5200 }, { week: 'Нед 2', volume: 6100 },
  { week: 'Нед 3', volume: 5800 }, { week: 'Нед 4', volume: 7000 },
];

export const benchProgress = [
  { date: '01.11', kg: 50 }, { date: '15.11', kg: 55 }, { date: '01.12', kg: 57.5 }, { date: '08.12', kg: 60 },
];

export const user: UserProfile = { name: 'Иван', email: 'ivankuzecov25.06.06@gmail.com', goal: 'Набор мышечной массы', heightCm: 185, weightKg: 100 };

export const exerciseName = (id: number) => exercises.find((e) => e.id === id)?.name ?? '—';
export const workoutVolume = (w: Workout) => w.entries.reduce((s, e) => s + e.sets * e.reps * e.weight, 0);
