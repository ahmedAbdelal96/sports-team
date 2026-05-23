"use client";

import { useTranslation } from "@/app/i18n/client";
import { DataTable } from "@/components/shared/data-table/data-table";
import { DataTableToolbar } from "@/components/shared/data-table/data-table-toolbar";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { useDataTable } from "@/hooks/use-data-table";
import { Season } from "@/types/season";
import { use, useMemo } from "react";
import { getColumns } from "./penalty-table-columns";
import { PenaltyTableToolbarActions } from "./penalty-table-toolbar-actions";

interface DataTableProps {
  tablePromise: any;
  lang: string;
  seasons: Season[];
}

// Enhanced Penalty Metric Card Component
function PenaltyMetricCard({
  title,
  value,
  icon,
  color = "blue",
  description,
  trend,
  lang,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color?: string;
  description?: string;
  trend?: string;
  lang: string;
}) {
  const { t } = useTranslation(lang!, "table");
  const colorClasses = {
    blue: {
      bg: "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900",
      border: "border-blue-200 dark:border-blue-800",
      text: "text-blue-700 dark:text-blue-300",
      iconBg: "bg-blue-100 dark:bg-blue-900",
      number: "text-blue-900 dark:text-blue-100",
    },
    red: {
      bg: "bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900",
      border: "border-red-200 dark:border-red-800",
      text: "text-red-700 dark:text-red-300",
      iconBg: "bg-red-100 dark:bg-red-900",
      number: "text-red-900 dark:text-red-100",
    },
    amber: {
      bg: "bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900",
      border: "border-amber-200 dark:border-amber-800",
      text: "text-amber-700 dark:text-amber-300",
      iconBg: "bg-amber-100 dark:bg-amber-900",
      number: "text-amber-900 dark:text-amber-100",
    },
    purple: {
      bg: "bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900",
      border: "border-purple-200 dark:border-purple-800",
      text: "text-purple-700 dark:text-purple-300",
      iconBg: "bg-purple-100 dark:bg-purple-900",
      number: "text-purple-900 dark:text-purple-100",
    },
  };

  const colors = colorClasses[color as keyof typeof colorClasses];

  return (
    <div
      className={`${colors.bg} ${colors.border} border rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className={`${colors.iconBg} p-2 rounded-lg`}>{icon}</div>
            <div>
              <h3
                className={`text-sm font-semibold ${colors.text} uppercase tracking-wide`}
              >
                {t(title)}
              </h3>
              {description && (
                <p className={`text-xs ${colors.text} opacity-75 mt-0.5`}>
                  {t(description)}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <p className={`text-3xl font-bold ${colors.number}`}>
              {value.toLocaleString()}
            </p>
            {trend && (
              <p className={`text-xs ${colors.text} opacity-70`}>{t(trend)}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PenaltiesTable({
  tablePromise,
  lang,
  seasons,
}: DataTableProps) {
  const { t } = useTranslation(lang!, "table");
  const {
    //@ts-ignore
    data: { data, pageCount, suspensions, warnings, fines },
  } = use(tablePromise);
  const columns = useMemo(() => getColumns(t, lang), []);

  // Calculate total penalties
  const totalPenalties = (suspensions || 0) + (warnings || 0) + (fines || 0);

  const filterFields: any = [
    {
      label: t("table-search"),
      value: "penaltyDetails",
      placeholder: t("table-search"),
    },
    {
      label: t("table-season"),
      value: "season",
      placeholder: t("table-season"),
      options: seasons.map((season: Season) => ({
        id: season.id,
        label: t(season.name),
        value: season.id,
      })),
    },
    {
      label: t("table-type"),
      value: "reason",
      placeholder: t("table-type"),
      options: [
        { id: "SUSPENSIONS", label: t("SUSPENSIONS"), value: "SUSPENSIONS" },
        { id: "WARNING", label: t("WARNING"), value: "WARNING" },
        { id: "FINES", label: t("FINES"), value: "FINES" },
      ],
    },
  ];

  const { table } = useDataTable({
    data,
    columns,
    pageCount,
    /* optional props */
    filterFields,
    initialState: {
      sorting: [{ id: "createdAt", desc: true }],
      columnPinning: { right: ["actions"] },
    },
    // For remembering the previous row selection on page change
    getRowId: (originalRow, index) => `${originalRow.id}-${index}`,
    /* */
  });

  return (
    <>
      {/* Enhanced Penalty Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4  gap-6 mb-8">
        <PenaltyMetricCard
          lang={lang}
          title={t("total")}
          value={totalPenalties}
          icon={
            <svg
              className="w-5 h-5 text-purple-600 dark:text-purple-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          }
          color="purple"
          description={t("penalties-analytics")}
          trend={
            totalPenalties > 0
              ? `${data?.length || 0} ${t("cases")}`
              : t("no-recent-activities")
          }
        />

        <PenaltyMetricCard
          lang={lang}
          title={t("suspensions")}
          value={suspensions || 0}
          icon={
            <svg
              className="w-5 h-5 text-red-600 dark:text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L5.636 5.636"
              />
            </svg>
          }
          color="red"
          description="Player suspensions"
          trend={suspensions > 0 ? "Disciplinary action" : "Good conduct"}
        />

        <PenaltyMetricCard
          lang={lang}
          title={t("warnings")}
          value={warnings || 0}
          icon={
            <svg
              className="w-5 h-5 text-amber-600 dark:text-amber-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.728-.833-2.464 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          }
          color="amber"
          description="Official warnings"
          trend={warnings > 0 ? "Caution issued" : "Clean record"}
        />

        <PenaltyMetricCard
          lang={lang}
          title={t("fines")}
          value={fines || 0}
          icon={
            <svg
              className="w-5 h-5 text-blue-600 dark:text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
              />
            </svg>
          }
          color="blue"
          description="Financial penalties"
          trend={fines > 0 ? "Monetary sanctions" : "No fines"}
        />
      </div>

      <DateRangePicker
        lang={lang}
        triggerSize="sm"
        triggerClassName="ml-auto w-56 sm:w-60"
        align="end"
        placeholder={t("table-select-date-range")}
      />
      <DataTable table={table} lang={lang}>
        <DataTableToolbar table={table} filterFields={filterFields} lang={lang}>
          <PenaltyTableToolbarActions table={table} lang={lang} />
        </DataTableToolbar>
      </DataTable>
    </>
  );
}
