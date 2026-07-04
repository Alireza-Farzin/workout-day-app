# Workout Day App

## Getting Started

```bash
npm install
npm run dev       # Start the development server
npm run build     # Create a production build in the dist folder
npm run typecheck # Run TypeScript type checking without building
```

**Tech Stack:** **React 18 + TypeScript + Vite + Tailwind CSS** (no UI component library).

---

# Project Structure (Feature-Based)

```text
src/
  App.tsx                      Composes only WorkoutPage
  index.css                    Tailwind imports + a small base layer
  features/
    workout/
      types/                   Domain types (Exercise, WorkoutDay)
      data/workoutDay.ts        Data equivalent to day-workout.json
      hooks/                    Business logic separated from UI
        useWorkoutDay.ts         Data access layer
        useTheme.ts              Light/Dark theme management
        useImageFallback.ts      Image loading fallback handler
        useDialogDismiss.ts      Escape key + scroll lock (reusable for any modal)
        useExerciseSheet.ts      Selected exercise state for the detail view
      utils/format.ts           Pure utility functions (number formatting, sets/reps/rest)
      components/               Presentational UI components only
        Header.tsx
        ExerciseList.tsx
        ExerciseCard.tsx
        ExerciseSheet.tsx
        ScoreBoard.tsx          Reusable signature component for both cards and detail sheet
        Chip.tsx
        Badge.tsx
        icons.tsx
      WorkoutPage.tsx           Container component that invokes hooks and passes props
```

### Architecture

The application follows a **feature-based architecture** with a clear separation between presentation and business logic.

* Components inside `components/` are purely presentational and receive data exclusively through props.
* All state management, side effects, and reusable logic are encapsulated inside custom hooks located in `hooks/`.
* `WorkoutPage.tsx` acts as the single container component responsible for invoking hooks and providing data to the UI, following the **Container/Presentational** design pattern.
* Utility functions are isolated in `utils/` to keep formatting logic pure and reusable.
* Domain models are defined in `types/`, while static data is kept in `data/`.

---

# Design Decisions

### Signature Workout Display

The **Sets × Reps** value is presented as an LED-inspired digital display using **JetBrains Mono**, a coral accent color, and a subtle glow effect on a dark background. This design mimics gym equipment displays and immediately highlights the most critical information for the athlete.

### Color Palette

Instead of relying on common AI-generated palettes (cream/terracotta or dark/neon), the interface uses a light sage-gray background with two carefully selected accent colors:

* **Deep Green** for target muscle indicators
* **Coral** for workout intensity and the signature scoreboard

This creates a clean and recognizable visual identity.

### Typography

Two fonts are combined intentionally:

* **Vazirmatn** for Persian content
* **JetBrains Mono** with `tabular-nums` for numerical values

This improves readability while creating a clear distinction between descriptive content and workout metrics.

### Mobile-First Experience

The interface is designed mobile-first.

* Exercise cards appear in a single-column layout on smaller screens.
* From the `sm:` breakpoint onward, cards switch to a responsive two-column grid.
* Exercise details are displayed as a bottom sheet on mobile devices and automatically transform into a centered modal on desktop.

### Accessibility

Accessibility considerations include:

* Global `focus-visible` styling
* Semantic `aria-*` attributes for buttons and dialogs
* Keyboard support with Escape-to-close behavior
* Respect for `prefers-reduced-motion` through Tailwind's `motion-reduce` utilities

---

# Bonus Features

The project includes several enhancements beyond the core requirements:

* Exercise detail view with embedded video, target muscles, and step-by-step instructions
* Dark Mode support
* Smooth card entrance animations
* Animated bottom sheet transitions
* SVG image fallback for failed image loading
* Reusable custom hooks for dialog management, theme handling, and image fallback
* Feature-based folder organization for better scalability and maintainability

---

# Principles

* Feature-based project structure
* Container/Presentational architecture
* Reusable custom hooks
* Pure utility functions
* Responsive and mobile-first design
* Accessible UI components
* Type-safe implementation using TypeScript
* Reusable UI elements with minimal duplication
