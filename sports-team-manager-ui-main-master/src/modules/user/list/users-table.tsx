"use client";

import { useTranslation } from "@/app/i18n/client";
import { DataTable } from "@/components/shared/data-table/data-table";
import { DataTableToolbar } from "@/components/shared/data-table/data-table-toolbar";
import { genderOptions } from "@/config/constants";
import { useDataTable } from "@/hooks/use-data-table";
import { use, useMemo } from "react";
import { getColumns } from "./user-table-columns";
import { UsersMetricCards } from "./users-metrics";
import { TasksTableToolbarActions } from "./users-table-toolbar-actions";
//TODO : remove any
interface DataTableProps {
  tablePromise: any;
  lang: string;
}

export function UsersTable({ tablePromise, lang }: DataTableProps) {
  const { t } = useTranslation(lang!, "table");
  const {
    //@ts-ignore
    data: { data, pageCount, totalUsers, activeUsers, inactiveUsers },
  } = use(tablePromise);

  const columns = useMemo(() => getColumns(t, lang), []);

  const filterFields: any = [
    {
      label: t("table-search"),
      value: "name",
      placeholder: t("table-search"),
    },
    {
      label: t("table-gender"),
      value: "gender",
      options: genderOptions.map((stat: any) => ({
        id: stat.value,
        label: t(stat.label),
        value: stat.value,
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
      <UsersMetricCards
        lang={lang}
        data={{ totalUsers, activeUsers, inactiveUsers }}
      />
      <DataTable table={table} lang={lang}>
        <DataTableToolbar table={table} filterFields={filterFields} lang={lang}>
          <TasksTableToolbarActions table={table} lang={lang} />
        </DataTableToolbar>
      </DataTable>
    </>
  );
}
