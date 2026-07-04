# تمرین امروز — صفحه‌ی نمایش تمرین (Front-End Task)

پیاده‌سازی صفحه‌ی «تمرین امروز» طبق سند تسک — یک صفحه، بدون بک‌اند، RTL و موبایل‌فرست.

## اجرا

```bash
npm install
npm run dev       # حالت توسعه
npm run build     # build نهایی در پوشه dist
npm run typecheck # فقط بررسی تایپ‌ها بدون build
```

Stack: **React 18 + TypeScript + Vite + Tailwind CSS** (بدون کتابخانه‌ی UI آماده).

## ساختار پروژه (feature-based)

```
src/
  App.tsx                      فقط WorkoutPage را compose می‌کند
  index.css                    تیل‌ویند + یک لایه‌ی base کوچک
  features/
    workout/
      types/                   تایپ‌های دامنه (Exercise, WorkoutDay)
      data/workoutDay.ts        داده‌ی معادل day-workout.json
      hooks/                    منطق، جدا از UI
        useWorkoutDay.ts         لایه‌ی دسترسی به داده
        useTheme.ts              حالت روشن/تاریک
        useImageFallback.ts      مدیریت خطای لود تصویر
        useDialogDismiss.ts      Escape + قفل اسکرول (قابل استفاده در هر مودالی)
        useExerciseSheet.ts      state انتخاب حرکت برای نمای جزئیات
      utils/format.ts           توابع خالص (اعداد فارسی، فرمت ست/تکرار/استراحت)
      components/               فقط UI — بدون useState/useEffect منطقی
        Header.tsx
        ExerciseList.tsx
        ExerciseCard.tsx
        ExerciseSheet.tsx
        ScoreBoard.tsx          (سیگنیچر — reuse در کارت و شیت)
        Chip.tsx / Badge.tsx    (کامپوننت‌های تکراری استخراج‌شده)
        icons.tsx
      WorkoutPage.tsx           container — هوک‌ها را صدا می‌زند و props پاس می‌دهد
```

**قاعده‌ی اصلی جداسازی:** کامپوننت‌های داخل `components/` فقط JSX و props می‌گیرند؛
هر منطقی که state، effect یا محاسبه دارد به یک هوک در `hooks/` منتقل شده.
`WorkoutPage.tsx` تنها جایی‌ست که هوک‌ها صدا زده می‌شوند (الگوی container/presentational).

## تصمیم‌های طراحی

- **سیگنیچر صفحه:** نمایش «ست × تکرار» به شکل یک دیسپلی LED (فونت Mono، رنگ کورال با glow)
  روی زمینه‌ی تیره — الهام‌گرفته از نمایشگر دستگاه‌های باشگاه؛ چون این عدد مهم‌ترین
  اطلاعاتی‌ست که ورزشکار قبل از هر چیز نگاه می‌کند.
- **پالت:** به‌جای پالت‌های رایج AI (کرم/ترکوتا یا تیره/نئون)، از سبز-خاکستری روشن
  برای پس‌زمینه و دو رنگ نقش‌دار استفاده شده: سبز تیره برای «عضله‌ی هدف»، کورال برای
  «شدت تلاش» در اسکوربورد.
- **تایپوگرافی:** Vazirmatn برای متن فارسی، JetBrains Mono با `tabular-nums` برای اعداد —
  تباین بصری بین محتوای فارسی و داده‌ی عددی.
- **موبایل‌فرست:** کارت‌ها تک‌ستونی در موبایل، دو‌ستونی از `sm:` به بالا؛ نمای جزئیات
  در موبایل باتم‌شیت است و در دسکتاپ به یک مودال وسط‌چین تبدیل می‌شود.
- **دسترسی‌پذیری:** `focus-visible` سراسری، `aria-*` روی دکمه‌ها و دیالوگ، بستن با Escape،
  و `motion-reduce:` برای احترام به `prefers-reduced-motion`.

## Bonus های پیاده‌شده

- نمای جزئیات حرکت (ویدیو، عضلات، توضیحات گام‌به‌گام) به‌صورت باتم‌شیت
- حالت تاریک (Dark Mode)
- انیمیشن ورود کارت‌ها + ترنزیشن نرم باتم‌شیت
- Fallback تصویری (SVG داخلی) وقتی عکس لود نشود

## استفاده از هوش مصنوعی

نسخه‌ی اول این صفحه (به‌عنوان یک HTML/React ساده) و سپس بازساخت آن به یک پروژه‌ی
feature-based با TypeScript، Tailwind و جداسازی منطق در هوک‌ها، با کمک Claude (Anthropic)
انجام شده. تمام تصمیم‌های ساختاری (جداسازی hooks/components، نام‌گذاری، توکن‌های طراحی)
بازبینی و تأیید شده و نویسنده می‌تواند درباره‌ی هر بخش از کد توضیح دهد.
