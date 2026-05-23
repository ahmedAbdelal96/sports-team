import { getTeams } from "@/actions/team/get-teams";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { TeamsTable } from "@/modules/team/list/team-table";
import { SearchParams } from "@/types";
import { searchTeamParamsSchema } from "@/utils/table-validators/team.validator";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Teams"),
};

const pageHeader: { title: string; breadcrumb: any[] } = {
  title: "text-teams",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "text-teams",
    },
  ],
};

type Params = Promise<{ lang: string }>;

export default async function ClubPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { lang } = await params;

  const search = searchTeamParamsSchema.parse(await searchParams);
  const tablePromise = getTeams({ ...search });

  return (
    <TableLayout
      title={pageHeader.title}
      breadcrumb={pageHeader.breadcrumb}
      data={[]}
      fileName="referrals_data"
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
        <TeamsTable tablePromise={tablePromise} lang={lang} />
      </Suspense>
    </TableLayout>
  );
}
