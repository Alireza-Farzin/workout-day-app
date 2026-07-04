import { formatSetsReps } from "@/features/workout/utils/format";

interface ScoreBoardProps {
  sets: number;
  reps: number;
  size?: "sm" | "lg";
}

/** نمایش «ست × تکرار» به شکل دیسپلی LED — سیگنیچر بصری کارت‌ها */
export function ScoreBoard({ sets, reps, size = "sm" }: ScoreBoardProps) {
  const isLarge = size === "lg";
  return (
    <div
      className={`inline-flex items-baseline gap-1.5 rounded-lg bg-led px-2.5 py-1 dark:bg-led-dark ${
        isLarge ? "px-4 py-2" : ""
      }`}
    >
      <span
        className={`font-mono font-bold tabular-nums text-accent-soft [text-shadow:0_0_10px_rgb(255_61_110_/_0.55)] ${
          isLarge ? "text-2xl" : "text-base"
        }`}
      >
        {formatSetsReps(sets, reps)}
      </span>
      <span className="text-[10.5px] text-[#9FB3A6]">ست × تکرار</span>
    </div>
  );
}
