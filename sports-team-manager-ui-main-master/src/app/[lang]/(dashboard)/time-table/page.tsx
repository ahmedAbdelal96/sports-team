import { getSeasons } from "@/actions/season/get-seasons";
import { getTimeTables } from "@/actions/time-table/get-time-tables";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { TimeTableTable } from "@/modules/time-table/list/time-table-table";
import { SearchParams } from "@/types";
import { searchTimeTableParamsSchema } from "@/utils/table-validators/time-table.validator";
import { cookies } from "next/headers";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Time Tables"),
};

const pageHeader = {
  title: "Time Tables",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "Time Tables",
    },
  ],
};

type Params = Promise<{ lang: string }>;

interface TimeTablesPageProps {
  params: Params;
  searchParams: SearchParams;
}

export default async function TimeTablesPage({
  params,
  searchParams,
}: TimeTablesPageProps) {
  const { lang } = await params;
  const search = searchTimeTableParamsSchema.parse(await searchParams);

  const cookieStore = await cookies();
  const selectedTeamId = cookieStore.get("selectedTeamId")?.value;
  const tablePromise = getTimeTables({
    ...search,
    team: selectedTeamId,
  });
  const seasons = await getSeasons();
  return (
    <TableLayout
      header="Time Tables"
      data={[]}
      fileName="time-tables"
      lang={lang}
      {...pageHeader}
    >
      <Suspense fallback={<DataTableSkeleton columnCount={5} />}>
        <TimeTableTable
          tablePromise={tablePromise}
          lang={lang}
          seasons={seasons.data.data}
        />
      </Suspense>
    </TableLayout>
  );
}
