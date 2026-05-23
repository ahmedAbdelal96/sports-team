import { getSports } from "@/actions/sport/get-sports";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { SportsTable } from "@/modules/sport/list/sport-table";
import { SearchParams } from "@/types";
import { searchUserParamsSchema } from "@/utils/table-validators/users-validator";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Sports"),
};

const pageHeader: { title: string; breadcrumb: any[] } = {
  title: "text-sports",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "text-sports",
    },
  ],
};

type Params = Promise<{ lang: string }>;

export default async function SportPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { lang } = await params;

  const search = searchUserParamsSchema.parse(await searchParams);
  const tablePromise = getSports({ ...search });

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
        <SportsTable tablePromise={tablePromise} lang={lang} />
      </Suspense>
    </TableLayout>
  );
}
