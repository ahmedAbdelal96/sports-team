import { ScrollArea } from "@/components/ui/scroll-area";
import { routes } from "@/config/routes";
import { cn } from "@/utils/class-names";
import Image from "next/image";
import Link from "next/link";
import { CarbonSidebarMenu } from "./carbon-sidebar-menu";
import { WorkSpaceSwitcher } from "./work-space-switcher";

export function CarbonDrawerSidebar({
  className,
  lang,
}: {
  className?: string;
  lang: string;
}) {
  return (
    <aside
      className={cn(
        "fixed bottom-0 start-0 z-50 h-full w-[270px] border-e-2 border-gray-100 bg-white dark:bg-gray-100/50 2xl:w-72",
        className
      )}
    >
      <div className="sticky top-0 z-40 bg-gray-0/10 px-6 pb-5 pt-5 dark:bg-gray-100/5 2xl:px-8 2xl:pt-6">
        <Link
          href={routes.analytics.home}
          aria-label="Site Logo"
          className="text-gray-800 hover:text-gray-900"
        >
          <Image src={"/logo.png"} alt="logo" width={50} height={50} />
        </Link>
      </div>

      <ScrollArea className="h-[calc(100%-144px)]">
        <CarbonSidebarMenu lang={lang} />
      </ScrollArea>

      <div className="relative bg-gray-0 px-6 pb-3 pt-1 dark:bg-gray-100">
        <WorkSpaceSwitcher
          dropdownClassName="max-w-[270px]"
          selectClassName="border-0 border-t-2 border-gray-200 rounded-none"
          suffixClassName="rotate-180"
          lang={lang}
        />
      </div>
    </aside>
  );
}
