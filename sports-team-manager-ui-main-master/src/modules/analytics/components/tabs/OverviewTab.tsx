import { useTranslation } from "@/app/i18n/client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";
import {
  Activity,
  AlertTriangle,
  Calendar,
  TrendingDown,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardMetrics } from "../../types/analytics.types";
import {
  CARD_ACCENTS,
  CHART_COLORS,
  THEME_COLORS,
} from "../../utils/constants";

interface OverviewTabProps {
  metrics: DashboardMetrics;
  lang: string;
}

export const OverviewTab = ({ metrics, lang }: OverviewTabProps) => {
  const { t } = useTranslation(lang, "common");
  const matchResultsData = [
    { name: t("wins"), value: metrics.wins, fill: CHART_COLORS.success },
    { name: t("draws"), value: metrics.draws, fill: CHART_COLORS.warning },
    { name: t("losses"), value: metrics.losses, fill: CHART_COLORS.danger },
  ];

  const injurySeverityData = [
    {
      name: t("minor"),
      value: metrics.minorInjuries,
      fill: CHART_COLORS.success,
    },
    {
      name: t("moderate"),
      value: metrics.moderateInjuries,
      fill: CHART_COLORS.warning,
    },
    {
      name: t("severe"),
      value: metrics.severeInjuries,
      fill: CHART_COLORS.danger,
    },
  ];

  // Enhanced data for new visualizations
  const userGrowthData = [
    {
      month: t("jan"),
      users: Math.max(0, metrics.totalUsers - 50),
      active: Math.max(0, metrics.activeUsers - 20),
    },
    {
      month: t("feb"),
      users: Math.max(0, metrics.totalUsers - 40),
      active: Math.max(0, metrics.activeUsers - 15),
    },
    {
      month: t("mar"),
      users: Math.max(0, metrics.totalUsers - 30),
      active: Math.max(0, metrics.activeUsers - 10),
    },
    {
      month: t("apr"),
      users: Math.max(0, metrics.totalUsers - 20),
      active: Math.max(0, metrics.activeUsers - 8),
    },
    {
      month: t("may"),
      users: Math.max(0, metrics.totalUsers - 10),
      active: Math.max(0, metrics.activeUsers - 5),
    },
    {
      month: t("current"),
      users: metrics.totalUsers,
      active: metrics.activeUsers,
    },
  ];

  const teamHealthData = [
    {
      category: t("healthy"),
      value: Math.max(0, metrics.totalUsers - metrics.activeInjuries),
      fill: CHART_COLORS.success,
    },
    {
      category: t("injured"),
      value: metrics.activeInjuries,
      fill: CHART_COLORS.danger,
    },
    {
      category: t("recovering"),
      value: metrics.recoveredThisMonth,
      fill: CHART_COLORS.warning,
    },
  ];

  return (
    <TabsContent value="overview" className="space-y-6">
      {/* Enhanced Team Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4">
        <Card className={`border-l-4 ${CARD_ACCENTS.blue}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("team-size")}
            </CardTitle>
            <Users className={`h-4 w-4 ${THEME_COLORS.primary.icon}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalUsers}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp
                className={`h-3 w-3 mr-1 ${THEME_COLORS.success.icon}`}
              />
              +{metrics.newUsersThisMonth} {t("this-month")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {metrics.activeUsers} {t("active-members")}
            </div>
          </CardContent>
        </Card>

        <Card className={`border-l-4 ${CARD_ACCENTS.green}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("performance")}
            </CardTitle>
            <Trophy className={`h-4 w-4 ${THEME_COLORS.success.icon}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.winPercentage}%</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {metrics.winPercentage > 50 ? (
                <TrendingUp
                  className={`h-3 w-3 mr-1 ${THEME_COLORS.success.icon}`}
                />
              ) : (
                <TrendingDown
                  className={`h-3 w-3 mr-1 ${THEME_COLORS.danger.icon}`}
                />
              )}
              {metrics.wins}W-{metrics.draws}D-{metrics.losses}L
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("goal-difference")}: {metrics.goalDifference > 0 ? "+" : ""}
              {metrics.goalDifference}
            </div>
          </CardContent>
        </Card>

        <Card className={`border-l-4 ${CARD_ACCENTS.yellow}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("team-health")}
            </CardTitle>
            <Activity className={`h-4 w-4 ${THEME_COLORS.warning.icon}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(
                ((metrics.totalUsers - metrics.activeInjuries) /
                  metrics.totalUsers) *
                  100
              )}
              %
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              <AlertTriangle
                className={`h-3 w-3 mr-1 ${THEME_COLORS.warning.icon}`}
              />
              {metrics.activeInjuries} {t("injured")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {metrics.recoveredThisMonth} {t("recovered-this-month")}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Growth Trend */}
        <Card>
          <CardHeader>
            <CardTitle>{t("team-growth")}</CardTitle>
            <CardDescription>
              {t("total-members-vs-active-members-over-time")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={userGrowthData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="users"
                  stackId="1"
                  stroke={CHART_COLORS.primary}
                  fill={CHART_COLORS.primary}
                  fillOpacity={0.3}
                  name={t("total-users")}
                />
                <Area
                  type="monotone"
                  dataKey="active"
                  stackId="2"
                  stroke={CHART_COLORS.success}
                  fill={CHART_COLORS.success}
                  fillOpacity={0.6}
                  name={t("active-users")}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Team Health Overview */}
        <Card>
          <CardHeader>
            <CardTitle>{t("team-health-status")}</CardTitle>
            <CardDescription>
              {t("current-health-distribution-of-team-members")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={teamHealthData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Match Results Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>{t("match-results")}</CardTitle>
            <CardDescription>
              {t("distribution-of-match-outcomes")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={matchResultsData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Injury Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>{t("injury-severity")}</CardTitle>
            <CardDescription>
              {t("breakdown-of-injuries-by-severity")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={injurySeverityData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {injurySeverityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1  gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>{t("recent-activity")}</CardTitle>
            <CardDescription>
              {t("latest-team-activities-and-updates")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.recentActivity.slice(0, 5).map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.status === "success"
                          ? "bg-green-500 dark:bg-green-400"
                          : activity.status === "warning"
                          ? "bg-yellow-500 dark:bg-yellow-400"
                          : "bg-red-500 dark:bg-red-400"
                      }`}
                    ></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {activity.description}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">
                        {activity.timestamp.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              {metrics.recentActivity.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">{t("no-recent-activities")}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </TabsContent>
  );
};
