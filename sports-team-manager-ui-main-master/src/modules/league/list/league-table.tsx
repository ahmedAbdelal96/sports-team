"use client";

import { useTranslation } from "@/app/i18n/client";
import MetricCard from "@/components/shared/cards/metric-card";
import { DataTable } from "@/components/shared/data-table/data-table";
import { DataTableToolbar } from "@/components/shared/data-table/data-table-toolbar";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { useDataTable } from "@/hooks/use-data-table";
import { Season } from "@/types/season";
import { BuildingIcon, TrophyIcon } from "lucide-react";
import { use, useMemo } from "react";
import { RiGlobalLine } from "react-icons/ri";
import { getColumns } from "./league-table-columns";
import { LeagueTableToolbarActions } from "./league-table-toolbar-actions";

interface DataTableProps {
  tablePromise: any;
  lang: string;
  seasons: Season[];
}

export function LeaguesTable({ tablePromise, lang, seasons }: DataTableProps) {
  const { t } = useTranslation(lang!, "table");
  const { t: tCommon } = useTranslation(lang!, "common");
  const {
    //@ts-ignore
    data: { data, pageCount, localCount, globalCount },
  } = use(tablePromise);

  const columns = useMemo(() => getColumns(t, lang), []);

  const totalCount = localCount + globalCount;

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
      sorting: [{ id: "startDate", desc: true }],
      columnPinning: { right: ["actions"] },
    },
    // For remembering the previous row selection on page change
    getRowId: (originalRow, index) => `${originalRow.id}-${index}`,
    /* */
  });

  return (
    <>
      {/* League Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-6">
        <MetricCard
          title="text-total-leagues"
          metric={totalCount.toLocaleString()}
          icon={<TrophyIcon className="h-6 w-6 text-orange-600" />}
          iconClassName="bg-orange-100 text-orange-600"
          lang={lang}
        />
        <MetricCard
          title="text-local-leagues"
          metric={localCount.toLocaleString()}
          icon={<BuildingIcon className="h-6 w-6 text-blue-600" />}
          iconClassName="bg-blue-100 text-blue-600"
          lang={lang}
        />
        <MetricCard
          title="text-global-leagues"
          metric={globalCount.toLocaleString()}
          icon={<RiGlobalLine className="h-6 w-6 text-green-600" />}
          iconClassName="bg-green-100 text-green-600"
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
          <LeagueTableToolbarActions table={table} lang={lang} />
        </DataTableToolbar>
      </DataTable>
    </>
  );
}
