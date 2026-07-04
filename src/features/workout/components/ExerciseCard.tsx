import type { Exercise } from "@/features/workout/types";
import { ScoreBoard } from "@/features/workout/components/ScoreBoard";
import { Chip } from "@/features/workout/components/Chip";
import { ExerciseImage } from "@/features/workout/components/ExerciseImage";
import { RestIcon, PlayIcon } from "@/features/workout/components/icons";
import { formatIndex, formatRest } from "@/features/workout/utils/format";

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
  onOpen: (exercise: Exercise) => void;
}

export function ExerciseCard({ exercise, index, onOpen }: ExerciseCardProps) {
  const primaryMuscle = exercise.muscles[0];

  return (
    <li
      className="animate-rise overflow-hidden  rounded-card border border-line bg-surface shadow-card dark:border-line-dark dark:bg-surface-dark dark:shadow-cardDark motion-reduce:animate-none"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <button
        type="button"
        onClick={() => onOpen(exercise)}
        aria-haspopup="dialog"
        aria-label={`مشاهده جزئیات حرکت ${exercise.name_fa}`}
        className="group flex w-full text-right"
      >
        <ExerciseImage src={exercise.image_url} alt={exercise.name_fa} className="w-28 shrink-0 self-stretch">
          {exercise.video_url && (
            <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100">
              <PlayIcon />
            </span>
          )}
        </ExerciseImage>

        <div className="flex min-w-0 flex-1 flex-col gap-2 p-3.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[15.5px] font-bold leading-snug">{exercise.name_fa}</h3>
            <span className="shrink-0 pt-0.5 font-mono text-[11px] text-inkSoft dark:text-inkSoft-dark">
              {formatIndex(index)}
            </span>
          </div>

          <ScoreBoard sets={exercise.sets} reps={exercise.reps} />

          <div className="mt-0.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-inkSoft dark:text-inkSoft-dark">
              <RestIcon /> استراحت {formatRest(exercise.rest_sec)}
            </span>
            <Chip label={primaryMuscle} emphasis />
          </div>
        </div>
      </button>
    </li>
  );
}
