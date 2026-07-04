import { useWorkoutDay } from "@/features/workout/hooks/useWorkoutDay";
import { useTheme } from "@/features/workout/hooks/useTheme";
import { useExerciseSheet } from "@/features/workout/hooks/useExerciseSheet";
import { Header } from "@/features/workout/components/Header";
import { ExerciseList } from "@/features/workout/components/ExerciseList";
import { ExerciseSheet } from "@/features/workout/components/ExerciseSheet";


export default function WorkoutPage() {
  const workoutDay = useWorkoutDay();
  const { isDark, toggleTheme } = useTheme();
  const { activeExercise, openExercise, closeExercise } = useExerciseSheet();

  return (
    <div dir="rtl" lang="fa" className="min-h-screen bg-paper pb-12 text-ink dark:bg-paper-dark dark:text-ink-dark p-3 flex flex-col gap-4">
      <Header
        dayTitle={workoutDay.day_title}
        focus={workoutDay.focus}
        coachTip={workoutDay.coach_tip}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto max-w-3xl">
        <ExerciseList exercises={workoutDay.exercises} onOpenExercise={openExercise} />
      </main>

      {activeExercise && <ExerciseSheet exercise={activeExercise} onClose={closeExercise} />}
    </div>
  );
}
