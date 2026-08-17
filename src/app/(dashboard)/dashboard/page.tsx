import Link from "next/link";
import {
  Plus,
  CalendarDays,
  ShoppingCart,
  Sparkles,
  ChevronRight,
  UtensilsCrossed,
  AlertTriangle,
  Heart,
} from "lucide-react";

// Placeholder data — will be replaced once the calendar/shopping-list APIs are wired up (US-5, US-7).
const WEEK_RANGE = "Nov 12 - Nov 18";
const STATS = [
  { value: "14", label: "Meals Planned" },
  { value: "4", label: "Recipes to Try" },
  { value: "32", label: "Items to Buy" },
  { value: "100%", label: "Prep Ready", accent: true },
];

const QUICK_ACTIONS = [
  {
    href: "/calendar",
    icon: CalendarDays,
    title: "Plan Next Week",
    subtitle: "Start drafting your meals",
  },
  {
    href: "/shopping-list",
    icon: ShoppingCart,
    title: "View Shopping List",
    subtitle: "32 items remaining",
  },
  {
    href: "/recipes",
    icon: Sparkles,
    title: "Auto-Generate Plan",
    subtitle: "Based on favorites",
  },
];

const SUGGESTED = [
  { name: "Mediterranean Bowl", tint: "from-lime-200 to-emerald-300" },
  { name: "Tomato Soup & Grilled Cheese", tint: "from-orange-200 to-rose-300" },
  { name: "Sesame Noodle Salad", tint: "from-teal-200 to-cyan-300" },
];

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, Chef.</h1>
      <p className="mt-1.5 text-[15px] text-muted">Here&apos;s your meal plan overview for the week.</p>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* This Week's Plan */}
        <section className="rounded-2xl border border-border bg-surface p-6 shadow-[0_2px_8px_rgba(20,30,50,0.05)] lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">This Week&apos;s Plan</h2>
            <span className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted">
              {WEEK_RANGE}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-xl bg-background p-4 text-center">
                <div className={`text-2xl font-bold ${stat.accent ? "text-brand" : "text-foreground"}`}>
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <p className="text-xs font-semibold tracking-wide text-muted">TODAY&apos;S HIGHLIGHTS</p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl bg-background p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <UtensilsCrossed className="h-4.5 w-4.5" strokeWidth={2} />
                </span>
                <div>
                  <div className="text-xs text-muted">Dinner</div>
                  <div className="text-sm font-semibold text-foreground">Lemon Herb Salmon</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-danger-soft p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-danger">
                  <AlertTriangle className="h-4.5 w-4.5" strokeWidth={2} />
                </span>
                <div>
                  <div className="text-xs text-danger/80">Missing</div>
                  <div className="text-sm font-semibold text-foreground">Fresh Dill (1 bunch)</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick actions */}
        <section className="flex flex-col gap-3">
          <Link
            href="/recipes/new"
            className="flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-[15px] font-semibold text-white transition hover:bg-brand-hover"
          >
            <Plus className="h-4.5 w-4.5" strokeWidth={2.25} />
            Create New Recipe
          </Link>

          {QUICK_ACTIONS.map(({ href, icon: Icon, title, subtitle }) => (
            <Link
              key={title}
              href={href}
              className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 transition hover:border-brand/30 hover:shadow-[0_2px_8px_rgba(20,30,50,0.05)]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Icon className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-foreground">{title}</div>
                <div className="text-xs text-muted">{subtitle}</div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted" />
            </Link>
          ))}
        </section>
      </div>

      {/* Suggested for you */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">Suggested for You</h2>
          <Link href="/recipes" className="text-sm font-semibold text-brand hover:text-brand-hover">
            View All
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {SUGGESTED.map((recipe) => (
            <div
              key={recipe.name}
              className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_2px_8px_rgba(20,30,50,0.05)]"
            >
              <div className={`relative h-40 bg-gradient-to-br ${recipe.tint}`}>
                <button
                  aria-label={`Save ${recipe.name}`}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-foreground shadow-sm transition hover:text-brand"
                >
                  <Heart className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
              <div className="p-4">
                <div className="text-sm font-semibold text-foreground">{recipe.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
