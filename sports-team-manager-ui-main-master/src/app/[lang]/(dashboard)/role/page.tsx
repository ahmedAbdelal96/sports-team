import { getRoles } from "@/actions/roles/get-roles";
import PageHeader from "@/components/shared/page-header";
import { routes } from "@/config/routes";
import RoleManagement from "@/modules/roles/role-management";

const pageHeader: { title: string; breadcrumb: any[] } = {
  title: "text-role-management-permissions",
  breadcrumb: [
    {
      href: routes.analytics.home,
      name: "text-dashboard",
    },
    {
      name: "text-role-management-permissions",
    },
  ],
};

type Params = Promise<{ lang: string }>;

export default async function RolesPermissions({ params }: { params: Params }) {
  const { lang } = await params;

  const rolesRes = await getRoles();

  return (
    <>
      <PageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
        lang={lang}
      ></PageHeader>
      <RoleManagement roles={rolesRes.data} lang={lang} />
    </>
  );
}
