"use client";

import { useTranslation } from "@/app/i18n/client";
import { DataTable } from "@/components/shared/data-table/data-table";
import { DataTableToolbar } from "@/components/shared/data-table/data-table-toolbar";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { useDataTable } from "@/hooks/use-data-table";
import { Season } from "@/types/season";
import { use, useMemo } from "react";
import { getColumns } from "./attendance-table-columns";
import { AttendanceTableToolbarActions } from "./attendance-table-toolbar-actions";

interface AttendanceTableProps {
  tablePromise: any;
  lang: string;
  seasons: Season[];
}

export function AttendanceTable({
  tablePromise,
  lang,
  seasons,
}: AttendanceTableProps) {
  const { t } = useTranslation(lang!, "table");
  const {
    //@ts-ignore
    data: { data, pageCount },
  } = use(tablePromise);

  const columns = useMemo(() => getColumns(t, lang), [t, lang]);

  const filterFields: any = [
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
      value: "type",
      placeholder: t("table-type"),
      options: [
        {
          id: "trainingSession",
          label: t("table-trainingSession"),
          value: "trainingSession",
        },
        {
          id: "match",
          label: t("table-match"),
          value: "match",
        },
        {
          id: "camp",
          label: t("table-camp"),
          value: "camp",
        },
        {
          id: "general",
          label: t("table-other"),
          value: "general",
        },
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{t("Attendance Management")}</h1>
          <p className="text-muted-foreground">
            {t("Manage team attendance, view QR codes, and track check-ins")}
          </p>
        </div>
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
          <AttendanceTableToolbarActions table={table} lang={lang} />
        </DataTableToolbar>
      </DataTable>
    </>
  );
}
