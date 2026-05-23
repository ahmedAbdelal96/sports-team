import { getFitnessSchedules } from "@/actions/fitness-schedule/get-fitness-schedules";
import { getSeasons } from "@/actions/season/get-seasons";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import TableLayout from "@/components/shared/table-layout";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { FitnessSchedulesTable } from "@/modules/fitness-schedules/list/fitness-schedule-table";
import { SearchParams } from "@/types";
import { FitnessScheduleParamsSchema } from "@/utils/table-validators/fitness-schedule.validator";
import { cookies } from "next/headers";
import { Suspense } from "react";

export const metadata = {
  ...metaObject("Fitness Schedules"),
};

const pageHeader = {
  title: "Fitness Schedules",
  breadcrumb: [
    {
      name: "text-home",
      href: routes.analytics.home,
    },
    {
      name: "Fitness Schedules",
    },
  ],
};

interface FitnessSchedulesPageProps {
  params: Params;
  searchParams: SearchParams;
}
type Params = Promise<{ lang: string }>;

export default async function FitnessSchedulesPage({
  params,
  searchParams,
}: FitnessSchedulesPageProps) {
  const { lang } = await params;
  const search = FitnessScheduleParamsSchema.parse(await searchParams);
  const cookieStore = await cookies();
  const selectedTeamId = cookieStore.get("selectedTeamId")?.value;
  const tablePromise = getFitnessSchedules({ ...search, team: selectedTeamId });
  const seasons = await getSeasons();
  return (
    <TableLayout
      header="Fitness Schedules"
      data={[]}
      fileName="fitness-schedules"
      lang={lang}
      {...pageHeader}
    >
      <Suspense fallback={<DataTableSkeleton columnCount={7} />}>
        <FitnessSchedulesTable
          tablePromise={tablePromise}
          lang={lang}
          seasons={seasons.data.data}
        />
      </Suspense>
    </TableLayout>
  );
}
