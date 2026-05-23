"use client";
import { useTranslation } from "@/app/i18n/client";
import { cn } from "@/utils/class-names";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";

export type PageHeaderTypes = {
  title: string;
  breadcrumb: { name: string; href?: string }[];
  lang: string;

  className?: string;
};

export default function PageHeader({
  title,
  breadcrumb,
  lang,
  children,
  className,
}: React.PropsWithChildren<PageHeaderTypes>) {
  const { t } = useTranslation(lang!, "common");
  const isRTL = lang === "ar";
  return (
    <header className={cn("mb-6 @container xs:-mt-2 lg:mb-7", className)}>
      <div className="flex flex-col @lg:flex-row @lg:items-center @lg:justify-between">
        <div>
          <h2 className="mb-2 text-[22px] lg:text-2xl 4xl:text-[26px]">
            {t(title)}
          </h2>

          <Breadcrumb>
            <BreadcrumbList>
              {breadcrumb.map((item, index) => {
                const isLast = index === breadcrumb.length - 1;

                return (
                  <div key={item.name} className="flex items-center">
                    <BreadcrumbItem>
                      {item.href && !isLast ? (
                        <BreadcrumbLink href={item.href}>
                          {t(item.name)}
                        </BreadcrumbLink>
                      ) : (
                        <BreadcrumbPage>{t(item.name)}</BreadcrumbPage>
                      )}
                    </BreadcrumbItem>

                    {!isLast && (
                      <BreadcrumbSeparator
                        className={cn(
                          "mx-2 text-slate-400 dark:text-slate-500",
                          isRTL ? "rotate-180" : ""
                        )}
                      />
                    )}
                  </div>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        {children}
      </div>
    </header>
  );
}
