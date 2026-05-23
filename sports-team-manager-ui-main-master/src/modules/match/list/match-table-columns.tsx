"use client";

import { deleteMatch } from "@/actions/match/delete-match";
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
import { cn } from "@/utils/class-names";
import { formatDate } from "@/utils/format-date";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { ColumnDef } from "@tanstack/react-table";
import { useAtom } from "jotai";
import {
  Calendar,
  Clock,
  Edit,
  Eye,
  MapPin,
  Trash2,
  Trophy,
  User,
} from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import * as React from "react";
import { FaFutbol } from "react-icons/fa6";
import { MatchFormWrapper } from "../form/match-form-wrapper";
import { MatchDetailsDialog } from "./match-details-dialog";

// Helper function to get display name with fallback
const getDisplayName = (item: any, lang: string) => {
  if (!item) return "";

  if (lang === "ar") {
    return item.nameAr || item.name || "";
  }
  return item.name || item.nameAr || "";
};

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
          title={t("Match")}
          icon={<FaFutbol className="mr-2 h-4 w-4 text-green-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, arabicName, score, opponent } = row.original;
        const hasScore = !!score;
        const primaryName = lang === "ar" ? arabicName || name : name;
        const secondaryName = lang === "ar" ? name : arabicName;

        return (
          <div className="flex items-center gap-3">
            <div className="mr-2">
              <FaFutbol className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <div className="font-medium flex items-center gap-2">
                {primaryName || t("not-available")}
                {hasScore && (
                  <Badge
                    variant="outline"
                    className={cn(
                      "border",
                      row.original.resultType === "WIN" &&
                        "bg-green-50 text-green-700 border-green-200",
                      row.original.resultType === "LOSE" &&
                        "bg-red-50 text-red-700 border-red-200",
                      row.original.resultType === "DRAW" &&
                        "bg-yellow-50 text-yellow-700 border-yellow-200"
                    )}
                  >
                    {score}
                  </Badge>
                )}
              </div>
              {secondaryName && (
                <div className="text-xs text-muted-foreground">
                  {secondaryName}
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
        const seasonName = getDisplayName(season, lang);
        return (
          <div className="text-xs text-muted-foreground">{seasonName}</div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "date",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Date")}
          icon={<Calendar className="mr-2 h-4 w-4 text-blue-500" />}
        />
      ),
      cell: ({ row }) => {
        const { date } = row.original;

        return (
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground flex" />
              <span>{formatDate(date, "DD MMM, YYYY", lang)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground flex" />
              <span>{formatDate(date, "HH:mm", lang)}</span>
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 180,
    },
    {
      accessorKey: "location",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Location")}
          icon={<MapPin className="mr-2 h-4 w-4 text-orange-500" />}
        />
      ),
      cell: ({ row }) => {
        const hall = row.original.hall;
        const hallName = getDisplayName(hall, lang);
        const location = hallName || "";

        return (
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{location}</span>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 180,
    },
    {
      accessorKey: "team",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Teams")}
          icon={<User className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const team = row.original.team;
        const opponent = row.original.opponent;

        if (!team) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-team")}
            </span>
          );
        }

        const teamName = getDisplayName(team, lang);
        const teamArabicName = team.arabicName;

        return (
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              {team.logo ? (
                <div className="relative h-5 w-5 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={team.logo}
                    alt={teamName}
                    fill
                    className="object-cover"
                    onError={() => {
                      console.log("Error loading team logo");
                    }}
                  />
                </div>
              ) : (
                <User className="h-4 w-4 text-violet-500" />
              )}
              <div className="flex flex-col">
                <div className="font-medium text-sm">{teamName}</div>
                {teamArabicName && teamArabicName !== teamName && (
                  <div className="text-xs text-muted-foreground">
                    {teamArabicName}
                  </div>
                )}
              </div>
            </div>
            {opponent && (
              <div className="text-xs text-muted-foreground ml-7">
                {t("vs")} {opponent}
              </div>
            )}
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 200,
    },
    {
      accessorKey: "league",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("League")}
          icon={<Trophy className="mr-2 h-4 w-4 text-amber-500" />}
        />
      ),
      cell: ({ row }) => {
        const league = row.original.league;

        if (!league) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-league")}
            </span>
          );
        }

        const leagueName = getDisplayName(league, lang);

        return (
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-500" />
            <span>{leagueName}</span>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 180,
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
              handleOnDelete={deleteMatch}
            />

            <MatchFormWrapper
              title={"form-update-match-title"}
              description={"form-match-description"}
              triggerLabel="form-update-match"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <MatchDetailsDialog
              match={row.original}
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
                    PermissionsEnum.edit_matches,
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
                    PermissionsEnum.delete_matches,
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
