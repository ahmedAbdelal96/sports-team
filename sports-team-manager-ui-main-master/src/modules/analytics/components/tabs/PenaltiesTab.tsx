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
  AlertTriangle,
  Ban,
  DollarSign,
  Scale,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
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
import { CHART_COLORS } from "../../utils/constants";

interface PenaltiesTabProps {
  metrics: DashboardMetrics;
  lang: string;
}

export const PenaltiesTab = ({ metrics, lang }: PenaltiesTabProps) => {
  const { t } = useTranslation(lang, "common");

  // Penalty type distribution data
  const penaltyTypeData = [
    {
      name: t("suspensions"),
      value: metrics.suspensions,
      fill: CHART_COLORS.danger,
      percentage: Math.round(
        (metrics.suspensions / (metrics.totalPenalties || 1)) * 100
      ),
    },
    {
      name: t("warnings"),
      value: metrics.warnings,
      fill: CHART_COLORS.warning,
      percentage: Math.round(
        (metrics.warnings / (metrics.totalPenalties || 1)) * 100
      ),
    },
    {
      name: t("fines"),
      value: metrics.fines,
      fill: CHART_COLORS.purple,
      percentage: Math.round(
        (metrics.fines / (metrics.totalPenalties || 1)) * 100
      ),
    },
  ];

  // Mock penalty trends data (you would get this from your backend)
  const penaltyTrendData =
    metrics?.penaltyTrends?.length > 0
      ? metrics.penaltyTrends.map((trend) => ({
          month: trend.month,
          suspensions: trend.suspensions,
          warnings: trend.warnings,
          fines: trend.fines,
          total: trend.suspensions + trend.warnings + trend.fines,
          totalFineAmount: trend.totalFineAmount,
        }))
      : metrics.performanceTrend.map((trend, index) => ({
          month: trend.month,
          suspensions: Math.floor(metrics.suspensions / 6 + Math.random() * 3),
          warnings: Math.floor(metrics.warnings / 6 + Math.random() * 2),
          fines: Math.floor(metrics.fines / 6 + Math.random() * 4),
          total: Math.floor(metrics.totalPenalties / 6 + Math.random() * 5),
          totalFineAmount: Math.floor(
            (metrics.fines * 150) / 6 + Math.random() * 200
          ),
        }));

  // Penalty severity comparison
  const penaltySeverityData = [
    {
      severity: t("minor-violations"),
      count: metrics.warnings,
      averageFine: 50,
      fill: CHART_COLORS.success,
    },
    {
      severity: t("moderate-violations"),
      count: metrics.fines,
      averageFine: 200,
      fill: CHART_COLORS.warning,
    },
    {
      severity: t("severe-violations"),
      count: metrics.suspensions,
      averageFine: 500,
      fill: CHART_COLORS.danger,
    },
  ];

  // Team discipline metrics
  const disciplineMetrics = [
    {
      metric: t("penalty-rate"),
      value: Math.round((metrics.totalPenalties / metrics.totalUsers) * 100),
      target: 20,
      unit: "%",
      trend: metrics.totalPenalties < 10 ? "down" : "up",
      description: t("lower-is-better"),
    },
    {
      metric: t("suspension-rate"),
      value: Math.round((metrics.suspensions / metrics.totalUsers) * 100),
      target: 5,
      unit: "%",
      trend: metrics.suspensions < 3 ? "down" : "up",
      description: t("lower-is-better"),
    },
    {
      metric: t("average-fine-amount"),
      value: Math.round((metrics.fines * 150) / (metrics.fines || 1)),
      target: 100,
      unit: ` ${t("currency")}`,
      trend: metrics.fines > 5 ? "up" : "down",
      description: t("lower-is-better"),
    },
  ];

  const totalFinancialImpact = metrics.fines * 150 + metrics.suspensions * 300;

  return (
    <TabsContent value="penalties" className="space-y-6">
      {/* Penalty Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("total-penalties")}
            </CardTitle>
            <Scale className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalPenalties}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {metrics.totalPenalties > 15 ? (
                <TrendingUp className="h-3 w-3 mr-1 text-red-500" />
              ) : (
                <TrendingDown className="h-3 w-3 mr-1 text-green-500" />
              )}
              {Math.round((metrics.totalPenalties / metrics.totalUsers) * 100)}%
              {t("of-team")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("this-season")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("suspensions")}
            </CardTitle>
            <Ban className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.suspensions}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {metrics.suspensions > 3 ? (
                <TrendingUp className="h-3 w-3 mr-1 text-red-500" />
              ) : (
                <TrendingDown className="h-3 w-3 mr-1 text-green-500" />
              )}
              {Math.round(
                (metrics.suspensions / metrics.totalPenalties || 1) * 100
              )}
              %{t("of-penalties")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("warnings")}
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.warnings}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {metrics.warnings > 8 ? (
                <TrendingUp className="h-3 w-3 mr-1 text-red-500" />
              ) : (
                <TrendingDown className="h-3 w-3 mr-1 text-green-500" />
              )}
              {Math.round(
                (metrics.warnings / metrics.totalPenalties || 1) * 100
              )}
              %{t("of-penalties")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("financial-impact")}
            </CardTitle>
            <DollarSign className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalFinancialImpact}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {totalFinancialImpact > 1000 ? (
                <TrendingUp className="h-3 w-3 mr-1 text-red-500" />
              ) : (
                <TrendingDown className="h-3 w-3 mr-1 text-green-500" />
              )}
              {t("total-fines-costs")}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Penalty Distribution Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t("penalty-type-distribution")}</CardTitle>
            <CardDescription>{t("breakdown-of-penalty-types")}</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={penaltyTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {penaltyTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("penalty-severity-analysis")}</CardTitle>
            <CardDescription>{t("penalty-count-by-severity")}</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={penaltySeverityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="severity" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill={CHART_COLORS.primary} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </TabsContent>
  );
};
