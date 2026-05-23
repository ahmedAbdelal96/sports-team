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
  BarChart3,
  Calendar,
  CheckCircle,
  Clock,
  Timer,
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
import {
  CARD_ACCENTS,
  CHART_COLORS,
  THEME_COLORS,
} from "../../utils/constants";

interface TrainingTabProps {
  metrics: DashboardMetrics;
  lang: string;
}

export const TrainingTab = ({ metrics, lang }: TrainingTabProps) => {
  const { t } = useTranslation(lang, "common");
  // Enhanced training data calculations
  const avgSessionDuration =
    metrics.trainingData.length > 0
      ? Math.round(
          metrics.trainingData.reduce(
            (sum, session) => sum + session.duration,
            0
          ) / metrics.trainingData.length
        )
      : 90;

  const totalSessions = metrics.totalTrainingSessions;
  const monthlyAvgSessions =
    metrics.trainingData.length > 0
      ? Math.round(
          metrics.trainingData.reduce(
            (sum, session) => sum + session.sessions,
            0
          ) / metrics.trainingData.length
        )
      : Math.round(totalSessions / 6);

  // Training intensity analysis
  const trainingIntensityData = [
    {
      intensity: t("high-intensity"),
      sessions: Math.round(totalSessions * 0.3),
      fill: CHART_COLORS.danger,
      duration: avgSessionDuration + 20,
    },
    {
      intensity: t("medium-intensity"),
      sessions: Math.round(totalSessions * 0.5),
      fill: CHART_COLORS.warning,
      duration: avgSessionDuration,
    },
    {
      intensity: t("low-intensity"),
      sessions: Math.round(totalSessions * 0.2),
      fill: CHART_COLORS.success,
      duration: avgSessionDuration - 20,
    },
  ];

  // Session type distribution
  const sessionTypeData = [
    {
      type: t("tactical-training"),
      sessions: Math.round(totalSessions * 0.35),
      fill: CHART_COLORS.primary,
    },
    {
      type: t("physical-training"),
      sessions: Math.round(totalSessions * 0.25),
      fill: CHART_COLORS.success,
    },
    {
      type: t("technical-training"),
      sessions: Math.round(totalSessions * 0.25),
      fill: CHART_COLORS.warning,
    },
    {
      type: t("recovery-training"),
      sessions: Math.round(totalSessions * 0.15),
      fill: CHART_COLORS.purple,
    },
  ];

  // Performance metrics (without attendance)
  const trainingPerformanceMetrics = [
    {
      metric: t("session-frequency"),
      value: Math.round((totalSessions / 24) * 4), // Weekly average
      target: 4,
      unit: t("per-week"),
      trend: (totalSessions / 24) * 4 >= 4 ? "up" : "down",
      description: t("target-frequency"),
    },
    {
      metric: t("session-duration"),
      value: avgSessionDuration,
      target: 90,
      unit: t("minutes"),
      trend: avgSessionDuration >= 85 ? "up" : "down",
      description: t("optimal-range"),
    },
    {
      metric: t("training-variety"),
      value: Math.round(
        (sessionTypeData.filter((s) => s.sessions > 0).length / 4) * 100
      ),
      target: 100,
      unit: "%",
      trend:
        sessionTypeData.filter((s) => s.sessions > 0).length >= 3
          ? "up"
          : "down",
      description: t("session-diversity"),
    },
  ];

  // Weekly training hours (without attendance)
  const weeklyHoursData = metrics.trainingData.map((month, index) => ({
    week: `${t("week")} ${index + 1}`,
    sessions: month.sessions,
    totalDuration: month.sessions * month.duration,
    totalHours: Math.round((month.sessions * month.duration) / 60), // Convert to hours
  }));

  return (
    <TabsContent value="training" className="space-y-6">
      {/* Enhanced Training Overview Cards (3 cards without attendance) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className={`border-l-4 ${CARD_ACCENTS.blue}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("total-sessions")}
            </CardTitle>
            <Activity className={`h-4 w-4 ${THEME_COLORS.primary.icon}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSessions}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp
                className={`h-3 w-3 mr-1 ${THEME_COLORS.success.icon}`}
              />
              {monthlyAvgSessions} {t("per-month-avg")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("this-season-total")}
            </div>
          </CardContent>
        </Card>

        <Card className={`border-l-4 ${CARD_ACCENTS.green}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("avg-duration")}
            </CardTitle>
            <Clock className={`h-4 w-4 ${THEME_COLORS.success.icon}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgSessionDuration}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {avgSessionDuration >= 85 ? (
                <TrendingUp
                  className={`h-3 w-3 mr-1 ${THEME_COLORS.success.icon}`}
                />
              ) : (
                <TrendingDown
                  className={`h-3 w-3 mr-1 ${THEME_COLORS.danger.icon}`}
                />
              )}
              {t("minutes-average")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("target-90-minutes")}
            </div>
          </CardContent>
        </Card>

        <Card className={`border-l-4 ${CARD_ACCENTS.yellow}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("training-hours")}
            </CardTitle>
            <Clock className={`h-4 w-4 ${THEME_COLORS.warning.icon}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((totalSessions * avgSessionDuration) / 60)}
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              <BarChart3
                className={`h-3 w-3 mr-1 ${THEME_COLORS.warning.icon}`}
              />
              {t("total-hours-trained")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("season-cumulative")}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Training Session Analytics (without attendance) */}
        <Card>
          <CardHeader>
            <CardTitle>{t("training-progress")}</CardTitle>
            <CardDescription>
              {t("monthly-training-sessions-and-duration-trends")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={metrics.trainingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="sessions"
                  fill={CHART_COLORS.primary}
                  name={t("sessions")}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="duration"
                  stroke={CHART_COLORS.warning}
                  strokeWidth={2}
                  name={t("avg-duration-min")}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Training Intensity Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>{t("training-intensity")}</CardTitle>
            <CardDescription>
              {t("distribution-of-sessions-by-intensity-level")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trainingIntensityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="intensity" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => [
                    name === "sessions"
                      ? `${value} ${t("sessions")}`
                      : `${value} ${t("min-avg")}`,
                    name === "sessions" ? t("sessions") : t("duration"),
                  ]}
                />
                <Bar dataKey="sessions" radius={[4, 4, 0, 0]}>
                  {trainingIntensityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Training Hours Management */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        {/* Training Schedule Optimization */}
        <Card>
          <CardHeader>
            <CardTitle>{t("schedule-optimization")}</CardTitle>
            <CardDescription>
              {t("training-frequency-and-timing-recommendations")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div
                className={`flex items-center space-x-4 p-3 rounded-lg ${THEME_COLORS.primary.bg} ${THEME_COLORS.primary.border}`}
              >
                <Calendar className={`h-4 w-4 ${THEME_COLORS.primary.icon}`} />
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {t("weekly-frequency")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("current")}: {Math.round((totalSessions / 24) * 4)}{" "}
                    {t("sessions-per-week")} • {t("recommended")}:{" "}
                    {t("4-5-sessions-per-week")}
                  </div>
                </div>
              </div>

              <div
                className={`flex items-center space-x-4 p-3 rounded-lg ${THEME_COLORS.success.bg} ${THEME_COLORS.success.border}`}
              >
                <Timer className={`h-4 w-4 ${THEME_COLORS.success.icon}`} />
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {t("session-duration")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("current")}: {avgSessionDuration} {t("min")} •{" "}
                    {t("optimal")}: {t("85-95-minutes")}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Training Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>{t("training-recommendations")}</CardTitle>
          <CardDescription>
            {t("based-on-current-performance-data")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {avgSessionDuration < 80 && (
              <div
                className={`flex items-start space-x-3 p-3 rounded-lg ${THEME_COLORS.warning.bg} ${THEME_COLORS.warning.border}`}
              >
                <Clock
                  className={`h-4 w-4 ${THEME_COLORS.warning.icon} mt-0.5`}
                />
                <div>
                  <div
                    className={`font-medium text-sm ${THEME_COLORS.warning.text}`}
                  >
                    {t("short-sessions")}
                  </div>
                  <div className={`text-xs ${THEME_COLORS.warning.text}`}>
                    {t(
                      "consider-extending-session-duration-for-better-training-effect"
                    )}
                  </div>
                </div>
              </div>
            )}

            {(totalSessions / 24) * 4 < 3 && (
              <div
                className={`flex items-start space-x-3 p-3 rounded-lg ${THEME_COLORS.danger.bg} ${THEME_COLORS.danger.border}`}
              >
                <AlertCircle
                  className={`h-4 w-4 ${THEME_COLORS.danger.icon} mt-0.5`}
                />
                <div>
                  <div
                    className={`font-medium text-sm ${THEME_COLORS.danger.text}`}
                  >
                    {t("low-training-frequency")}
                  </div>
                  <div className={`text-xs ${THEME_COLORS.danger.text}`}>
                    {t(
                      "increase-weekly-training-sessions-for-optimal-player-development"
                    )}
                  </div>
                </div>
              </div>
            )}

            {avgSessionDuration >= 85 && (totalSessions / 24) * 4 >= 4 && (
              <div
                className={`flex items-start space-x-3 p-3 rounded-lg ${THEME_COLORS.success.bg} ${THEME_COLORS.success.border}`}
              >
                <CheckCircle
                  className={`h-4 w-4 ${THEME_COLORS.success.icon} mt-0.5`}
                />
                <div>
                  <div
                    className={`font-medium text-sm ${THEME_COLORS.success.text}`}
                  >
                    {t("excellent-training-program")}
                  </div>
                  <div className={`text-xs ${THEME_COLORS.success.text}`}>
                    {t("maintain-current-training-protocols-and-consistency")}
                  </div>
                </div>
              </div>
            )}

            <div
              className={`flex items-start space-x-3 p-3 rounded-lg ${THEME_COLORS.info.bg} ${THEME_COLORS.info.border}`}
            >
              <Activity
                className={`h-4 w-4 ${THEME_COLORS.info.icon} mt-0.5`}
              />
              <div>
                <div
                  className={`font-medium text-sm ${THEME_COLORS.info.text}`}
                >
                  {t("training-monitoring")}
                </div>
                <div className={`text-xs ${THEME_COLORS.info.text}`}>
                  {t(
                    "track-player-fatigue-and-adjust-intensity-based-on-match-schedule"
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </TabsContent>
  );
};
