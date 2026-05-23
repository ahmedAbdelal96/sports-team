"use client";

import { useTranslation } from "@/app/i18n/client";
import { DataTable } from "@/components/shared/data-table/data-table";
import { DataTableToolbar } from "@/components/shared/data-table/data-table-toolbar";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { useDataTable } from "@/hooks/use-data-table";
import { Season } from "@/types/season";
import { use, useMemo } from "react";
import { getColumns } from "./injury-table-columns";
import { InjuryTableToolbarActions } from "./injury-table-toolbar-actions";

interface DataTableProps {
  tablePromise: any;
  lang: string;
  seasons: Season[];
}

// Metric Card Component
function MetricCard({
  title,
  value,
  icon,
  color = "blue",
  lang,
}: {
  title: string;
  value: number;
  icon: string;
  color?: string;
  lang: string;
}) {
  const colorClasses = {
    blue: "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-300",
    green:
      "bg-green-50 border-green-200 text-green-700 dark:bg-green-950 dark:border-green-800 dark:text-green-300",
    yellow:
      "bg-yellow-50 border-yellow-200 text-yellow-700 dark:bg-yellow-950 dark:border-yellow-800 dark:text-yellow-300",
    red: "bg-red-50 border-red-200 text-red-700 dark:bg-red-950 dark:border-red-800 dark:text-red-300",
    gray: "bg-gray-50 border-gray-200 text-gray-700 dark:bg-gray-950 dark:border-gray-800 dark:text-gray-300",
  };

  return (
    <div
      className={`p-4 rounded-lg border ${
        colorClasses[color as keyof typeof colorClasses]
      } transition-all duration-200 hover:shadow-md`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-75">{title}</p>
          <p className="text-2xl font-bold mt-1">{value.toLocaleString()}</p>
        </div>
        <div className="text-2xl opacity-60">{icon}</div>
      </div>
    </div>
  );
}

export function InjuriesTable({ tablePromise, lang, seasons }: DataTableProps) {
  const { t } = useTranslation(lang!, "table");
  const {
    //@ts-ignore
    data: { data, pageCount, minor, moderate, severe },
  } = use(tablePromise);

  const columns = useMemo(() => getColumns(t, lang), [t, lang]);

  const filterFields: any = [
    {
      label: t("table-search"),
      value: "reason",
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
      label: t("table-severity"),
      value: "dates",
      placeholder: t("table-severity"),
      options: [
        { id: "MINOR", label: t("MINOR"), value: "MINOR" },
        { id: "MODERATE", label: t("MODERATE"), value: "MODERATE" },
        { id: "SEVERE", label: t("SEVERE"), value: "SEVERE" },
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

  // Calculate total
  const total = (minor || 0) + (moderate || 0) + (severe || 0);

  return (
    <>
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard
          title={t("total")}
          value={total}
          icon="📊"
          color="gray"
          lang={lang}
        />
        <MetricCard
          title={t("minor")}
          value={minor || 0}
          icon="🟢"
          color="green"
          lang={lang}
        />
        <MetricCard
          title={t("moderate")}
          value={moderate || 0}
          icon="🟡"
          color="yellow"
          lang={lang}
        />
        <MetricCard
          title={t("severe")}
          value={severe || 0}
          icon="🔴"
          color="red"
          lang={lang}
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
          <InjuryTableToolbarActions table={table} lang={lang} />
        </DataTableToolbar>
      </DataTable>
    </>
  );
}
