"use client";

import { useTranslation } from "@/app/i18n/client";
import { DataTable } from "@/components/shared/data-table/data-table";
import { DataTableToolbar } from "@/components/shared/data-table/data-table-toolbar";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { useDataTable } from "@/hooks/use-data-table";
import { Season } from "@/types/season";
import { use, useMemo } from "react";
import { getColumns } from "./time-table-table-columns";
import { TimeTableToolbarActions } from "./time-table-table-toolbar-actions";

interface DataTableProps {
  tablePromise: any;
  lang: string;
  seasons: Season[];
}

export function TimeTableTable({
  tablePromise,
  lang,
  seasons,
}: DataTableProps) {
  const { t } = useTranslation(lang!, "table");
  const {
    //@ts-ignore
    data: { data, pageCount, minor, moderate, severe },
  } = use(tablePromise);

  const columns = useMemo(() => getColumns(t, lang), [t, lang]);

  const filterFields: any = [
    {
      label: t("table-search"),
      value: "name",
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
      <DateRangePicker
        lang={lang}
        triggerSize="sm"
        triggerClassName="ml-auto w-56 sm:w-60"
        align="end"
        placeholder={t("table-select-date-range")}
      />
      <DataTable table={table} lang={lang}>
        <DataTableToolbar table={table} filterFields={filterFields} lang={lang}>
          <TimeTableToolbarActions table={table} lang={lang} />
        </DataTableToolbar>
      </DataTable>
    </>
  );
}
