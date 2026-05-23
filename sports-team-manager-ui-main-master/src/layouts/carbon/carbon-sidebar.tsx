"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/utils/class-names";
import Image from "next/image";
import Link from "next/link";
import { CarbonSidebarMenu } from "./carbon-sidebar-menu";
import { ProfileCardMenu } from "./profile-card-menu";
import { WorkSpaceSwitcher } from "./work-space-switcher";

export function CarbonSidebar({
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
          href={"#"}
          aria-label="Site Logo"
          className="text-gray-800 hover:text-gray-900"
        >
          <Image src={"/logo.png"} alt="logo" width={50} height={50} />
        </Link>
      </div>

      <WorkSpaceSwitcher
        selectClassName="px-6 pb-7 pt-7 mx-5"
        suffixClassName="text-gray-500 w-5 h-5"
        lang={lang}
      />

      <ScrollArea className={cn("h-[calc(100%-265px)]")}>
        <div className="flex h-full flex-col justify-between">
          <CarbonSidebarMenu lang={lang} />
        </div>
      </ScrollArea>

      <div className="bg-gray-0 px-6 pb-3 dark:bg-gray-50">
        <ProfileCardMenu
          lang={lang}
          placement="top"
          avatarClassName="!w-10 !h-10"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn(
                "h-7 w-7 text-gray-400 transition-all group-hover:text-primary"
              )}
            >
              <circle cx="12" cy="12" r="1" />
              <circle cx="12" cy="5" r="1" />
              <circle cx="12" cy="19" r="1" />
            </svg>
          }
          className={cn("mt-5 px-0 py-0")}
          buttonClassName="border-0 !border-t !border-gray-200 pt-5 px-0 rounded-none"
        />
      </div>
    </aside>
  );
}
