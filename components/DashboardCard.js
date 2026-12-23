"use client";

export default function DashboardCard({
  icon: Icon,
  title,
  value,
  unit,
  note,
  badgeText,
  tone = "blue", // "blue" | "green" | "red"
}) {
  const toneStyles = {
    blue: {
      border: "border-blue-100",
      iconBg: "bg-brand-blueSoft text-brand-blue",
      badge: "bg-brand-blueSoft text-brand-blue",
      valueText: "text-slate-900",
    },
    green: {
      border: "border-green-100",
      iconBg: "bg-brand-greenSoft text-brand-green",
      badge: "bg-brand-greenSoft text-brand-greenDark",
      valueText: "text-slate-900",
    },
    red: {
      border: "border-red-200",
      iconBg: "bg-brand-redSoft text-brand-red",
      badge: "bg-brand-redSoft text-brand-red",
      valueText: "text-brand-red",
    },
  };

  const styles = toneStyles[tone] || toneStyles.blue;

  return (
    <div
      className={`rounded-2xl border-2 bg-white p-6 shadow-sm transition-shadow hover:shadow-md ${styles.border}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-lg font-semibold text-slate-600">{title}</span>
        {Icon && (
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${styles.iconBg}`}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-baseline gap-2">
        <span className={`text-4xl font-extrabold tracking-tight ${styles.valueText}`}>
          {value}
        </span>
        {unit && <span className="text-lg font-semibold text-slate-500">{unit}</span>}
      </div>
      {badgeText && (
        <span
          className={`mt-2.5 inline-block rounded-full px-3 py-0.5 text-sm font-bold ${styles.badge}`}
        >
          {badgeText}
        </span>
      )}
      {note && <p className="mt-2 text-base font-medium text-slate-500">{note}</p>}
    </div>
  );
}
