import { getSeasons } from "@/actions/season/get-seasons";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { SeasonsTable } from "@/modules/season/list/season-table";
import { SearchParams } from "@/types";
import { searchSeasonParamsSchema } from "@/utils/table-validators/season.validator";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Seasons"),
};

const pageHeader: { title: string; breadcrumb: any[] } = {
  title: "text-seasons",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "text-seasons",
    },
  ],
};

type Params = Promise<{ lang: string }>;

export default async function SeasonPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { lang } = await params;

  const search = searchSeasonParamsSchema.parse(await searchParams);
  const tablePromise = getSeasons(search);

  return (
    <TableLayout
      title={pageHeader.title}
      breadcrumb={pageHeader.breadcrumb}
      data={[]}
      fileName="seasons_data"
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
        <SeasonsTable tablePromise={tablePromise} lang={lang} />
      </Suspense>
    </TableLayout>
  );
}
