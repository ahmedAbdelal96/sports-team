"use client";

import { useTranslation } from "@/app/i18n/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { routes } from "@/config/routes";
import { cn } from "@/utils/class-names";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

type ProfileCardMenuProps = {
  className?: string;
  buttonClassName?: string;
  avatarClassName?: string;
  placement?: "top" | "bottom" | "left" | "right";
  icon?: ReactNode;
  title?: string;
  designation?: string;
  initial?: string;
  image?: string;
  lang: string;
};

const menuItems = (userId: string) => [
  {
    name: "My Profile",
    href: routes.user.details(userId),
  },
];

function DropdownMenu({
  image,
  initial,
  title,
  designation,
  lang,
}: ProfileCardMenuProps) {
  const { data: session } = useSession();
  const { t } = useTranslation(lang, "nav");
  return (
    <div className="w-64 text-left rtl:text-right">
      <div className="flex items-center border-b border-gray-300 px-6 pb-5 pt-6">
        <Avatar className="h-10 w-10">
          <AvatarImage
            src={image || "/placeholder.svg"}
            alt={title || "User"}
          />
          <AvatarFallback>{initial}</AvatarFallback>
        </Avatar>
        <div className="ms-3">
          {title && <h6 className="font-semibold">{title}</h6>}
          {designation && <p className="text-gray-600">{designation}</p>}
        </div>
      </div>
      <div className="grid px-3.5 py-3.5 font-medium text-gray-700">
        {menuItems(session?.user?.id || "").map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="group my-0.5 flex items-center rounded-md px-2.5 py-2 hover:bg-gray-100 focus:outline-none hover:dark:bg-gray-50/50"
          >
            {t(item.name)}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ProfileCardMenu({
  className,
  buttonClassName,
  avatarClassName,
  placement = "bottom",
  icon,
  title,
  designation,
  image,
  initial = "P",
  lang,
}: ProfileCardMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <div className={cn("px-6 py-5", className)}>
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "flex-items-center group flex h-auto w-full max-w-full justify-between gap-3 border-2 border-gray-100 px-5 py-3.5 text-left",
                buttonClassName
              )}
            >
              <span className="flex items-center gap-3">
                <div>
                  <Avatar className={cn("h-10 w-10", avatarClassName)}>
                    <AvatarImage
                      src={session?.user?.avatar || "/placeholder.svg"}
                      alt={session?.user?.name || "User"}
                    />
                    <AvatarFallback>
                      {session?.user?.name.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <span className="flex max-w-[120px] flex-col">
                  {session?.user?.name && (
                    <h6 className="text-sm font-semibold text-gray-900">
                      {session?.user?.name}
                    </h6>
                  )}
                  {session?.user?.role && (
                    <p className="truncate text-gray-600">
                      {session?.user?.role?.name}
                    </p>
                  )}
                </span>
              </span>
              {icon && icon}
            </Button>
          </PopoverTrigger>

          <PopoverContent className="z-[9999] p-0 dark:bg-gray-100">
            <DropdownMenu
              lang={lang}
              image={session?.user?.avatar}
              initial={session?.user?.name.slice(0, 2)}
              title={session?.user?.name}
              designation={session?.user?.role?.name}
            />
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
}
