"use client";

import { useTranslation } from "@/app/i18n/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { routes } from "@/config/routes";
import { cn } from "@/utils/class-names";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function ProfileMenu({
  buttonClassName,
  avatarClassName,
  username = false,
  lang,
}: {
  buttonClassName?: string;
  avatarClassName?: string;
  username?: boolean;
  lang: string;
}) {
  const { data: session } = useSession();
  const { t } = useTranslation(lang, "nav");

  if (!session?.user) return null;

  const user = session.user;

  const avatarUrl = `https://isomorphic-furyroad.s3.amazonaws.com/public/avatars-blur/avatar-1.webp`;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "rounded-full p-0 focus-visible:ring-1 ring-offset-2 ring-gray-400",
            buttonClassName
          )}
        >
          <Avatar className={cn("h-9 w-9 sm:h-10 sm:w-10", avatarClassName)}>
            <AvatarImage src={avatarUrl} alt={user.name || "User"} />
            <AvatarFallback>{user.name?.[0] || "U"}</AvatarFallback>
          </Avatar>
          {username && (
            <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-200 hidden md:inline">
              Hi, {user.name}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="text-sm font-medium">
          {user.name}
          <div className="text-xs font-normal text-muted-foreground">
            {user.email}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={routes.user.details(user.id)}>{t("My Profile")}</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => signOut()}>
          {t("Sign Out")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
