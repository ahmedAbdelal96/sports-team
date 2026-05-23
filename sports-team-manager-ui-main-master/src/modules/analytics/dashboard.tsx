"use client";

import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PermissionsEnum } from "@/data/permissions.enum";
import {
  CampsTab,
  InjuriesTab,
  NotificationsTab,
  OverviewTab,
  PenaltiesTab,
  TrainingTab,
} from "@/modules/analytics/components";
import { useAnalyticsData } from "@/modules/analytics/hooks/useAnalyticsData";
import { AnalyticsPageProps } from "@/modules/analytics/types/analytics.types";
import { usersPermissions } from "@/store/permissions-atom";
import { cn } from "@/utils/class-names";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { useAtom } from "jotai";
import { Calendar, RefreshCw } from "lucide-react";

export default function AnalyticsDashboard({
  teamId,
  lang,
}: AnalyticsPageProps) {
  const { t } = useTranslation(lang, "common");
  const [currentPermissions] = useAtom(usersPermissions);
  const {
    seasons,
    selectedSeason,
    setSelectedSeason,
    loading,
    refreshing,
    metrics,
    handleRefresh,
  } = useAnalyticsData(teamId, lang);

  const canSendNotifications = hasRequiredPermissions(currentPermissions, [
    PermissionsEnum.send_notifications,
  ]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-slate-600">{t("loading")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              {t("analytics-dashboard-title")}
            </h1>
            <p className="text-slate-600 dark:text-white mt-1">
              {t("analytics-dashboard-description")}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <Select value={selectedSeason} onValueChange={setSelectedSeason}>
              <SelectTrigger className="w-[200px]">
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue placeholder={t("select-season")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("all-seasons")}</SelectItem>
                {(seasons || []).map((season) => (
                  <SelectItem key={season.id} value={season.id}>
                    {season.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={refreshing}
            >
              <RefreshCw
                className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
              />
              {t("refresh")}
            </Button>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs
          defaultValue="overview"
          className="space-y-6"
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          <TabsList
            className={cn(
              "grid w-full",
              canSendNotifications ? "grid-cols-6" : "grid-cols-5",
            )}
          >
            <TabsTrigger value="overview">{t("overview")}</TabsTrigger>
            <TabsTrigger value="injuries">{t("injuries")}</TabsTrigger>
            <TabsTrigger value="penalties">{t("penalties")}</TabsTrigger>
            <TabsTrigger value="training">{t("training")}</TabsTrigger>
            <TabsTrigger value="camps">{t("camps")}</TabsTrigger>
            {canSendNotifications && (
              <TabsTrigger value="notifications">
                {t("notifications")}
              </TabsTrigger>
            )}
          </TabsList>

          <OverviewTab metrics={metrics} lang={lang} />
          <InjuriesTab metrics={metrics} lang={lang} />
          <PenaltiesTab metrics={metrics} lang={lang} />
          <TrainingTab metrics={metrics} lang={lang} />
          <CampsTab metrics={metrics} lang={lang} />
          {canSendNotifications && <NotificationsTab lang={lang} />}
        </Tabs>
      </div>
    </div>
  );
}
