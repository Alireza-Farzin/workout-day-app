interface ChipProps {
  label: string;
  emphasis?: boolean;
}

export function Chip({ label, emphasis = false }: ChipProps) {
  return (
    <span
      className={
        emphasis
          ? "rounded-full bg-target-bg px-2.5 py-1 text-[11.5px] font-semibold text-target dark:bg-target-bgDark"
          : "rounded-full bg-line px-2.5 py-1 text-[11.5px] text-inkSoft dark:bg-line-dark dark:text-inkSoft-dark"
      }
    >
      {label}
    </span>
  );
}
