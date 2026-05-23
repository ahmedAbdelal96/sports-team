import { getInjuries } from "@/actions/injury/get-injuries";
import { getSeasons } from "@/actions/season/get-seasons";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { InjuriesTable } from "@/modules/injury/list/injury-table";
import { SearchParams } from "@/types";
import { searchInjuryParamsSchema } from "@/utils/table-validators/injury.validator";
import { cookies } from "next/headers";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Injuries"),
};

const pageHeader = {
  title: "Injuries",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "Injuries",
    },
  ],
};

type Params = Promise<{ lang: string }>;

interface InjuriesPageProps {
  params: Params;
  searchParams: SearchParams;
}

export default async function InjuriesPage({
  params,
  searchParams,
}: InjuriesPageProps) {
  const { lang } = await params;
  const search = searchInjuryParamsSchema.parse(await searchParams);
  const cookieStore = await cookies();
  const selectedTeamId = cookieStore.get("selectedTeamId")?.value;
  const tablePromise = getInjuries({
    ...search,
    team: selectedTeamId,
    severity: search.dates,
    name: search.reason,
  });
  const seasons = await getSeasons();
  return (
    <TableLayout
      header="Injuries"
      data={[]}
      fileName="injuries"
      lang={lang}
      {...pageHeader}
    >
      <Suspense fallback={<DataTableSkeleton columnCount={7} />}>
        <InjuriesTable
          tablePromise={tablePromise}
          lang={lang}
          seasons={seasons.data.data}
        />
      </Suspense>
    </TableLayout>
  );
}
