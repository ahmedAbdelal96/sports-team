"use client";
import { useTranslation } from "@/app/i18n/client";
import { Certificate } from "@/types/certificate";
import { Contract } from "@/types/contract";
import type { User } from "@/types/user";
import { UserProfileHeader } from "./user-profile-header";
import { UserProfileTabs } from "./user-profile-tabs";
interface UserProfileDashboardProps {
  userData: User;
  certificates: Certificate[];
  contracts: Contract[];
  lang?: string;
}

export default function UserProfileDashboard({
  userData,
  certificates,
  contracts,
  lang = "en",
}: UserProfileDashboardProps) {
  const { t } = useTranslation(lang, "common");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {t("text-team-members")} {t("text-dashboard")}
          </h1>
        </div>

        <UserProfileHeader user={userData} lang={lang} />

        <div className="mt-8">
          <UserProfileTabs
            user={userData}
            certificates={certificates}
            contracts={contracts}
            lang={lang}
          />
        </div>
      </div>
    </div>
  );
}
