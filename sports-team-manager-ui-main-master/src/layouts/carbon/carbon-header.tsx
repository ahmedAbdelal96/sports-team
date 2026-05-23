"use client";

import { HamburgerButton } from "@/components/ui/hamburger-button";
import { routes } from "@/config/routes";
import Image from "next/image";
import Link from "next/link";
import HeaderMenuRight from "../header-menu-right";
import StickyHeader from "../sticky-header";
import { CarbonDrawerSidebar } from "./carbon-drawer-sidebar";

export default function Header({ lang }: { lang: string }) {
  return (
    <StickyHeader className="z-40 2xl:py-5 3xl:px-8 4xl:px-10">
      <div className="flex w-full max-w-2xl items-center">
        <HamburgerButton
          view={
            <CarbonDrawerSidebar
              className="static w-full 2xl:w-full"
              lang={lang}
            />
          }
        />
        <Link
          href={routes.analytics.home}
          aria-label="Site Logo"
          className="me-4 w-9 shrink-0 text-gray-800 hover:text-gray-900 lg:me-5 xl:hidden"
        >
          <Image src={"/logo.png"} alt="logo" width={100} height={100} />
        </Link>

        {/* Search Widget would go here */}
      </div>

      <HeaderMenuRight lang={lang} />
    </StickyHeader>
  );
}
