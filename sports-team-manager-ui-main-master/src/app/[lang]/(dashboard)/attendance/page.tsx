import { getAttendances } from "@/actions/attendance/get-attendances";
import { getSeasons } from "@/actions/season/get-seasons";
import { DataTableSkeleton } from "@/components/shared/data-table/data-table-skeleton";
import ErrorAlert from "@/components/shared/error-alert";
// import { searchParamsCache } from "@/hooks/use-data-table";
import { AttendanceTable } from "@/modules/attendance/list/attendance-table";
import { SearchParams } from "@/types";
import { searchAttendanceParamsSchema } from "@/utils/table-validators/attendance.validator";
import { cookies } from "next/headers";
import { Suspense } from "react";

type Params = Promise<{ lang: string }>;

interface AttendancePageProps {
  params: Params;
  searchParams: SearchParams;
}

export default async function AttendancePage({
  params,
  searchParams,
}: AttendancePageProps) {
  const { lang } = await params;
  // const searchParamsParsed = searchParamsCache.parse(searchParams);

  const search = searchAttendanceParamsSchema.parse(await searchParams);
  const cookieStore = await cookies();
  const selectedTeamId = cookieStore.get("selectedTeamId")?.value;
  const tablePromise = getAttendances({ ...search, team: selectedTeamId });
  const seasons = await getSeasons();

  const [seasonsResult] = await Promise.all([tablePromise]);

  if (!seasonsResult.status) {
    return (
      <div className="space-y-4">
        <ErrorAlert
          lang={lang}
          message={seasonsResult.message || "Failed to load data"}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Suspense
        fallback={
          <DataTableSkeleton
            columnCount={8}
            searchableColumnCount={2}
            filterableColumnCount={3}
            cellWidths={[
              "10rem",
              "15rem",
              "12rem",
              "12rem",
              "8rem",
              "8rem",
              "8rem",
              "8rem",
            ]}
            shrinkZero
          />
        }
      >
        <AttendanceTable
          tablePromise={tablePromise}
          lang={lang}
          seasons={seasons.data.data}
        />
      </Suspense>
    </div>
  );
}
