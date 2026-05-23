"use client";

import { useTranslation } from "@/app/i18n/client";
import { cn } from "@/utils/class-names";

const metricCardClasses = {
  base: "border border-muted bg-gray-0 p-5 dark:bg-gray-50 lg:p-6",
  rounded: {
    sm: "rounded-xs",
    DEFAULT: "rounded-lg",
    lg: "rounded-xl",
    xl: "rounded-2xl",
  },
};

type MetricCardTypes = {
  title: string;
  metric: React.ReactNode;
  icon?: React.ReactNode;
  iconClassName?: string;
  contentClassName?: string;
  chart?: React.ReactNode;
  info?: React.ReactNode;
  rounded?: keyof typeof metricCardClasses.rounded;
  titleClassName?: string;
  metricClassName?: string;
  chartClassName?: string;
  className?: string;
  lang: string;
};

export default function MetricCard({
  title,
  metric,
  icon,
  chart,
  info,
  rounded = "DEFAULT",
  className,
  iconClassName,
  contentClassName,
  titleClassName,
  metricClassName,
  chartClassName,
  children,
  lang,
}: React.PropsWithChildren<MetricCardTypes>) {
  const { t } = useTranslation(lang!, "common");
  return (
    <div
      className={cn(
        metricCardClasses.base,
        metricCardClasses.rounded[rounded],
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {icon ? (
            <div
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 lg:h-12 lg:w-12",
                iconClassName
              )}
            >
              {icon}
            </div>
          ) : null}

          <div className={cn(icon && "ps-3", contentClassName)}>
            <p className={cn("mb-0.5 text-gray-500", titleClassName)}>
              {t(title)}
            </p>
            <p
              className={cn(
                "font-lexend text-lg font-semibold text-gray-900 2xl:xl:text-xl dark:text-gray-700",
                metricClassName
              )}
            >
              {metric}
            </p>

            {info ? info : null}
          </div>
        </div>

        {chart ? (
          <div className={cn("h-12 w-20", chartClassName)}>{chart}</div>
        ) : null}
      </div>

      {children}
    </div>
  );
}
