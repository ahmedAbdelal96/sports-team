import { getUsers } from "@/actions/user/get_users";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { UsersTable } from "@/modules/user/list/users-table";
import { SearchParams } from "@/types";
import { searchUserParamsSchema } from "@/utils/table-validators/users-validator";
import { cookies } from "next/headers";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Users"),
};

const pageHeader: { title: string; breadcrumb: any[] } = {
  title: "text-users",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "text-users",
    },
  ],
};

type Params = Promise<{ lang: string }>;

export default async function UserPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { lang } = await params;

  const search = searchUserParamsSchema.parse(await searchParams);
  const cookieStore = await cookies();
  const selectedTeamId = cookieStore.get("selectedTeamId")?.value;
  const tablePromise = getUsers({ ...search, team: selectedTeamId });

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
        <UsersTable tablePromise={tablePromise} lang={lang} />
      </Suspense>
    </TableLayout>
  );
}
