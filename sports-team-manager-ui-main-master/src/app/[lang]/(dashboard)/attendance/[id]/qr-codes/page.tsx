import { getOneAttendance } from "@/actions/attendance/get-one";
import ErrorAlert from "@/components/shared/error-alert";
import { AttendanceQRCodes } from "@/modules/attendance/qr-codes/attendance-qr-codes";

type Params = Promise<{ lang: string; id: string }>;

export default async function AttendanceQRCodesPage({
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
          <h1 className="text-3xl font-bold">QR Codes</h1>
          <p className="text-muted-foreground">
            Download and print QR codes for attendance tracking.
          </p>
        </div>
        <ErrorAlert lang={lang} message={result.message} />
      </div>
    );
  }

  return <AttendanceQRCodes attendance={result.data} lang={lang} />;
}
