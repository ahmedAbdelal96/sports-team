"use client";

import { getMyPermissions } from "@/actions/user/get-my-permissions";
import { useIsMounted } from "@/hooks/use-is-mounted";
import CarbonLayout from "@/layouts/carbon/carbon-layout";
import { usersPermissions } from "@/store/permissions-atom";
import { useQuery } from "@tanstack/react-query";
import { useAtom } from "jotai";
import { use } from "react";

type Params = Promise<{ lang: string }>;

export default function DefaultLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Params;
}) {
  const isMounted = useIsMounted();
  const { lang } = use(params);
  const [permissions, setPermissions] = useAtom(usersPermissions);

  const { data, isLoading: permissionsLoading } = useQuery({
    queryKey: ["users-permissions"],
    queryFn: async () => {
      const response = await getMyPermissions();
      const safePermissions = Array.isArray(response.data) ? response.data : [];
      setPermissions(safePermissions);
      return safePermissions;
    },
    enabled: isMounted,
  });

  if (!isMounted) return null;
  if (permissionsLoading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <img src={"/logo.png"} width={300} height={300} alt="logo" />
      </div>
    );
  return <CarbonLayout lang={lang}>{children}</CarbonLayout>;
}
