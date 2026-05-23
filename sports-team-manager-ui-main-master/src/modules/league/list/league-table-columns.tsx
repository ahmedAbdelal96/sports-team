"use client";

import { deleteLeague } from "@/actions/league/delete-league";
import { DataTableColumnHeader } from "@/components/shared/data-table/data-table-column-header";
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
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { formatDate } from "@/utils/format-date";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { ColumnDef } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { Calendar, Clock, Edit, Eye, Trash2, Trophy, User } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import * as React from "react";
import { FaTrophy } from "react-icons/fa6";
import { LeagueFormWrapper } from "../form/league-form-wrapper";
import { LeagueDetailsDialog } from "./league-details-dialog";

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
          icon={<FaTrophy className="mr-2 h-4 w-4 text-amber-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, location } = row.original;

        const isActive = (() => {
          const now = new Date();
          const start = new Date(row.original.startDate);
          const end = new Date(row.original.endDate);
          return now >= start && now <= end;
        })();

        const isUpcoming = (() => {
          const now = new Date();
          const start = new Date(row.original.startDate);
          return now < start;
        })();

        const isCompleted = (() => {
          const now = new Date();
          const end = new Date(row.original.endDate);
          return now > end;
        })();

        const getStatusLabel = () => {
          if (isActive) return t("active");
          if (isUpcoming) return t("upcoming");
          if (isCompleted) return t("completed");
          return "";
        };

        const getStatusColor = () => {
          if (isActive) return "bg-green-50 text-green-700 border-green-200";
          if (isUpcoming) return "bg-blue-50 text-blue-700 border-blue-200";
          if (isCompleted) return "bg-gray-50 text-gray-700 border-gray-200";
          return "";
        };

        return (
          <div className="flex items-center gap-3">
            <div className="mr-2">
              <FaTrophy className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <div className="font-medium flex items-center gap-2">
                {name}
                <Badge variant="outline" className={`${getStatusColor()}`}>
                  {getStatusLabel()}
                </Badge>
                {location && (
                  <Badge
                    variant="outline"
                    className="bg-gray-50 text-gray-700 border-gray-200"
                  >
                    {t(location)}
                  </Badge>
                )}
              </div>
              {row.original.season && (
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Trophy className="h-3 w-3" />
                  {row.original.season.name}
                </div>
              )}
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 250,
    },
    {
      accessorKey: "season",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Season")}
          icon={<Calendar className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const season = row.original.season;
        return (
          <div className="text-xs text-muted-foreground flex justify-start mx-5">
            {season.name}
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "dates",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Dates")}
          icon={<Calendar className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const { startDate, endDate } = row.original;

        const start = new Date(startDate);
        const end = new Date(endDate);
        const diff = end.getTime() - start.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const weeks = Math.floor(days / 7);

        const duration =
          weeks > 0
            ? `${weeks} ${weeks === 1 ? t("week") : t("weeks")}${
                days % 7 > 0
                  ? ` ${days % 7} ${days % 7 === 1 ? t("day") : t("days")}`
                  : ""
              }`
            : `${days} ${days === 1 ? t("day") : t("days")}`;

        return (
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                {formatDate(startDate, "DD MMM, YYYY", lang)} -{" "}
                {formatDate(endDate, "DD MMM, YYYY", lang)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{duration}</span>
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 250,
    },
    {
      accessorKey: "team",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Team")}
          icon={<User className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const team = row.original.team;

        if (!team) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-team")}
            </span>
          );
        }

        return (
          <div className="flex items-center gap-2">
            {team.logo ? (
              <div className="relative h-6 w-6 rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src={team.logo}
                  alt={team.name}
                  fill
                  className="object-cover"
                  onError={() => {
                    console.log("Error loading team logo");
                  }}
                />
              </div>
            ) : (
              <User className="h-5 w-5 text-violet-500" />
            )}
            <div className="font-medium">{team.name}</div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 200,
    },
    {
      accessorKey: "matches",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Matches")}
          icon={<Calendar className="mr-2 h-4 w-4 text-blue-500" />}
        />
      ),
      cell: ({ row }) => {
        const matches = row.original.matches || [];

        if (matches.length === 0) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-matches")}
            </span>
          );
        }

        return (
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200 flex items-center gap-1.5"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>{matches.length}</span>
          </Badge>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 120,
    },
    {
      id: "actions",
      cell: function Cell({ row }) {
        const [userPermissions] = useAtom(usersPermissions);
        const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
        const [showUpdateSheet, setShowUpdateSheet] = React.useState(false);
        const [showDetailsDialog, setShowDetailsDialog] = React.useState(false);
        const { data: session } = useSession();

        return (
          <>
            <DeleteDialog
              open={showDeleteDialog}
              onOpenChange={setShowDeleteDialog}
              records={[row.original]}
              showTrigger={false}
              onSuccess={() => row.toggleSelected(false)}
              lang={lang}
              handleOnDelete={deleteLeague}
            />

            <LeagueFormWrapper
              title={"form-update-league-title"}
              description={"form-league-description"}
              triggerLabel="form-update-league"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <LeagueDetailsDialog
              league={row.original}
              open={showDetailsDialog}
              onOpenChange={setShowDetailsDialog}
              lang={lang}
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
                    onSelect={() => setShowDetailsDialog(true)}
                    className="flex items-center cursor-pointer hover:bg-gray-50"
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    {t("table-view")}
                  </DropdownMenuItem>

                  {hasRequiredPermissions(userPermissions, [
                    PermissionsEnum.edit_leagues,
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
                    PermissionsEnum.delete_leagues,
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
