"use client";

import { deleteTeam } from "@/actions/team/delete-team";
import { DataTableColumnHeader } from "@/components/shared/data-table/data-table-column-header";
import AvatarCard from "@/components/ui/avatar-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { formatDate } from "@/utils/format-date";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { ColumnDef } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { Building, Calendar, Edit, Eye, Trash2, Trophy } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import * as React from "react";
import { FaRunning } from "react-icons/fa";
import { TeamFormWrapper } from "../form/team-form-wrapper";

export function getColumns(t: any, lang: string): ColumnDef<any>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            //@ts-ignore
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Select all"
            className="translate-y-0.5"
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
            className="translate-y-0.5"
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
      size: 40,
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Name")}
          icon={<FaRunning className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, arabicName, logo } = row.original;
        const primaryName = lang === "ar" ? arabicName || name : name;
        const secondaryName = lang === "ar" ? name : arabicName;

        return (
          <HoverCard>
            <HoverCardTrigger asChild>
              <div className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <AvatarCard
                    imgUrl={logo}
                    name={primaryName}
                    description={secondaryName}
                  />
                  {logo && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-violet-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
              </div>
            </HoverCardTrigger>
            <HoverCardContent className="w-80" side="right">
              <div className="space-y-3">
                <h4 className="font-semibold text-lg">{t("team-details")}</h4>

                <div className="space-y-2">
                  <div className="grid grid-cols-1 gap-2">
                    <div className="bg-violet-50 p-3 rounded-lg border border-violet-100">
                      <div className="text-xs text-violet-600 font-medium mb-1">
                        {t("english-name")}
                      </div>
                      <div className="font-medium text-gray-900">
                        {name || t("not-available")}
                      </div>
                    </div>

                    <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                      <div className="text-xs text-orange-600 font-medium mb-1">
                        {t("arabic-name")}
                      </div>
                      <div className="font-medium text-gray-900" dir="rtl">
                        {arabicName || t("not-available")}
                      </div>
                    </div>
                  </div>
                </div>

                {!secondaryName && (
                  <div className="text-xs text-amber-600 bg-amber-50 p-2 rounded border border-amber-200">
                    {t("missing-translation")}
                  </div>
                )}
              </div>
            </HoverCardContent>
          </HoverCard>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 250,
    },
    {
      accessorKey: "club",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Club")}
          icon={<Building className="mr-2 h-4 w-4 text-emerald-500" />}
        />
      ),
      cell: ({ row }) => {
        const club = row.original.club;

        if (!club) {
          return (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                <Building className="w-4 h-4 text-gray-400" />
              </div>
              <span className="text-muted-foreground text-sm">
                {t("no-club")}
              </span>
            </div>
          );
        }

        const primaryName =
          lang === "ar" ? club.arabicName || club.name : club.name;
        const secondaryName = lang === "ar" ? club.name : club.arabicName;

        return (
          <HoverCard>
            <HoverCardTrigger asChild>
              <div className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <AvatarCard
                    imgUrl={club.logo}
                    name={primaryName}
                    description={secondaryName}
                  />
                  {club.logo && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
              </div>
            </HoverCardTrigger>
            <HoverCardContent className="w-80" side="right">
              <div className="space-y-3">
                <h4 className="font-semibold text-lg">{t("club-details")}</h4>

                <div className="space-y-2">
                  <div className="grid grid-cols-1 gap-2">
                    <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100">
                      <div className="text-xs text-emerald-600 font-medium mb-1">
                        {t("english-name")}
                      </div>
                      <div className="font-medium text-gray-900">
                        {club.name || t("not-available")}
                      </div>
                    </div>

                    <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                      <div className="text-xs text-orange-600 font-medium mb-1">
                        {t("arabic-name")}
                      </div>
                      <div className="font-medium text-gray-900" dir="rtl">
                        {club.arabicName || t("not-available")}
                      </div>
                    </div>
                  </div>
                </div>

                {!secondaryName && (
                  <div className="text-xs text-amber-600 bg-amber-50 p-2 rounded border border-amber-200">
                    {t("missing-translation")}
                  </div>
                )}
              </div>
            </HoverCardContent>
          </HoverCard>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 180,
    },
    {
      accessorKey: "sport",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Sport")}
          icon={<Trophy className="mr-2 h-4 w-4 text-amber-500" />}
        />
      ),
      cell: ({ row }) => {
        const sport = row.original.sport;

        if (!sport) {
          return (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                <Trophy className="w-4 h-4 text-gray-400" />
              </div>
              <span className="text-muted-foreground text-sm">
                {t("no-sport")}
              </span>
            </div>
          );
        }

        const primaryName =
          lang === "ar" ? sport.arabicName || sport.name : sport.name;
        const secondaryName = lang === "ar" ? sport.name : sport.arabicName;

        return (
          <HoverCard>
            <HoverCardTrigger asChild>
              <div className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <AvatarCard
                    imgUrl={sport.logo}
                    name={primaryName}
                    description={secondaryName}
                  />
                  {sport.logo && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-amber-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
              </div>
            </HoverCardTrigger>
            <HoverCardContent className="w-80" side="right">
              <div className="space-y-3">
                <h4 className="font-semibold text-lg">{t("sport-details")}</h4>

                <div className="space-y-2">
                  <div className="grid grid-cols-1 gap-2">
                    <div className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                      <div className="text-xs text-amber-600 font-medium mb-1">
                        {t("english-name")}
                      </div>
                      <div className="font-medium text-gray-900">
                        {sport.name || t("not-available")}
                      </div>
                    </div>

                    <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                      <div className="text-xs text-orange-600 font-medium mb-1">
                        {t("arabic-name")}
                      </div>
                      <div className="font-medium text-gray-900" dir="rtl">
                        {sport.arabicName || t("not-available")}
                      </div>
                    </div>
                  </div>
                </div>

                {!secondaryName && (
                  <div className="text-xs text-amber-600 bg-amber-50 p-2 rounded border border-amber-200">
                    {t("missing-translation")}
                  </div>
                )}
              </div>
            </HoverCardContent>
          </HoverCard>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 150,
    },
    {
      accessorKey: "subscription",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Subscription")}
          icon={<Calendar className="mr-2 h-4 w-4 text-indigo-500" />}
        />
      ),
      cell: ({ row }) => {
        const { subscriptionStart, subscriptionEnd } = row.original;

        if (!subscriptionStart || !subscriptionEnd) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-subscription")}
            </span>
          );
        }

        // Calculate subscription progress
        const startDate = new Date(subscriptionStart);
        const endDate = new Date(subscriptionEnd);
        const today = new Date();

        const totalDays = Math.max(
          1,
          (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        const daysElapsed = Math.max(
          0,
          Math.min(
            totalDays,
            (today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
          )
        );
        const progressPercentage = Math.round((daysElapsed / totalDays) * 100);

        // Determine status
        let status = "active";
        let statusColor = "bg-green-100 text-green-700 border-green-200";

        if (today > endDate) {
          status = "expired";
          statusColor = "bg-red-100 text-red-700 border-red-200";
        } else if (today < startDate) {
          status = "upcoming";
          statusColor = "bg-blue-100 text-blue-700 border-blue-200";
        } else if (progressPercentage > 80) {
          status = "ending-soon";
          statusColor = "bg-amber-100 text-amber-700 border-amber-200";
        }

        return (
          <HoverCard>
            <HoverCardTrigger asChild>
              <div className="flex flex-col gap-1.5 cursor-pointer w-[180px]">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={statusColor}>
                    {t(status)}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {progressPercentage}%
                  </span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
              <div className="space-y-3">
                <h4 className="font-medium">{t("subscription-details")}</h4>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-xs text-muted-foreground mb-1">
                      {t("start-date")}
                    </div>
                    <div className="font-medium">
                      {formatDate(subscriptionStart, "DD MMM, YYYY", lang)}
                    </div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-xs text-muted-foreground mb-1">
                      {t("end-date")}
                    </div>
                    <div className="font-medium">
                      {formatDate(subscriptionEnd, "DD MMM, YYYY", lang)}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span>{t("subscription-progress")}</span>
                    <span className="font-medium">{progressPercentage}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2.5" />

                  <div className="flex justify-between text-xs text-muted-foreground pt-1">
                    <span>
                      {formatDate(subscriptionStart, "DD/MM/YYYY", lang)}
                    </span>
                    <span>
                      {formatDate(subscriptionEnd, "DD/MM/YYYY", lang)}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Badge
                    variant="outline"
                    className={`${statusColor} px-3 py-1`}
                  >
                    {t(status)}
                  </Badge>
                  {status === "ending-soon" && (
                    <p className="text-xs text-muted-foreground mt-2">
                      {t("subscription-ending-soon-message")}
                    </p>
                  )}
                  {status === "expired" && (
                    <p className="text-xs text-muted-foreground mt-2">
                      {t("subscription-expired-message")}
                    </p>
                  )}
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 180,
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("createdAt")}
          icon={<Calendar className="mr-2 h-4 w-4" />}
        />
      ),
      cell: ({ cell }) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>
            {formatDate(cell.getValue() as Date, "DD MMM, YYYY", lang)}
          </span>
        </div>
      ),
      enableSorting: true,
      enableHiding: true,
    },
    {
      id: "actions",
      cell: function Cell({ row }) {
        const [userPermissions] = useAtom(usersPermissions);
        const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
        const [showUpdateSheet, setShowUpdateSheet] = React.useState(false);
        const { data: session } = useSession();
        const router = useRouter();
        return (
          <>
            <DeleteDialog
              open={showDeleteDialog}
              onOpenChange={setShowDeleteDialog}
              records={[row.original]}
              showTrigger={false}
              onSuccess={() => row.toggleSelected(false)}
              lang={lang}
              handleOnDelete={deleteTeam}
            />

            <TeamFormWrapper
              title={"form-update-team-title"}
              description={"form-team-description"}
              triggerLabel="form-update-team"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <div className="flex justify-end">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    aria-label="Open menu"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 p-0 data-[state=open]:bg-muted"
                  >
                    <DotsHorizontalIcon
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[180px]">
                  <DropdownMenuItem
                    onClick={() => {
                      router.push(`/team/${row.original.id}`);
                    }}
                    className="flex items-center cursor-pointer hover:bg-gray-50"
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    {t("table-view")}
                  </DropdownMenuItem>

                  {hasRequiredPermissions(userPermissions, [
                    PermissionsEnum.owners_permissions,
                  ]) && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onSelect={() => setShowUpdateSheet(true)}
                        className="flex items-center cursor-pointer hover:bg-gray-50"
                      >
                        <Edit className="mr-2 h-4 w-4" />
                        {t("table-edit")}
                      </DropdownMenuItem>
                    </>
                  )}

                  {hasRequiredPermissions(userPermissions, [
                    PermissionsEnum.owners_permissions,
                  ]) && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onSelect={() => setShowDeleteDialog(true)}
                        className="flex items-center text-red-600 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        {t("table-delete")}
                        <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </>
        );
      },
      enableSorting: false,
      enableHiding: false,
      size: 50,
    },
  ];
}
