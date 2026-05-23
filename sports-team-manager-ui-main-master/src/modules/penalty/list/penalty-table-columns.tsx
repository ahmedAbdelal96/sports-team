"use client";

import { deletePenalty } from "@/actions/penalty/delete-penalty";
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
import { PenaltyType } from "@/data/PenaltyType.enum";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { formatDate } from "@/utils/format-date";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { ColumnDef } from "@tanstack/react-table";
import { useAtom } from "jotai";
import {
  AlertTriangle,
  Calendar,
  Clock3,
  DollarSign,
  Edit,
  Eye,
  Gavel,
  MapPin,
  Trash2,
  User,
} from "lucide-react";
import { useSession } from "next-auth/react";
import * as React from "react";
import { PenaltyFormWrapper } from "../form/penalty-form-wrapper";
import { PenaltyDetailsDialog } from "./penalty-details-dialog";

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
      accessorKey: "reason",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Reason")}
          icon={<Gavel className="mr-2 h-4 w-4 text-red-500" />}
        />
      ),
      cell: ({ row }) => {
        const { reason, penaltyType } = row.original;

        // Get the appropriate icon for the penalty type
        const getPenaltyTypeIcon = () => {
          switch (penaltyType) {
            case PenaltyType.SUSPENSIONS:
              return <Clock3 className="h-4 w-4 text-red-500" />;
            case PenaltyType.WARNING:
              return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
            case PenaltyType.FINES:
              return <DollarSign className="h-4 w-4 text-blue-500" />;
            default:
              return <Gavel className="h-4 w-4 text-gray-500" />;
          }
        };

        // Get badge style based on penalty type
        const getPenaltyTypeColor = () => {
          switch (penaltyType) {
            case PenaltyType.SUSPENSIONS:
              return "bg-red-50 text-red-700 border-red-200";
            case PenaltyType.WARNING:
              return "bg-yellow-50 text-yellow-700 border-yellow-200";
            case PenaltyType.FINES:
              return "bg-blue-50 text-blue-700 border-blue-200";
            default:
              return "bg-gray-50 text-gray-700 border-gray-200";
          }
        };

        return (
          <div className="flex items-center gap-3">
            <div className="mr-2">{getPenaltyTypeIcon()}</div>
            <div>
              <div className="font-medium flex items-center gap-2">
                {reason}
              </div>
              {row.original.user && (
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {row.original.user.firstName} {row.original.user.lastName}
                </div>
              )}
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "penaltyDetails",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Details")}
          icon={<AlertTriangle className="mr-2 h-4 w-4 text-yellow-500" />}
        />
      ),
      cell: ({ row }) => {
        const { penaltyType, fromDate, toDate, fineAmount } = row.original;

        if (penaltyType === PenaltyType.SUSPENSIONS) {
          return (
            <div className="flex flex-col items-start">
              <Badge className="bg-red-50 text-red-700 border-red-200 mb-1">
                <Clock3 className="mr-1 h-3 w-3" />
                {t("suspension")}
              </Badge>
              <div className="text-xs text-muted-foreground">
                {fromDate && toDate
                  ? `${formatDate(
                      fromDate,
                      "DD MMM, YYYY",
                      lang,
                    )} - ${formatDate(toDate, "DD MMM, YYYY", lang)}`
                  : t("no-details")}
              </div>
            </div>
          );
        }

        if (penaltyType === PenaltyType.FINES && fineAmount) {
          return (
            <div className="flex flex-col items-start">
              <Badge className="bg-blue-50 text-blue-700 border-blue-200">
                <DollarSign className="mr-1 h-3 w-3" />
                {fineAmount}
              </Badge>
            </div>
          );
        }

        if (penaltyType === PenaltyType.WARNING) {
          return (
            <div className="flex flex-col items-start">
              <Badge className="bg-yellow-50 text-yellow-700 border-yellow-200">
                <AlertTriangle className="mr-1 h-3 w-3" />
                {t("warning")}
              </Badge>
            </div>
          );
        }

        return (
          <span className="text-muted-foreground text-sm">
            {t("no-details")}
          </span>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 180,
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
        const { season } = row.original;
        return (
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-50">
              <Calendar className="h-3 w-3 text-violet-600" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-900">
                {season.name}
              </span>
              <span className="text-xs text-gray-500">
                {season.startDate && season.endDate
                  ? `${formatDate(
                      season.startDate,
                      "YYYY",
                      lang,
                    )} - ${formatDate(season.endDate, "YYYY", lang)}`
                  : t("active-season")}
              </span>
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 250,
    },
    {
      accessorKey: "resolutionDate",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Resolution Date")}
          icon={<Calendar className="mr-2 h-4 w-4 text-blue-500" />}
        />
      ),
      cell: ({ row }) => {
        const { resolutionDate } = row.original;

        return (
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{formatDate(resolutionDate, "DD MMM, YYYY", lang)}</span>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 180,
    },
    {
      accessorKey: "playground",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Playground")}
          icon={<MapPin className="mr-2 h-4 w-4 text-green-500" />}
        />
      ),
      cell: ({ row }) => {
        const { playground } = row.original;

        return (
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{playground}</span>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 150,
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
            <User className="h-4 w-4 text-violet-500" />
            <div className="font-medium">{team.name}</div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 150,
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
              handleOnDelete={deletePenalty}
            />

            <PenaltyFormWrapper
              title={"form-update-penalty-title"}
              description={"form-penalty-description"}
              triggerLabel="form-update-penalty"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <PenaltyDetailsDialog
              penalty={row.original}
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
                    onSelect={() => {
                      if (!row.original?.id) {
                        return;
                      }
                      setShowDetailsDialog(true);
                    }}
                    className="flex items-center cursor-pointer hover:bg-gray-50"
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    {t("table-view")}
                  </DropdownMenuItem>

                  {hasRequiredPermissions(userPermissions, [
                    PermissionsEnum.edit_penalties,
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
                    PermissionsEnum.delete_penalties,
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
