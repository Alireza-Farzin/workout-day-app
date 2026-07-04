interface BadgeProps {
  label: string;
}

export function Badge({ label }: BadgeProps) {
  return (
    <span className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-inkSoft dark:border-line-dark dark:bg-surface-dark dark:text-inkSoft-dark">
      {label}
    </span>
  );
}
