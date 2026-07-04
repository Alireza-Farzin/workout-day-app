const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

/** تبدیل هر رشته/عدد لاتین به معادل فارسی، برای نمایش صحیح در متن RTL */
export const toFa = (value: number | string): string =>
  String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);

export const formatSetsReps = (sets: number, reps: number): string =>
  `${toFa(sets)}×${toFa(reps)}`;

export const formatRest = (seconds: number): string => `${toFa(seconds)} ثانیه`;

export const formatIndex = (index: number): string => toFa(index + 1).padStart(2, "۰");
