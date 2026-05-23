"use client";

import { useTranslation } from "@/app/i18n/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCheck, Users, UserX } from "lucide-react";

interface UsersMetricCardsProps {
  lang: string;
  data: {
    totalUsers: number;
    activeUsers: number;
    inactiveUsers: number;
  };
}

export function UsersMetricCards({ lang, data }: UsersMetricCardsProps) {
  const { t } = useTranslation(lang, "table");
  const { totalUsers, activeUsers, inactiveUsers } = data;

  const metrics = [
    {
      title: t("total-users"),
      value: totalUsers,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: t("active-users"),
      value: activeUsers,
      icon: UserCheck,
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      title: t("inactive-users"),
      value: inactiveUsers,
      icon: UserX,
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3 mb-6">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between  space-y-0">
            <CardTitle className="text-lg font-medium">
              {metric.title}
            </CardTitle>
            <div className={`p-2 rounded-full ${metric.bgColor}`}>
              <metric.icon className={`h-8 w-8 ${metric.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metric.value.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
