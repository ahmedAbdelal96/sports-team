import { getPenalties } from "@/actions/penalty/get-penalties";
import { getSeasons } from "@/actions/season/get-seasons";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { PenaltiesTable } from "@/modules/penalty/list/penalty-table";
import { SearchParams } from "@/types";
import { searchPenaltyParamsSchema } from "@/utils/table-validators/penalty.validator";
import { cookies } from "next/headers";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Penalty"),
};

const pageHeader: { title: string; breadcrumb: any[] } = {
  title: "text-penalties",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "text-penalties",
    },
  ],
};

type Params = Promise<{ lang: string }>;

export default async function PenaltyPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { lang } = await params;

  const search = searchPenaltyParamsSchema.parse(await searchParams);
  const cookieStore = await cookies();
  const selectedTeamId = cookieStore.get("selectedTeamId")?.value;
  const tablePromise = getPenalties({
    ...search,
    team: selectedTeamId,
    type: search.reason,
    name: search.penaltyDetails,
  });
  const seasons = await getSeasons();
  return (
    <TableLayout
      title={pageHeader.title}
      breadcrumb={pageHeader.breadcrumb}
      data={[]}
      fileName="penalties_data"
      lang={lang}
      //TODO make the headers
      header="ID,Name,Category,Product Thumbnail,SKU,Stock,Price,Status,Rating"
    >
      <Suspense
        fallback={
          <DataTableSkeleton
            columnCount={6}
            searchableColumnCount={1}
            filterableColumnCount={1}
            cellWidths={["10rem", "28rem", "12rem", "12rem", "12rem", "8rem"]}
            shrinkZero
          />
        }
      >
        <PenaltiesTable
          tablePromise={tablePromise}
          lang={lang}
          seasons={seasons.data.data}
        />
      </Suspense>
    </TableLayout>
  );
}
