import { getTeam } from "@/actions/team/get-one";
import PageHeader from "@/components/shared/page-header";
import { routes } from "@/config/routes";
import { metaObject } from "@/config/site.config";
import { TeamProfile } from "@/modules/team/profile/team-profile";

export const metadata = {
  ...metaObject("Team Profile"),
};

const pageHeader = {
  title: "text-team-profile",
  breadcrumb: [
    {
      href: routes.analytics.home,
      name: "text-dashboard",
    },
    {
      href: routes.team.home,
      name: "text-teams",
    },
    {
      name: "text-team-profile",
    },
  ],
};

type Params = Promise<{ lang: string; id: string }>;

export default async function TeamProfilePage({ params }: { params: Params }) {
  const { lang, id } = await params;
  const teamRes = await getTeam(id);

  if (!teamRes.status || !teamRes.data) {
    // Handle error case
    throw new Error("Failed to fetch team data");
  }

  return (
    <>
      <PageHeader
        title={teamRes.data.name || pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
        lang={lang}
      />
      <TeamProfile team={teamRes.data} lang={lang} />
    </>
  );
}
