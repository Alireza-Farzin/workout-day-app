import { GiWeightLiftingUp } from "react-icons/gi";
import { MdDarkMode, MdLightMode } from "react-icons/md";

interface HeaderProps {
  dayTitle: string;
  focus: string;
  coachTip: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({ dayTitle, focus, coachTip, isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="mx-auto max-w-3xl px-4.5 pb-6.5 pt-5.5">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="rounded-full bg-accent/10 px-3 py-1.5 text-[12.5px] font-bold tracking-wide text-accent">
          تمرین امروز
        </span>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-pressed={isDark}
          aria-label="تغییر حالت روشن و تاریک"
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-[15px] transition-transform active:scale-90 dark:border-line-dark dark:bg-surface-dark"
        >
          {isDark ? <MdLightMode /> : <MdDarkMode />}
        </button>
      </div>

      <h1 className="mb-0.5 mt-1 text-[clamp(22px,5.2vw,30px)] font-extrabold leading-snug">
        {dayTitle}
      </h1>
      <p className="mb-4 text-[14.5px] text-inkSoft dark:text-inkSoft-dark">{focus}</p>

      <div className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface p-3.5 shadow-card dark:border-line-dark dark:bg-surface-dark dark:shadow-cardDark">
        <span aria-hidden="true" className="shrink-0 text-xl">
          <GiWeightLiftingUp />
        </span>
        <p className="m-0 text-sm leading-[1.8]">{coachTip}</p>
      </div>
    </header>
  );
}
