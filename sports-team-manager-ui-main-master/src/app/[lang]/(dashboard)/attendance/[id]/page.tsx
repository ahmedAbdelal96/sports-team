import { getOneAttendance } from "@/actions/attendance/get-one";
import ErrorAlert from "@/components/shared/error-alert";
import { AttendanceDetails } from "@/modules/attendance/details/attendance-details";

type Params = Promise<{ lang: string; id: string }>;

export default async function AttendanceDetailsPage({
  params,
}: {
  params: Params;
}) {
  const { lang, id } = await params;
  const result = await getOneAttendance(id);

  if (!result.status || !result.data) {
    return (
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold">Attendance Details</h1>
          <p className="text-muted-foreground">
            View detailed attendance information and member status.
          </p>
        </div>
        <ErrorAlert lang={lang} message={result.message} />
      </div>
    );
  }

  return <AttendanceDetails attendance={result.data} lang={lang} />;
}
