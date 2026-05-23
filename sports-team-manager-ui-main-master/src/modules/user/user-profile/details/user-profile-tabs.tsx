"use client";

import { useTranslation } from "@/app/i18n/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { Certificate } from "@/types/certificate";
import { Contract } from "@/types/contract";
import type { User } from "@/types/user";
import { checkPermission } from "@/utils/check-permission";
import { useAtom } from "jotai";
import { FileText, KeyIcon, UserIcon } from "lucide-react";
import { useState } from "react";
import { CertificatesTab } from "../../certificates/certificates-tab";
import { ContractsTab } from "../../contracts/contracts-tab";
import { PasswordChangeTab } from "./password-change-tab";
import { UserDetails } from "./user-details";

interface UserProfileTabsProps {
  user: User;
  certificates: Certificate[];
  contracts: Contract[];
  lang?: string;
}

export function UserProfileTabs({
  user,
  certificates,
  contracts,
  lang = "en",
}: UserProfileTabsProps) {
  const { t } = useTranslation(lang, "common");
  const [activeTab, setActiveTab] = useState("fitness");
  const [userPermissions] = useAtom(usersPermissions);

  // Check if user has permission to change passwords
  const canChangePassword =
    checkPermission(userPermissions, PermissionsEnum.create_users) ||
    checkPermission(userPermissions, PermissionsEnum.edit_users);

  // Calculate grid columns based on available tabs
  const tabCount = 3 + (canChangePassword ? 1 : 0);
  const gridCols = tabCount === 4 ? "grid-cols-4" : "grid-cols-3";

  return (
    <Tabs
      defaultValue="fitness"
      value={activeTab}
      onValueChange={setActiveTab}
      className="w-full"
    >
      <TabsList className={`grid ${gridCols} mb-8`}>
        <TabsTrigger value="contracts" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          <span className="hidden sm:inline">{t("Contracts")}</span>
        </TabsTrigger>
        <TabsTrigger value="certificates" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          <span className="hidden sm:inline">{t("Certificates")}</span>
        </TabsTrigger>
        <TabsTrigger value="details" className="flex items-center gap-2">
          <UserIcon className="h-4 w-4" />
          <span className="hidden sm:inline">{t("Details")}</span>
        </TabsTrigger>
        {canChangePassword && (
          <TabsTrigger value="password" className="flex items-center gap-2">
            <KeyIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{t("Password")}</span>
          </TabsTrigger>
        )}
      </TabsList>

      <TabsContent value="details">
        <UserDetails user={user} lang={lang} />
      </TabsContent>
      <TabsContent value="certificates">
        <CertificatesTab
          userId={user.id}
          certificates={certificates}
          lang={lang}
        />
      </TabsContent>
      <TabsContent value="contracts">
        <ContractsTab userId={user.id} contracts={contracts} lang={lang} />
      </TabsContent>
      {canChangePassword && (
        <TabsContent value="password">
          <PasswordChangeTab user={user} lang={lang} />
        </TabsContent>
      )}
    </Tabs>
  );
}
