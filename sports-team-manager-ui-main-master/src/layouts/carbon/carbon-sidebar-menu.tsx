"use client";

import { useTranslation } from "@/app/i18n/client";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usersPermissions } from "@/store/permissions-atom";
import { cn } from "@/utils/class-names";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { useAtom } from "jotai";
import { ChevronRight } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ElementType, Fragment, useMemo } from "react";
import { carbonMenuItems } from "./carbon-menu-items";

export function CarbonSidebarMenu({ lang }: { lang: string }) {
  const pathname = usePathname();
  const { t } = useTranslation(lang, "nav");
  const { data: session } = useSession();
  const [userPermissions] = useAtom(usersPermissions);
  // Filter menu items based on permissions
  const filteredItems = useMemo(() => {
    return carbonMenuItems
      .map((menuGroup) => ({
        ...menuGroup,
        menuItems: menuGroup.menuItems.filter((item) =>
          hasRequiredPermissions(userPermissions, item.permissions)
        ),
      }))
      .filter((menuGroup) => menuGroup.menuItems.length > 0);
  }, [userPermissions]);

  return (
    <div className="mb-auto">
      <span className="block px-[25px] pt-5 font-lexend text-xs uppercase text-gray-400 dark:text-gray-600">
        {t("Menu")}
      </span>

      <ul className="pb-12">
        {filteredItems.map((item, index) => {
          const Icon = item.icon;
          const pathnameExistInDropdowns: boolean = item?.menuItems?.some(
            (dropdownItem) =>
              dropdownItem.href === pathname ||
              dropdownItem.subMenuItems?.some(
                (subMenuItem) => subMenuItem.href === pathname
              )
          );
          const isDropdownOpen = Boolean(pathnameExistInDropdowns);
          return (
            <Fragment key={"sortable-menu" + item.name + "-" + index}>
              <li id={item.id}>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <div
                      className={cn(
                        "group relative mx-3.5 flex grow cursor-pointer items-center justify-between overflow-hidden rounded-md px-3 py-2.5 font-medium transition-all hover:ps-7 lg:my-1 2xl:my-2 2xl:me-5",
                        isDropdownOpen
                          ? "bg-primary text-gray-0"
                          : "text-gray-700 transition-all duration-200 hover:bg-gray-100 dark:text-gray-700/90 dark:hover:text-gray-700"
                      )}
                    >
                      <span className="flex items-center">
                        <span
                          className={cn(
                            "inset-t-0 absolute me-1 h-5 w-5 -translate-x-7 text-gray-900 transition-all group-hover:-translate-x-6",
                            isDropdownOpen ? "text-gray-0" : "text-gray-900"
                          )}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 19V5" />
                            <path d="M5 12h14" />
                          </svg>
                        </span>
                        {Icon && (
                          <span
                            className={cn(
                              "me-2 inline-flex h-6 w-6 items-center justify-center rounded-md transition-all",
                              isDropdownOpen
                                ? "text-gray-0"
                                : "text-gray-400 dark:text-gray-500 dark:group-hover:text-gray-700"
                            )}
                          >
                            <Icon size={24} />
                          </span>
                        )}
                        {t(item.name)}
                      </span>

                      <div className="flex items-center transition-all group-hover:gap-1">
                        <ChevronRight
                          className={cn(
                            "h-3.5 w-3.5 -rotate-90 transition-transform duration-200 rtl:rotate-90",
                            isDropdownOpen ? "text-gray-0" : "text-gray-900"
                          )}
                        />
                      </div>
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="relative w-[280px] !border-transparent !px-2 !py-3 after:absolute after:-start-5 after:top-0 after:h-full after:w-5 dark:border-gray-300"
                    align="start"
                    side="right"
                  >
                    {item?.menuItems?.map((dropdownItem, index) => {
                      const isChildActive =
                        pathname === (dropdownItem?.href as string);
                      const pathnameExistInChildDropdowns: any =
                        dropdownItem?.subMenuItems?.filter(
                          (dropdownItem) => dropdownItem.href === pathname
                        );
                      const isChildDropdownActive = Boolean(
                        pathnameExistInChildDropdowns?.length
                      );
                      const DropdownIcon = dropdownItem?.icon;

                      return (
                        <DropdownMenuItem
                          key={"dropdown" + dropdownItem?.name + index}
                          className={cn(
                            "px-0 py-0 transition-all hover:dark:bg-gray-200",
                            isChildDropdownActive &&
                              "bg-gray-100 dark:bg-gray-200"
                          )}
                        >
                          {dropdownItem?.subMenuItems?.length ? (
                            <ul className="w-full">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <li
                                    className={cn(
                                      "group relative flex cursor-pointer items-center justify-between rounded-md px-3.5 py-2 font-medium",
                                      isChildDropdownActive
                                        ? "before:top-2/5 rounded-md bg-gray-100 text-primary before:absolute before:start-0 before:block before:h-4/5 before:w-1 before:rounded-ee-md before:rounded-se-md before:bg-primary dark:bg-gray-200 2xl:before:start-0"
                                        : "text-gray-700 transition-all duration-200 hover:bg-gray-100 dark:text-gray-700/90 hover:dark:bg-gray-200 dark:hover:text-gray-700"
                                    )}
                                  >
                                    <span className="flex items-center">
                                      {DropdownIcon && (
                                        <span
                                          className={cn(
                                            "me-2 inline-flex h-5 w-5 items-center justify-center rounded-md",
                                            isChildDropdownActive
                                              ? "text-primary"
                                              : "text-gray-400 dark:text-gray-500 dark:group-hover:text-gray-700"
                                          )}
                                        >
                                          <DropdownIcon size={20} />
                                        </span>
                                      )}
                                      {t(dropdownItem.name)}
                                    </span>

                                    <ChevronRight
                                      className={cn(
                                        "h-3.5 w-3.5 -rotate-90 transition-transform duration-200 rtl:rotate-90",
                                        isChildDropdownActive
                                          ? "text-primary"
                                          : "text-gray-900"
                                      )}
                                    />
                                  </li>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="!border-transparent dark:border-gray-300 dark:bg-gray-100">
                                  {dropdownItem?.subMenuItems?.map(
                                    (subMenuItem, index) => {
                                      const isChildActive =
                                        pathname ===
                                        (subMenuItem?.href as string);

                                      return (
                                        <DropdownMenuItem
                                          key={
                                            "sub-menu" +
                                            subMenuItem?.name +
                                            index
                                          }
                                          className="px-0 py-0"
                                        >
                                          <Link
                                            href={subMenuItem?.href}
                                            className={cn(
                                              "relative flex w-full items-center justify-between rounded-md px-3.5 py-2 font-medium capitalize text-gray-900",
                                              isChildActive
                                                ? "text-primary"
                                                : "text-gray-900 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-200"
                                            )}
                                          >
                                            <span className="flex items-center truncate">
                                              <span className="truncate">
                                                {t(subMenuItem?.name)}
                                              </span>
                                            </span>
                                            {subMenuItem?.badge?.length ? (
                                              <Badge variant="outline">
                                                {subMenuItem?.badge}
                                              </Badge>
                                            ) : null}
                                          </Link>
                                        </DropdownMenuItem>
                                      );
                                    }
                                  )}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </ul>
                          ) : (
                            <MenuLink
                              item={dropdownItem}
                              isChildActive={isChildActive}
                              isDropdownOpen={isDropdownOpen}
                              lang={lang}
                            />
                          )}
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            </Fragment>
          );
        })}
      </ul>
    </div>
  );
}

type MenuItemsProps = {
  as?: ElementType;
  item: any;
  isChildActive?: boolean;
  isDropdownOpen?: boolean;
  className?: string;
  lang: string;
};

function MenuLink({ item, isChildActive, lang }: MenuItemsProps) {
  const Icon = item?.icon;
  const { t } = useTranslation(lang, "nav");
  return (
    <Link
      href={item?.href}
      className={cn(
        "relative flex w-full items-center justify-between rounded-md px-3.5 py-2 font-medium capitalize text-gray-900",
        isChildActive
          ? "before:top-2/5 bg-gray-100 text-primary before:absolute before:-start-2.5 before:block before:h-4/5 before:w-1 before:rounded-ee-md before:rounded-se-md before:bg-primary dark:bg-gray-200 2xl:before:-start-2.5"
          : "text-gray-900 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-700/90 dark:hover:bg-gray-200"
      )}
    >
      <div className="flex items-center truncate">
        {Icon && (
          <span
            className={cn(
              "me-3 inline-flex h-5 w-5 items-center justify-center rounded-md",
              isChildActive
                ? "text-primary"
                : "text-gray-400 dark:text-gray-500 dark:group-hover:text-gray-700"
            )}
          >
            <Icon size={20} />
          </span>
        )}
        <span className="truncate">{t(item?.name)}</span>
      </div>
      {item?.badge?.length ? (
        <Badge variant="outline">{item?.badge}</Badge>
      ) : null}
    </Link>
  );
}
