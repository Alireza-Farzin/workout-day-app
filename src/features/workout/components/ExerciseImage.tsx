import type { ReactNode } from "react";
import { useImageFallback } from "@/features/workout/hooks/useImageFallback";
import { DumbbellIcon } from "@/features/workout/components/icons";

interface ExerciseImageProps {
  src?: string;
  alt: string;
  className?: string;
  children?: ReactNode;
}

export function ExerciseImage({ src, alt, className = "", children }: ExerciseImageProps) {
  const { hasError, handleError } = useImageFallback(src);

  return (
    <div className={`relative overflow-hidden bg-target-bg dark:bg-target-bgDark ${className}`}>
      {hasError ? (
        <div className="grid h-full w-full place-items-center text-target">
          <DumbbellIcon />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={handleError}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      {children}
    </div>
  );
}
