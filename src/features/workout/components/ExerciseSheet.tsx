import { useRef, useEffect } from "react";
import type { Exercise } from "@/features/workout/types";
import { ScoreBoard } from "@/features/workout/components/ScoreBoard";
import { Chip } from "@/features/workout/components/Chip";
import { Badge } from "@/features/workout/components/Badge";
import { ExerciseImage } from "@/features/workout/components/ExerciseImage";
import { useDialogDismiss } from "@/features/workout/hooks/useDialogDismiss";
import { formatRest, toFa } from "@/features/workout/utils/format";
import { HiOutlineLightBulb } from "react-icons/hi";

interface ExerciseSheetProps {
  exercise: Exercise;
  onClose: () => void;
}

export function ExerciseSheet({ exercise, onClose }: ExerciseSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useDialogDismiss(true, onClose);

  useEffect(() => {
    sheetRef.current?.focus();
  }, []);

  return (
    <div
      className="fixed inset-0  z-50 flex animate-fadeIn items-end justify-center bg-black/55 backdrop-blur-[2px] sm:items-center motion-reduce:animate-none"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label={`جزئیات حرکت ${exercise.name_fa}`}
        tabIndex={-1}
        className="relative max-h-[92vh] px-3 w-full max-w-xl animate-slideUp overflow-y-auto rounded-t-sheet bg-paper text-ink dark:bg-paper-dark dark:text-ink-dark sm:max-h-[88vh] sm:rounded-sheet motion-reduce:animate-none"
      >
        <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-line dark:bg-line-dark sm:hidden" />

        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute left-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-surface text-sm shadow-card dark:bg-surface-dark dark:shadow-cardDark"
        >
          ✕
        </button>

        <ExerciseImage
          src={exercise.image_url}
          alt={exercise.name_fa}
          className="aspect-[16/10] w-full bg-black"
        >
          {exercise.video_url && (
            <video
              className="absolute inset-0 h-full w-full object-cover !rounded"
              src={exercise.video_url}
              poster={exercise.image_url}
              controls
              playsInline
              preload="metadata"
            />
          )}
        </ExerciseImage>

        <div className="px-4.5 pb-7 pt-4">
          <h2 className="text-xl font-extrabold">{exercise.name_fa}</h2>
          <p dir="ltr" className="mb-3 mt-0.5 text-right text-xs text-inkSoft dark:text-inkSoft-dark">
            {exercise.name_en}
          </p>

          <div className="mb-3.5">
            <ScoreBoard sets={exercise.sets} reps={exercise.reps} size="lg" />
          </div>

          <div className="mb-4.5 flex flex-wrap gap-2">
            <Badge label={`استراحت ${formatRest(exercise.rest_sec)}`} />
            <Badge label={`تمپو ${exercise.tempo}`} />
            <Badge label={`تجهیزات ${exercise.equipment}`} />
            <Badge label={`سطح ${exercise.difficulty_fa}`} />
            <Badge label={`RPE ${toFa(exercise.target_rpe)}/۱۰`} />
          </div>

          <section className="mb-4.5">
            <h4 className="my-2 text-[13px] font-bold text-inkSoft dark:text-inkSoft-dark">عضلات درگیر</h4>
            <div className="flex flex-wrap gap-2 mb-4">
              {exercise.muscles.map((muscle, index) => (
                <Chip key={muscle} label={muscle} emphasis={index === 0} />
              ))}
            </div>
          </section>

          {exercise.tip && (
            <section className="mb-4.5 flex gap-2 items-center rounded-2xl border border-dashed border-accent/40 bg-accent/[0.08] p-3">
              <span aria-hidden="true"><HiOutlineLightBulb /></span>
              <p className="m-0 text-[13.5px] leading-8">{exercise.tip}</p>
            </section>
          )}

          <section >
            <h4 className="my-4 text-[13px] font-bold text-inkSoft dark:text-inkSoft-dark">مراحل اجرا</h4>
            <ol className="flex flex-col gap-3">
              {exercise.instructions_fa.map((step, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-target-bg font-mono text-xs font-bold text-target dark:bg-target-bgDark">
                    {toFa(index + 1)}
                  </span>
                  <p className="m-0 text-[13.8px] leading-[1.85]">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
