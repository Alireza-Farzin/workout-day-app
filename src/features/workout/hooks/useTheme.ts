import { useCallback, useEffect, useState } from "react";

interface UseThemeResult {
  isDark: boolean;
  toggleTheme: () => void;
}

/**
 * منطق حالت روشن/تاریک، کاملاً جدا از UI.
 * کلاس `dark` روی <html> ست می‌شود تا واریانت‌های `dark:` تیل‌ویند فعال شوند.
 */
export function useTheme(): UseThemeResult {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), []);

  return { isDark, toggleTheme };
}
