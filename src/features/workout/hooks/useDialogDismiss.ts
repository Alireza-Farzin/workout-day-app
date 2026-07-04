import { useEffect } from "react";

/**
 * رفتار مشترک هر مودال/باتم‌شیت: بستن با Escape و قفل اسکرول پس‌زمینه
 * تا وقتی باز است. با پاس دادن `active=false` کاملاً غیرفعال می‌شود،
 * تا بشود آن را همیشه در بالای کامپوننت صدا زد (بدون early return).
 */
export function useDialogDismiss(active: boolean, onDismiss: () => void): void {
  useEffect(() => {
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, onDismiss]);
}
