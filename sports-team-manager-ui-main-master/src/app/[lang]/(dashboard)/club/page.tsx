import { getClubs } from "@/actions/club/get-clubs";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { ClubsTable } from "@/modules/club/list/club-table";
import { SearchParams } from "@/types";
import { searchClubParamsSchema } from "@/utils/table-validators/club.validator";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Clubs"),
};

const pageHeader: { title: string; breadcrumb: any[] } = {
  title: "text-clubs",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "text-clubs",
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

  const search = searchClubParamsSchema.parse(await searchParams);
  const tablePromise = getClubs({ ...search });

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
        <ClubsTable tablePromise={tablePromise} lang={lang} />
      </Suspense>
    </TableLayout>
  );
}
