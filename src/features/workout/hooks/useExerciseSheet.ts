import { useCallback, useState } from "react";
import type { Exercise } from "@/features/workout/types";

interface UseExerciseSheetResult {
  activeExercise: Exercise | null;
  isOpen: boolean;
  openExercise: (exercise: Exercise) => void;
  closeExercise: () => void;
}

/** مدیریت اینکه کدام حرکت برای نمای جزئیات انتخاب شده — منطق کاملاً جدا از JSX */
export function useExerciseSheet(): UseExerciseSheetResult {
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null);

  const openExercise = useCallback((exercise: Exercise) => setActiveExercise(exercise), []);
  const closeExercise = useCallback(() => setActiveExercise(null), []);

  return { activeExercise, isOpen: activeExercise !== null, openExercise, closeExercise };
}
