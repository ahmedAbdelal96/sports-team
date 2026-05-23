"use client";

import { useTranslation } from "@/app/i18n/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { PermissionsEnum } from "@/data/permissions.enum";
import useTeams from "@/hooks/fetch/useTeams";
import { usersPermissions } from "@/store/permissions-atom";
import { Team } from "@/types/team";
import { cn } from "@/utils/class-names";
import { useAtom } from "jotai";
import Cookies from "js-cookie";
import { AlertTriangle, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type SelectOption = {
  label: string;
  value: string;
  avatar?: string;
  club?: string;
  subscriptionStatus?: "active" | "expired" | "expiring_soon";
  subscriptionEnd?: Date;
  isDisabled?: boolean;
};

// Helper functions for subscription status
const getSubscriptionStatus = (
  subscriptionEnd: Date,
): "active" | "expired" | "expiring_soon" => {
  const now = new Date();
  const endDate = new Date(subscriptionEnd);
  const daysUntilExpiry = Math.ceil(
    (endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (daysUntilExpiry < 0) {
    return "expired";
  } else if (daysUntilExpiry <= 7) {
    return "expiring_soon";
  } else {
    return "active";
  }
};

const hasOwnerPermissions = (permissions: string[]): boolean => {
  return permissions.includes(PermissionsEnum.owners_permissions);
};

const getStatusBadge = (
  status: "active" | "expired" | "expiring_soon",
  t: any,
  isOwner: boolean,
  compact: boolean = false,
) => {
  switch (status) {
    case "expired":
      return (
        <Badge
          variant="destructive"
          className={`text-xs flex items-center ${
            compact ? "px-1.5 py-0.5" : "gap-1"
          }`}
        >
          <XCircle className="h-3 w-3" />
          {!compact && (
            <span className="ml-1">{t("subscription-expired")}</span>
          )}
        </Badge>
      );
    case "expiring_soon":
      return (
        <Badge
          variant="outline"
          className={`text-xs flex items-center border-amber-500 text-amber-700 ${
            compact ? "px-1.5 py-0.5" : "gap-1"
          }`}
        >
          <AlertTriangle className="h-3 w-3" />
          {!compact && <span className="ml-1">{t("expiring-soon")}</span>}
        </Badge>
      );
    default:
      return null;
  }
};

// Owner badge function removed as per user request

export function WorkSpaceSwitcher({
  lang,
  className,
  selectClassName,
  dropdownClassName,
  suffixClassName,
}: {
  lang: string;

  className?: string;
  selectClassName?: string;
  dropdownClassName?: string;
  suffixClassName?: string;
}) {
  const { data: teamsData, isLoading, isError } = useTeams("teams");

  const [options, setOptions] = useState<SelectOption[]>([]);
  const [value, setValue] = useState<string | null>(null);
  const router = useRouter();
  const { t } = useTranslation(lang, "common");
  const [userPermissions] = useAtom(usersPermissions);
  useEffect(() => {
    if (teamsData && teamsData.length > 0) {
      const allTeamsOption: SelectOption = {
        label: t("all-teams"),
        club: t("all-teams"),
        value: "all-teams",
        avatar: "/placeholder.svg?key=4tz4q",
      };

      const isOwner = hasOwnerPermissions(userPermissions);

      const teamOptions: SelectOption[] = teamsData.map((team: Team) => {
        // Convert subscription dates to Date objects if they're strings
        const subscriptionEnd = new Date(team.subscriptionEnd);
        const subscriptionStatus = getSubscriptionStatus(subscriptionEnd);

        // For non-owners, disable expired teams
        const isDisabled = !isOwner && subscriptionStatus === "expired";

        return {
          label: lang === "ar" ? team.arabicName || team.name : team.name,
          value: team.id,
          avatar:
            team.logo ||
            `/placeholder.svg?key=${team.id}&height=40&width=40&query=${team.name} logo`,
          club:
            lang === "ar"
              ? team.club.arabicName || team.club.name
              : team.club.name,
          subscriptionStatus,
          subscriptionEnd,
          isDisabled,
        };
      });

      const combinedOptions = [allTeamsOption, ...teamOptions];
      setOptions(combinedOptions);

      // Set initial value from cookie or default to "all-teams"
      const cookieValue = Cookies.get("selectedTeamId");
      let initialValue = cookieValue || "all-teams";

      // Check if the selected team from cookie is disabled (expired for non-owners)
      if (cookieValue && cookieValue !== "all-teams") {
        const selectedTeamOption = teamOptions.find(
          (option) => option.value === cookieValue,
        );
        if (selectedTeamOption?.isDisabled) {
          // If selected team is disabled, fall back to "all-teams"
          initialValue = "all-teams";
          Cookies.set("selectedTeamId", "all-teams");
        }
      }

      setValue(initialValue);

      // If no cookie exists, set it
      if (!cookieValue) {
        Cookies.set("selectedTeamId", initialValue);
      }
    }
  }, [teamsData, isError, lang, t, userPermissions]);

  // Find the selected option
  const selectedOption =
    options.find((option) => option.value === value) || options[0];

  if (isLoading) {
    return (
      <div className={cn("flex items-center gap-3 h-16 px-4", className)}>
        <Skeleton className="h-8 w-8 rounded-full" />
        <div>
          <Skeleton className="h-4 w-24 mb-1" />
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
    );
  }

  return (
    <Select
      value={value}
      onValueChange={(newValue) => {
        // Check if the selected team is disabled
        const selectedTeamOption = options.find(
          (option) => option.value === newValue,
        );
        if (selectedTeamOption?.isDisabled) {
          return; // Prevent selection of disabled teams
        }

        setValue(newValue);
        Cookies.set(
          "selectedTeamId",
          newValue === "all-teams" ? "all-teams" : newValue,
        ); // Store in cookie
        router.refresh(); // Force a refresh to re-evaluate SSR or server actions
      }}
    >
      <SelectTrigger
        className={cn(
          "!h-24 max-w-[250px] outline-0 border-2 ring-0 border-gray-100 hover:!border-gray-100 hover:!ring-0 focus:border-gray-100 focus:!ring-0 mx-10 py-10",
          selectClassName,
          className,
        )}
      >
        <SelectValue>
          {selectedOption && (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={selectedOption.avatar || "/placeholder.svg"}
                  alt={selectedOption.label}
                />
                <AvatarFallback>
                  {selectedOption.label.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">
                  {selectedOption.label}
                </p>
                <p className="text-gray-500 text-sm truncate">
                  {selectedOption.club}
                </p>
                {selectedOption.subscriptionStatus &&
                  selectedOption.subscriptionStatus !== "active" && (
                    <div className="mt-1">
                      {getStatusBadge(
                        selectedOption.subscriptionStatus,
                        t,
                        hasOwnerPermissions(userPermissions),
                        false, // Use full mode for better visibility underneath
                      )}
                    </div>
                  )}
              </div>
            </div>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent
        className={cn("z-[9999] max-w-[250px]", dropdownClassName)}
      >
        {options.map((option) => {
          const isOwner = hasOwnerPermissions(userPermissions);

          return (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={option.isDisabled}
              className={cn(
                "dark:hover:bg-gray-300",
                option.isDisabled && "opacity-50 cursor-not-allowed",
              )}
            >
              <div className="flex items-center gap-3 w-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={option.avatar || "/placeholder.svg"}
                    alt={option.label}
                  />
                  <AvatarFallback>{option.label.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{option.label}</p>
                  <p className="text-xs text-gray-500 truncate">
                    {option.club}
                  </p>
                  {option.subscriptionStatus &&
                    option.subscriptionStatus !== "active" && (
                      <div className="mt-1">
                        {getStatusBadge(
                          option.subscriptionStatus,
                          t,
                          isOwner,
                          false, // Use full mode in dropdown for clarity
                        )}
                      </div>
                    )}
                  {option.isDisabled && (
                    <p className="text-xs text-red-600 mt-1 leading-tight">
                      {t("subscription-expired-contact-admin")}
                    </p>
                  )}
                </div>
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
