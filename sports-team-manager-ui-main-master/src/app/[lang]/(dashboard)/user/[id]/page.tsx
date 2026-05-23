import { getCertificates } from "@/actions/certificates/get-certificates";
import { getContracts } from "@/actions/contracts/get-contracts";
import { getUser } from "@/actions/user/get-one";
import UserProfileDashboard from "@/modules/user/user-profile/details/user-profile-dashboard";

type Props = {
  params: { id: string; lang?: string };
};

type Params = Promise<{ lang: string; id: string }>;

export default async function ProfilePage({ params }: { params: Params }) {
  const { lang, id } = await params;
  const res = await getUser(id);
  const certificatesRes = await getCertificates({ userId: id });
  const contractsRes = await getContracts({ userId: id });
  return (
    <UserProfileDashboard
      userData={res.data}
      certificates={certificatesRes.data?.data}
      contracts={contractsRes.data?.data}
      lang={lang}
    />
  );
}
