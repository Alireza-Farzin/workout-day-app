import { workoutDay } from "@/features/workout/data/workoutDay";
import type { WorkoutDay } from "@/features/workout/types";

/**
 * لایه‌ی دسترسی به داده. امروز فقط یک ثابت را برمی‌گرداند،
 * اما هر کامپوننتی که این هوک را صدا می‌زند از UI با «منبع داده»
 * جفت (coupled) نشده — فردا اگر یک fetch واقعی جایگزین شود،
 * هیچ کامپوننتی نیاز به تغییر ندارد.
 */
export function useWorkoutDay(): WorkoutDay {
  return workoutDay;
}
