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
  AlertCircle,
  AlertTriangle,
  Clock,
  Heart,
  Shield,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardMetrics } from "../../types/analytics.types";
import { CHART_COLORS } from "../../utils/constants";

interface InjuriesTabProps {
  metrics: DashboardMetrics;
  lang: string;
}

export const InjuriesTab = ({ metrics, lang }: InjuriesTabProps) => {
  const { t } = useTranslation(lang, "common");
  // Enhanced injury data
  const injurySeverityData = [
    {
      name: t("minor"),
      value: metrics.minorInjuries,
      fill: CHART_COLORS.success,
      percentage: Math.round(
        (metrics.minorInjuries /
          (metrics.minorInjuries +
            metrics.moderateInjuries +
            metrics.severeInjuries || 1)) *
          100
      ),
    },
    {
      name: t("moderate"),
      value: metrics.moderateInjuries,
      fill: CHART_COLORS.warning,
      percentage: Math.round(
        (metrics.moderateInjuries /
          (metrics.minorInjuries +
            metrics.moderateInjuries +
            metrics.severeInjuries || 1)) *
          100
      ),
    },
    {
      name: t("severe"),
      value: metrics.severeInjuries,
      fill: CHART_COLORS.danger,
      percentage: Math.round(
        (metrics.severeInjuries /
          (metrics.minorInjuries +
            metrics.moderateInjuries +
            metrics.severeInjuries || 1)) *
          100
      ),
    },
  ];

  const recoveryTrendData = metrics.injuryTrends.map((trend, index) => ({
    ...trend,
    recoveryRate:
      trend.injuries > 0
        ? Math.round((trend.recovered / trend.injuries) * 100)
        : 0,
    activeInjuries: Math.max(0, trend.injuries - trend.recovered),
  }));

  const injuryPreventionData = [
    {
      category: t("training-related"),
      value: Math.round(
        (metrics.minorInjuries + metrics.moderateInjuries) * 0.4
      ),
      fill: CHART_COLORS.primary,
    },
    {
      category: t("match-related"),
      value: Math.round(
        (metrics.moderateInjuries + metrics.severeInjuries) * 0.6
      ),
      fill: CHART_COLORS.warning,
    },
    {
      category: t("overuse"),
      value: Math.round(metrics.minorInjuries * 0.3),
      fill: CHART_COLORS.purple,
    },
    {
      category: t("contact"),
      value: Math.round(metrics.severeInjuries * 0.8),
      fill: CHART_COLORS.danger,
    },
  ];

  const teamHealthMetrics = [
    {
      metric: t("injury-rate"),
      value: Math.round(
        ((metrics.minorInjuries +
          metrics.moderateInjuries +
          metrics.severeInjuries) /
          metrics.totalUsers) *
          100
      ),
      target: 15,
      unit: "%",
      trend: metrics.activeInjuries < 3 ? "down" : "up",
      description: t("lower-is-better"),
    },
    {
      metric: t("recovery-rate"),
      value: Math.round(
        (metrics.recoveredThisMonth /
          (metrics.activeInjuries + metrics.recoveredThisMonth || 1)) *
          100
      ),
      target: 80,
      unit: "%",
      trend: metrics.recoveredThisMonth > 2 ? "up" : "down",
      description: t("higher-is-better"),
    },
    {
      metric: t("avg-recovery-time"),
      value: metrics.averageRecoveryDays,
      target: 14,
      unit: ` ${t("days")}`,
      trend: metrics.averageRecoveryDays < 20 ? "down" : "up",
      description: t("lower-is-better"),
    },
  ];

  const totalInjuries =
    metrics.minorInjuries + metrics.moderateInjuries + metrics.severeInjuries;

  return (
    <TabsContent value="injuries" className="space-y-6">
      {/* Enhanced Injury Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("active-injuries")}
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.activeInjuries}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {metrics.activeInjuries > 5 ? (
                <TrendingUp className="h-3 w-3 mr-1 text-red-500" />
              ) : (
                <TrendingDown className="h-3 w-3 mr-1 text-green-500" />
              )}
              {Math.round((metrics.activeInjuries / metrics.totalUsers) * 100)}%
              {t("of-team")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {totalInjuries} {t("total-this-season")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("recovered")}
            </CardTitle>
            <Heart className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.recoveredThisMonth}
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              {t("this-month")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {Math.round(
                (metrics.recoveredThisMonth /
                  (metrics.activeInjuries + metrics.recoveredThisMonth || 1)) *
                  100
              )}
              % {t("recovery-rate")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("avg-recovery")}
            </CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.averageRecoveryDays}
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              {metrics.averageRecoveryDays < 20 ? (
                <TrendingDown className="h-3 w-3 mr-1 text-green-500" />
              ) : (
                <TrendingUp className="h-3 w-3 mr-1 text-red-500" />
              )}
              {t("days-average")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("target")}: 14 {t("days")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("severe-cases")}
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.severeInjuries}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <AlertTriangle className="h-3 w-3 mr-1 text-yellow-500" />
              {t("requires-attention")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {totalInjuries > 0
                ? Math.round((metrics.severeInjuries / totalInjuries) * 100)
                : 0}
              % {t("of-all-injuries")}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Injury Severity Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>{t("injury-severity-breakdown")}</CardTitle>
            <CardDescription>
              {t("distribution-of-injuries-by-severity-level")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={injurySeverityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => [
                    `${value} ${t("injuries")} (${
                      injurySeverityData.find((d) => d.name === name)
                        ?.percentage
                    }%)`,
                    name,
                  ]}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {injurySeverityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recovery Trends */}
        <Card>
          <CardHeader>
            <CardTitle>{t("recovery-trends")}</CardTitle>
            <CardDescription>
              {t("monthly-injury-vs-recovery-patterns")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={recoveryTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="injuries"
                  fill={CHART_COLORS.danger}
                  name={t("new-injuries")}
                />
                <Bar
                  dataKey="recovered"
                  fill={CHART_COLORS.success}
                  name={t("recovered")}
                />
                <Line
                  type="monotone"
                  dataKey="recoveryRate"
                  stroke={CHART_COLORS.primary}
                  strokeWidth={2}
                  name={t("recovery-rate-percentage")}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Team Health Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>{t("health-performance-indicators")}</CardTitle>
            <CardDescription>
              {t("key-health-metrics-vs-targets")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamHealthMetrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{metric.metric}</span>
                    <div className="flex items-center space-x-2">
                      {metric.trend === "up" ? (
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-500" />
                      )}
                      <span className="text-sm font-bold">
                        {metric.value}
                        {metric.unit}
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        metric.description === "Lower is better"
                          ? metric.value <= metric.target
                            ? "bg-green-500"
                            : metric.value <= metric.target * 1.5
                            ? "bg-yellow-500"
                            : "bg-red-500"
                          : metric.value >= metric.target
                          ? "bg-green-500"
                          : metric.value >= metric.target * 0.7
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          metric.description === "Lower is better"
                            ? Math.max(
                                0,
                                100 -
                                  ((metric.value - metric.target) /
                                    metric.target) *
                                    100
                              )
                            : (metric.value / metric.target) * 100
                        )}%`,
                      }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{metric.description}</span>
                    <span>
                      {t("target")}: {metric.target}
                      {metric.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Injury Timeline and Prevention Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Injury Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>{t("recovery-timeline")}</CardTitle>
            <CardDescription>
              {t("expected-recovery-progression-by-severity")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 rounded-lg bg-green-50 border border-green-200">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {t("minor-injuries")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("expected-recovery")}: {t("3-7-days")} • {t("current")}:{" "}
                    {metrics.minorInjuries} {t("cases")}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {t("moderate-injuries")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("expected-recovery")}: {t("1-3-weeks")} • {t("current")}:{" "}
                    {metrics.moderateInjuries} {t("cases")}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-3 rounded-lg bg-red-50 border border-red-200">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {t("severe-injuries")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("expected-recovery")}: {t("1-3-months")} • {t("current")}
                    : {metrics.severeInjuries} {t("cases")}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prevention Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>{t("prevention-recommendations")}</CardTitle>
            <CardDescription>
              {t("based-on-current-injury-patterns")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {metrics.severeInjuries > 2 && (
                <div className="flex items-start space-x-3 p-3 rounded-lg bg-red-50 border border-red-200">
                  <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm text-red-700">
                      {t("high-severe-injury-rate")}
                    </div>
                    <div className="text-xs text-red-600">
                      {t(
                        "review-contact-training-protocols-and-safety-equipment"
                      )}
                    </div>
                  </div>
                </div>
              )}

              {metrics.averageRecoveryDays > 20 && (
                <div className="flex items-start space-x-3 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                  <Clock className="h-4 w-4 text-yellow-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm text-yellow-700">
                      {t("slow-recovery-times")}
                    </div>
                    <div className="text-xs text-yellow-600">
                      {t(
                        "consider-enhanced-rehabilitation-programs-and-nutrition-support"
                      )}
                    </div>
                  </div>
                </div>
              )}

              {metrics.activeInjuries < 3 && (
                <div className="flex items-start space-x-3 p-3 rounded-lg bg-green-50 border border-green-200">
                  <Shield className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm text-green-700">
                      {t("good-health-status")}
                    </div>
                    <div className="text-xs text-green-600">
                      {t(
                        "maintain-current-prevention-protocols-and-fitness-programs"
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-start space-x-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                <Activity className="h-4 w-4 text-blue-500 mt-0.5" />
                <div>
                  <div className="font-medium text-sm text-blue-700">
                    {t("regular-monitoring")}
                  </div>
                  <div className="text-xs text-blue-600">
                    {t(
                      "schedule-weekly-injury-assessments-and-player-wellness-checks"
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </TabsContent>
  );
};
