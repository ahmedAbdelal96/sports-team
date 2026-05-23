import AnalyticsDashboard from "@/modules/analytics/dashboard";
import { SearchParams } from "@/types";
import { cookies } from "next/headers";

type Params = Promise<{ lang: string }>;

export default async function AnalyticsPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { lang } = await params;
  const cookieStore = await cookies();
  const teamId = cookieStore.get("selectedTeamId")?.value;
  return <AnalyticsDashboard teamId={teamId} lang={lang} />;
}
