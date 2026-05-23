"use client";

import { useTranslation } from "@/app/i18n/client";
import { TabsContent } from "@/components/ui/tabs";
import { NotificationForm } from "@/modules/notifications/notification-form";
import { usersPermissions } from "@/store/permissions-atom";
import { useAtom } from "jotai";

interface NotificationsTabProps {
  lang: string;
}

export function NotificationsTab({ lang }: NotificationsTabProps) {
  const [permissions] = useAtom(usersPermissions);
  const { t } = useTranslation(lang, "common");
  return (
    <TabsContent value="notifications" className="space-y-6">
      <div className="grid gap-6">
        {/* Send Notifications Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {t("Send Notifications")}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("Send notifications to users")}
              </p>
            </div>
            <NotificationForm lang={lang} />
          </div>
        </div>
      </div>
    </TabsContent>
  );
}
