import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { MetricCardProps } from "../types/analytics.types";

export const MetricCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
}: MetricCardProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {(trend || subtitle) && (
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            {trend && (
              <TrendingUp
                className={`h-3 w-3 ${
                  trend.isPositive
                    ? "text-green-500 dark:text-green-400"
                    : "text-red-500 dark:text-red-400"
                }`}
              />
            )}
            <span>{trend?.value || subtitle}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
