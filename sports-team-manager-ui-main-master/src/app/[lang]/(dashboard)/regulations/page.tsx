import { getRegulations } from "@/actions/regulations/get-regulations";
import { getSeasons } from "@/actions/season/get-seasons";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { RegulationsTable } from "@/modules/regulations-laws/list/regulations-table";
import { SearchParams } from "@/types";
import { searchRegulationsParamsSchema } from "@/utils/table-validators/regulations.validator";
import { cookies } from "next/headers";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Regulations & Laws"),
};

const pageHeader = {
  title: "Regulations & Laws",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "Regulations & Laws",
    },
  ],
};

type Params = Promise<{ lang: string }>;

interface RegulationsPageProps {
  params: Params;
  searchParams: SearchParams;
}

export default async function RegulationsPage({
  params,
  searchParams,
}: RegulationsPageProps) {
  const { lang } = await params;
  const search = searchRegulationsParamsSchema.parse(await searchParams);

  const cookieStore = await cookies();
  const selectedTeamId = cookieStore.get("selectedTeamId")?.value;
  const tablePromise = getRegulations({
    ...search,
    team: selectedTeamId,
  });
  const seasons = await getSeasons();

  return (
    <TableLayout
      header="Regulations & Laws"
      data={[]}
      fileName="regulations-laws"
      lang={lang}
      {...pageHeader}
    >
      <Suspense fallback={<DataTableSkeleton columnCount={5} />}>
        <RegulationsTable
          tablePromise={tablePromise}
          lang={lang}
          seasons={seasons.data.data}
        />
      </Suspense>
    </TableLayout>
  );
}
