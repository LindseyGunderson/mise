import { useState } from "react";
import { getWeekStart, getWeekDates, formatDateKey } from "./mealPlannerUtils";

export function MealPlanner() {
  const [currentWeek, setCurrentWeek] = useState(() => getWeekStart());

  const weekDates = getWeekDates(currentWeek);

  const goToPreviousWeek = () => {
    const previousWeek = new Date(currentWeek);

    previousWeek.setDate(previousWeek.getDate() - 7);

    setCurrentWeek(previousWeek);
  };

  const goToNextWeek = () => {
    const nextWeek = new Date(currentWeek);

    nextWeek.setDate(nextWeek.getDate() + 7);

    setCurrentWeek(nextWeek);
  };

  const firstDate = weekDates[0];
  const lastDate = weekDates[6];

  const weekLabel = `${firstDate.toLocaleDateString("en-CA", {
    month: "long",
    day: "numeric",
  })} – ${lastDate.toLocaleDateString("en-CA", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })}`;

function formatDayName(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    weekday: "short",
  }).format(date);
}

function formatDayNumber(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    day: "numeric",
  }).format(date);
}

const goToToday = () => {
  setCurrentWeek(getWeekStart());
};

  return (
    <section>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-[#183C2B]">
          Meal Planner
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Make dinner decisions a little easier.
        </p>
        <div className="mt-5 border-b border-[#E5E5E0]" />
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#183C2B]">
              {weekLabel}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your weekly dinner plan
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToToday}
                className="rounded-lg border border-[#E5E5E0] bg-white px-3 py-2 text-xs font-medium text-[#183C2B] transition hover:bg-[#F8F5EF]"
              >
                Today
              </button>

              <button
                type="button"
                onClick={goToPreviousWeek}
                aria-label="Previous week"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E0] bg-white text-[#183C2B] transition hover:bg-[#F8F5EF]"
              >
                <span aria-hidden="true">‹</span>
              </button>

              <button
                type="button"
                onClick={goToNextWeek}
                aria-label="Next week"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E0] bg-white text-[#183C2B] transition hover:bg-[#F8F5EF]"
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        {weekDates.map((date) => {
          const dateKey = formatDateKey(date);
          const isToday = dateKey === formatDateKey(new Date());

          return (
            <div
              key={dateKey}
              className={`flex min-h-52 flex-col rounded-xl border p-3 transition-colors ${
                isToday
                  ? "border-[#183C2B] bg-[#183C2B] text-white"
                  : "border-[#E5E5E0] bg-white text-[#183C2B]"
              }`}
            >
              <div className="mb-3 flex flex-col items-start gap-1">
                <span
                  className={`text-xs font-medium uppercase tracking-wide ${
                    isToday ? "text-white/70" : "text-gray-500"
                  }`}
                >
                  {formatDayName(date)}
                </span>

                <span className="text-2xl font-semibold leading-none">
                  {formatDayNumber(date)}
                </span>

                <div
                  className={`mt-2 h-px w-full ${
                    isToday ? "bg-white/20" : "bg-[#E5E5E0]"
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-2">
                <span
                  className={isToday ? "text-[#DCE8DC]" : "text-[#B5B5AC]"}
                  aria-hidden="true"
                >
                  <span className="text-xl">🍽</span>
                </span>

                <span
                  className={`text-center text-xs ${
                    isToday ? "text-white/70" : "text-gray-400"
                  }`}
                >
                  Nothing planned yet
                </span>
              </div>
              <button
                type="button"
                className={`mt-2 flex w-full items-center justify-center gap-2 rounded-lg px-2 py-2.5 text-xs font-medium transition-colors ${
                  isToday
                    ? "bg-[#C94E27] text-white hover:bg-[#AD4020]"
                    : "bg-[#E8EEE7] text-[#183C2B] hover:bg-[#DCE6DA]"
                }`}
              >
                <span aria-hidden="true">+</span>
                Add dinner
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
