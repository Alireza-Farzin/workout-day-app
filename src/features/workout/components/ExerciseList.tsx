import type { Exercise } from "@/features/workout/types";
import { ExerciseCard } from "@/features/workout/components/ExerciseCard";

interface ExerciseListProps {
  exercises: Exercise[];
  onOpenExercise: (exercise: Exercise) => void;
}

export function ExerciseList({ exercises, onOpenExercise }: ExerciseListProps) {
  return (
    <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 ">
      {exercises.map((exercise, index) => (
        <ExerciseCard key={exercise.id} exercise={exercise} index={index} onOpen={onOpenExercise} />
      ))}
    </ul>
  );
}
