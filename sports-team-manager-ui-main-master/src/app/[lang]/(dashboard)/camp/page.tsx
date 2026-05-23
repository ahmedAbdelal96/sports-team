import { getCamps } from "@/actions/camp/get-camps";
import { getSeasons } from "@/actions/season/get-seasons";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { CampsTable } from "@/modules/camp/list/camp-table";
import { SearchParams } from "@/types";
import { searchCampParamsSchema } from "@/utils/table-validators/camp.validator";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Camps"),
};

const pageHeader: { title: string; breadcrumb: any[] } = {
  title: "text-camps",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "text-camps",
    },
  ],
};

type Params = Promise<{ lang: string }>;

export default async function CampPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { lang } = await params;

  const search = searchCampParamsSchema.parse(await searchParams);
  const tablePromise = getCamps({ ...search });
  const seasons = await getSeasons();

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
        <CampsTable
          tablePromise={tablePromise}
          lang={lang}
          seasons={seasons.data.data}
        />
      </Suspense>
    </TableLayout>
  );
}
