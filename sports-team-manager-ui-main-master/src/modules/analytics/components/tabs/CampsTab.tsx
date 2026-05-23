import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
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
  Calendar,
  CheckCircle,
  MapPin,
  Star,
  Timer,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardMetrics } from "../../types/analytics.types";
import { CHART_COLORS } from "../../utils/constants";

interface CampsTabProps {
  metrics: DashboardMetrics;
  lang: string;
}

export const CampsTab = ({ metrics, lang }: CampsTabProps) => {
  const { t } = useTranslation(lang, "common");
  // Enhanced camp data calculations using real Camp type properties
  const totalCamps = metrics.totalCamps;
  const totalParticipants = metrics.campData.reduce(
    (sum, camp) => sum + camp.participants,
    0
  );
  const avgDuration =
    metrics.campData.length > 0
      ? Math.round(
          metrics.campData.reduce((sum, camp) => sum + camp.duration, 0) /
            metrics.campData.length
        )
      : 5;
  const avgParticipants =
    metrics.campData.length > 0
      ? Math.round(totalParticipants / metrics.campData.length)
      : 25;

  // Calculate camp metrics from real data
  const totalTrainingSessions = metrics.campData.reduce((sum, camp: any) => {
    return sum + (camp.campTrainings?.length || 0);
  }, 0);

  const totalInjuries = metrics.campData.reduce((sum, camp: any) => {
    return sum + (camp.injuries?.length || 0);
  }, 0);

  const avgTrainingsPerCamp =
    totalCamps > 0 ? Math.round(totalTrainingSessions / totalCamps) : 0;

  // Location distribution from real camp data
  const locationData = metrics.campData.reduce((acc, camp) => {
    const location = camp.location || "Unknown";
    const existing = acc.find((item) => item.location === location);
    if (existing) {
      existing.camps += 1;
      existing.participants += camp.participants;
    } else {
      acc.push({
        location,
        camps: 1,
        participants: camp.participants,
        fill: CHART_COLORS.primary,
      });
    }
    return acc;
  }, [] as Array<{ location: string; camps: number; participants: number; fill: string }>);

  // Assign different colors to locations
  locationData.forEach((item, index) => {
    const colors = [
      CHART_COLORS.primary,
      CHART_COLORS.success,
      CHART_COLORS.warning,
      CHART_COLORS.purple,
    ];
    item.fill = colors[index % colors.length];
  });

  // Duration distribution
  const durationData = [
    {
      range: t("1-3-days"),
      camps: metrics.campData.filter(
        (camp) => camp.duration >= 1 && camp.duration <= 3
      ).length,
      fill: CHART_COLORS.success,
    },
    {
      range: t("4-7-days"),
      camps: metrics.campData.filter(
        (camp) => camp.duration >= 4 && camp.duration <= 7
      ).length,
      fill: CHART_COLORS.primary,
    },
    {
      range: t("8-plus-days"),
      camps: metrics.campData.filter((camp) => camp.duration >= 8).length,
      fill: CHART_COLORS.warning,
    },
  ];

  // Performance indicators based on real data
  const campPerformanceMetrics = [
    {
      metric: t("avg-duration"),
      value: avgDuration,
      target: 5,
      unit: ` ${t("days")}`,
      trend: avgDuration >= 5 ? "up" : "down",
      description: t("optimal-camp-length"),
    },
    {
      metric: t("avg-participants"),
      value: avgParticipants,
      target: 20,
      unit: ` ${t("people")}`,
      trend: avgParticipants >= 20 ? "up" : "down",
      description: t("per-camp-attendance"),
    },
    {
      metric: t("training-sessions"),
      value: avgTrainingsPerCamp,
      target: 3,
      unit: ` ${t("per-camp")}`,
      trend: avgTrainingsPerCamp >= 3 ? "up" : "down",
      description: t("training-density"),
    },
    {
      metric: t("injury-rate"),
      value:
        totalCamps > 0
          ? Math.round((totalInjuries / totalCamps) * 100) / 100
          : 0,
      target: 1,
      unit: ` ${t("per-camp")}`,
      trend: totalInjuries / totalCamps <= 1 ? "up" : "down",
      description: t("safety-metric"),
    },
  ];

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(metrics.campData.length / itemsPerPage);

  return (
    <TabsContent value="camps" className="space-y-6">
      {/* Enhanced Camp Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("total-camps")}
            </CardTitle>
            <MapPin className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCamps}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              {t("this-season")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {Math.round(totalCamps / 6)} {t("per-month-avg")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("total-participants")}
            </CardTitle>
            <Users className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalParticipants}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Activity className="h-3 w-3 mr-1 text-green-500" />
              {avgParticipants} {t("per-camp-avg")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("from-attendances")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("training-sessions")}
            </CardTitle>
            <Activity className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTrainingSessions}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Timer className="h-3 w-3 mr-1 text-yellow-500" />
              {avgTrainingsPerCamp} {t("per-camp-avg")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("from-camp-trainings")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("camp-injuries")}
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInjuries}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {totalInjuries === 0 ? (
                <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
              ) : (
                <AlertCircle className="h-3 w-3 mr-1 text-red-500" />
              )}
              {totalCamps > 0 ? (totalInjuries / totalCamps).toFixed(1) : 0}{" "}
              {t("per-camp")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("safety-record")}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Location Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>{t("camp-locations")}</CardTitle>
            <CardDescription>
              {t("distribution-by-venue-and-participation")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={locationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="location" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => [
                    name === "camps"
                      ? `${value} ${t("camps")}`
                      : `${value} ${t("participants")}`,
                    name === "camps" ? t("camps") : t("participants"),
                  ]}
                />
                <Bar dataKey="camps" radius={[4, 4, 0, 0]}>
                  {locationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>{t("camp-performance-indicators")}</CardTitle>
            <CardDescription>{t("key-metrics-from-camp-data")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {campPerformanceMetrics.map((metric, index) => (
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
                        metric.value >= metric.target
                          ? "bg-green-500"
                          : metric.value >= metric.target * 0.8
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          (metric.value / metric.target) * 100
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

        {/* Camp Insights */}
        <Card className="col-span-full">
          <CardHeader>
            <CardTitle>{t("camp-insights")}</CardTitle>
            <CardDescription>
              {t("analysis-based-on-real-camp-data")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 rounded-lg bg-blue-50 border border-blue-200">
                <Calendar className="h-4 w-4 text-blue-500" />
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {t("duration-analysis")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("average")}: {avgDuration} {t("days")} • {t("range")}: 1-
                    {Math.max(...metrics.campData.map((c) => c.duration))}{" "}
                    {t("days")}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-3 rounded-lg bg-green-50 border border-green-200">
                <Users className="h-4 w-4 text-green-500" />
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {t("participation")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("total")}: {totalParticipants} • {t("average")}:{" "}
                    {avgParticipants} {t("per-camp")}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                <Activity className="h-4 w-4 text-yellow-500" />
                <div className="flex-1">
                  <div className="font-medium text-sm">
                    {t("training-density")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {totalTrainingSessions} {t("total-sessions")} •{" "}
                    {avgTrainingsPerCamp} {t("per-camp")}
                  </div>
                </div>
              </div>

              {totalInjuries === 0 ? (
                <div className="flex items-center space-x-4 p-3 rounded-lg bg-green-50 border border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <div className="flex-1">
                    <div className="font-medium text-sm">
                      {t("excellent-safety")}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t("no-injuries-recorded-across-all-camps")}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-4 p-3 rounded-lg bg-red-50 border border-red-200">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <div className="flex-1">
                    <div className="font-medium text-sm">
                      {t("safety-attention")}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {totalInjuries} {t("injuries-recorded")} •{" "}
                      {t("review-safety-protocols")}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Camp Details List - using data from real Camp type */}
      <Card>
        <CardHeader>
          <CardTitle>{t("camp-details")}</CardTitle>
          <CardDescription>{t("individual-camp-information")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {metrics.campData
              .slice(
                (currentPage - 1) * itemsPerPage,
                currentPage * itemsPerPage
              )
              .map((camp, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="space-y-1">
                    <h3 className="font-medium">{camp.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>
                          {camp.duration} {t("days")}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>
                          {camp.participants} {t("participants")}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{camp.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            {metrics.campData.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>{t("no-camps-found")}</p>
                <p className="text-sm">
                  {t("create-your-first-camp-to-see-analytics")}
                </p>
              </div>
            )}

            {/* Pagination */}
            {metrics.campData.length > itemsPerPage && (
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="text-sm text-muted-foreground">
                  {t("showing")} {(currentPage - 1) * itemsPerPage + 1} -{" "}
                  {Math.min(
                    currentPage * itemsPerPage,
                    metrics.campData.length
                  )}{" "}
                  {t("of")} {metrics.campData.length} {t("camps")}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    {t("previous")}
                  </Button>
                  <span className="text-sm">
                    {t("page")} {currentPage} {t("of")} {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    {t("next")}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Camp Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>{t("camp-management-recommendations")}</CardTitle>
          <CardDescription>
            {t("based-on-your-camp-data-analysis")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {avgDuration >= 5 && avgParticipants >= 20 && (
              <div className="flex items-start space-x-3 p-3 rounded-lg bg-green-50 border border-green-200">
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                <div>
                  <div className="font-medium text-sm text-green-700">
                    {t("optimal-camp-structure")}
                  </div>
                  <div className="text-xs text-green-600">
                    {t(
                      "good-duration-and-participation-levels-maintain-quality"
                    )}
                  </div>
                </div>
              </div>
            )}

            {avgDuration < 3 && (
              <div className="flex items-start space-x-3 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5" />
                <div>
                  <div className="font-medium text-sm text-yellow-700">
                    {t("short-camp-duration")}
                  </div>
                  <div className="text-xs text-yellow-600">
                    {t("consider-extending-camps-for-better-skill-development")}
                  </div>
                </div>
              </div>
            )}

            {avgTrainingsPerCamp < 2 && (
              <div className="flex items-start space-x-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                <Activity className="h-4 w-4 text-blue-500 mt-0.5" />
                <div>
                  <div className="font-medium text-sm text-blue-700">
                    {t("increase-training-density")}
                  </div>
                  <div className="text-xs text-blue-600">
                    {t(
                      "more-training-sessions-per-camp-could-improve-outcomes"
                    )}
                  </div>
                </div>
              </div>
            )}

            {totalInjuries === 0 && totalCamps > 0 && (
              <div className="flex items-start space-x-3 p-3 rounded-lg bg-green-50 border border-green-200">
                <Star className="h-4 w-4 text-green-500 mt-0.5" />
                <div>
                  <div className="font-medium text-sm text-green-700">
                    {t("excellent-safety-record")}
                  </div>
                  <div className="text-xs text-green-600">
                    {t("zero-injuries-shows-strong-safety-protocols")}
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </TabsContent>
  );
};
