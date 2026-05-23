import { getSeasons } from "@/actions/season/get-seasons";
import { getTrainingSessions } from "@/actions/training-session/get-training-sessions";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { TrainingSessionsTable } from "@/modules/training-session/list/training-session-table";
import { SearchParams } from "@/types";
import { searchTrainingSessionsParamsSchema } from "@/utils/table-validators/training-session.validator";
import { cookies } from "next/headers";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Training Sessions"),
};

const pageHeader: { title: string; breadcrumb: any[] } = {
  title: "text-training-sessions",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "text-training-sessions",
    },
  ],
};

type Params = Promise<{ lang: string }>;

export default async function TrainingSessionPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { lang } = await params;

  const search = searchTrainingSessionsParamsSchema.parse(await searchParams);
  const cookieStore = await cookies();
  const selectedTeamId = cookieStore.get("selectedTeamId")?.value;
  const tablePromise = getTrainingSessions({ ...search, team: selectedTeamId });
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
        <TrainingSessionsTable
          tablePromise={tablePromise}
          lang={lang}
          seasons={seasons.data.data}
        />
      </Suspense>
    </TableLayout>
  );
}
