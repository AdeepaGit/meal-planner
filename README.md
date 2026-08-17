# Meal Planner + Auto Shopping List

Plan a week of meals and auto-generate a de-duplicated shopping list. See
`Meal_Planner_Specification.pdf` for the full spec.

## Stack
Next.js (App Router) + TypeScript + Tailwind · MongoDB Atlas + Mongoose ·
NextAuth.js (credentials + bcrypt) · `convert-units` · Vercel

## Getting started
```bash
npm install
cp .env.example .env.local   # fill in MONGODB_URI and NEXTAUTH_SECRET
npm run dev
```

## Project structure
```
src/
  app/
    (auth)/login, (auth)/signup        # Dev A
    (dashboard)/recipes                # Dev B
    (dashboard)/calendar               # Dev C
    (dashboard)/shopping-list          # Dev A (Wk2) / Dev C (checklist)
    api/{auth,ingredients,recipes,calendar,shopping-list,checklist}/
  models/       # Mongoose schemas: User, Ingredient, Recipe, CalendarEntry, ShoppingList
  lib/          # db.ts (Mongo connection), auth.ts (NextAuth config), unitConversion.ts
  components/   # one folder per module, mirrors ownership below
```
Module ownership is also enforced via `CODEOWNERS` — update the usernames there
once GitHub handles are assigned.

## Team & module ownership
| Dev | Week 1 | Week 2 |
|---|---|---|
| A | Auth (US-1: signup/login/session/isolation) | Shopping list generation (US-7, same-family conversion) |
| B | Canonical ingredients + typeahead (US-2/3/4 CRUD groundwork) | Recipe edit/delete, ingredient creation flow |
| C | Calendar assignment + week navigation (US-5, US-9) | Checklist (US-8), empty states, polish |

Data flow / dependency order: **Auth → Recipes/Ingredients → Calendar → Shopping List → Checklist**
(each module depends on data the previous one creates), so Week 1 modules can
be built largely in parallel, converging on the shopping list in Week 2.

## Git workflow
- `main` — always deployable, protected, merges only via PR.
- `develop` — integration branch; Week 1 checkpoint merges land here.
- `feature/<module>-<short-desc>` branches off `develop`, e.g. `feature/auth-signup`,
  `feature/ingredients-typeahead`, `feature/calendar-assign`.
- Open a PR into `develop`; at least one of the other two devs reviews
  (CODEOWNERS will request this automatically once pushed to GitHub).
- End-of-Week-1: all three modules merged into `develop` and demoable together
  before Week 2 work starts.
- Squash-merge feature branches to keep `develop` history readable.

## Scripts
- `npm run dev` — local dev server
- `npm run build` / `npm start` — production build/run
- `npm run lint` — ESLint
