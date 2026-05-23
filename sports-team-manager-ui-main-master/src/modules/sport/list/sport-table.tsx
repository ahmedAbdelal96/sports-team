"use client";

import { useTranslation } from "@/app/i18n/client";
import { DataTable } from "@/components/shared/data-table/data-table";
import { DataTableToolbar } from "@/components/shared/data-table/data-table-toolbar";
import { useDataTable } from "@/hooks/use-data-table";
import { use, useMemo } from "react";
import { getColumns } from "./sport-table-columns";
import { TasksTableToolbarActions } from "./sport-table-toolbar-actions";
//TODO : remove any
interface DataTableProps {
  tablePromise: any;
  lang: string;
}

export function SportsTable({ tablePromise, lang }: DataTableProps) {
  const { t } = useTranslation(lang!, "table");
  const {
    //@ts-ignore
    data: { data, pageCount },
  } = use(tablePromise);

  const columns = useMemo(() => getColumns(t, lang), []);

  const filterFields: any = [
    {
      label: t("table-search"),
      value: "name",
      placeholder: t("table-search"),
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
      {/* <UsersMetricCards
        lang={lang}
        data={{
          usersCount,
          playersCount,
          administrativeCount,
          supervisorsCount,
        }}
        className="@2xl:grid-cols-2 @6xl:grid-cols-4 4xl:gap-8 my-5"
      /> */}
      <DataTable table={table} lang={lang}>
        <DataTableToolbar table={table} filterFields={filterFields} lang={lang}>
          <TasksTableToolbarActions table={table} lang={lang} />
        </DataTableToolbar>
      </DataTable>
    </>
  );
}
