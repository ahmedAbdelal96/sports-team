"use client";

import { useTranslation } from "@/app/i18n/client";
import MetricCard from "@/components/shared/cards/metric-card";
import { DataTable } from "@/components/shared/data-table/data-table";
import { DataTableToolbar } from "@/components/shared/data-table/data-table-toolbar";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { useDataTable } from "@/hooks/use-data-table";
import { Season } from "@/types/season";
import { CheckCircle, MinusCircle, Trophy, XCircle } from "lucide-react";
import { use, useMemo } from "react";
import { getColumns } from "./match-table-columns";
import { MatchTableToolbarActions } from "./match-table-toolbar-actions";

interface DataTableProps {
  tablePromise: any;
  lang: string;
  seasons: Season[];
}

export function MatchesTable({ tablePromise, lang, seasons }: DataTableProps) {
  const { t } = useTranslation(lang!, "table");
  const {
    //@ts-ignore
    data: { data, pageCount, winCount, drawCount, loseCount, totalCount },
  } = use(tablePromise);

  const columns = useMemo(() => getColumns(t, lang), []);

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
      sorting: [{ id: "date", desc: true }],
      columnPinning: { right: ["actions"] },
    },
    // For remembering the previous row selection on page change
    getRowId: (originalRow, index) => `${originalRow.id}-${index}`,
    /* */
  });

  return (
    <>
      {/* Match Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <MetricCard
          title="text-total-number-of-matches"
          metric={totalCount.toLocaleString()}
          icon={<Trophy className="h-6 w-6 text-purple-600" />}
          iconClassName="bg-purple-100 text-purple-600"
          lang={lang}
        />
        <MetricCard
          title="text-total-number-of-win"
          metric={winCount.toLocaleString()}
          icon={<CheckCircle className="h-6 w-6 text-green-600" />}
          iconClassName="bg-green-100 text-green-600"
          lang={lang}
        />
        <MetricCard
          title="text-total-number-of-draw"
          metric={drawCount.toLocaleString()}
          icon={<MinusCircle className="h-6 w-6 text-yellow-600" />}
          iconClassName="bg-yellow-100 text-yellow-600"
          lang={lang}
        />
        <MetricCard
          title="text-total-number-of-lose"
          metric={loseCount.toLocaleString()}
          icon={<XCircle className="h-6 w-6 text-red-600" />}
          iconClassName="bg-red-100 text-red-600"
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
          <MatchTableToolbarActions table={table} lang={lang} />
        </DataTableToolbar>
      </DataTable>
    </>
  );
}
