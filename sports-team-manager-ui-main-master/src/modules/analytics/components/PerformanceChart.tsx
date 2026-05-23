import { useTranslation } from "@/app/i18n/client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CHART_COLORS, DEFAULT_CHART_HEIGHT } from "../utils/constants";

interface PerformanceChartProps {
  data: Array<{
    month: string;
    wins: number;
    losses: number;
    attendance: number;
    collections: number;
  }>;
  lang: string;
}

export const PerformanceChart = ({ data, lang }: PerformanceChartProps) => {
  const { t } = useTranslation(lang, "common");

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>{t("performance-trends")}</CardTitle>
        <CardDescription>
          {t("monthly-performance-indicators-and-collections-over-time")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={DEFAULT_CHART_HEIGHT}>
          <ComposedChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-muted-foreground/20"
            />
            <XAxis dataKey="month" className="text-muted-foreground" />
            <YAxis yAxisId="left" className="text-muted-foreground" />
            <YAxis
              yAxisId="right"
              orientation="right"
              className="text-muted-foreground"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--background))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                color: "hsl(var(--foreground))",
              }}
              formatter={(value, name) => {
                if (name === t("collections")) {
                  return [`$${Number(value).toLocaleString()}`, name];
                }
                if (name === t("attendance-percentage")) {
                  return [`${value}%`, name];
                }
                return [value, name];
              }}
            />
            <Legend wrapperStyle={{ color: "hsl(var(--foreground))" }} />
            <Bar
              yAxisId="left"
              dataKey="wins"
              fill={CHART_COLORS.success}
              name={t("wins")}
            />
            <Bar
              yAxisId="left"
              dataKey="losses"
              fill={CHART_COLORS.danger}
              name={t("losses")}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="attendance"
              stroke={CHART_COLORS.purple}
              strokeWidth={2}
              name={t("attendance-percentage")}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="collections"
              stroke={CHART_COLORS.emerald}
              strokeWidth={2}
              name={t("collections")}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
