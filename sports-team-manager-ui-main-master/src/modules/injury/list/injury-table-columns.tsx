"use client";

import { deleteInjury } from "@/actions/injury/delete-injury";
import { DataTableColumnHeader } from "@/components/shared/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { InjuryTypes } from "@/data/injury-types";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { formatDate } from "@/utils/format-date";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { ColumnDef } from "@tanstack/react-table";
import { useAtom } from "jotai";
import {
  Calendar,
  Clock,
  DollarSign,
  Edit,
  Eye,
  FileText,
  Heart,
  Trash2,
  User,
} from "lucide-react";
import { useSession } from "next-auth/react";
import * as React from "react";
import { InjuryFormWrapper } from "../form/injury-form-wrapper";
import { InjuryDetailsDialog } from "./injury-details-dialog";

export function getColumns(t: any, lang: string): ColumnDef<any>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() ? "indeterminate" : false)
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
          className="translate-y-[2px]"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
          className="translate-y-[2px]"
        />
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
          icon={<Heart className="mr-2 h-4 w-4 text-red-500" />}
        />
      ),
      cell: ({ row }) => {
        const { reason, severity } = row.original;

        // Function to get badge color based on severity
        const getSeverityColor = () => {
          switch (severity) {
            case InjuryTypes.MINOR:
              return "bg-green-50 text-green-700 border-green-200";
            case InjuryTypes.MODERATE:
              return "bg-yellow-50 text-yellow-700 border-yellow-200";
            case InjuryTypes.SEVERE:
              return "bg-red-50 text-red-700 border-red-200";
            default:
              return "bg-gray-50 text-gray-700 border-gray-200";
          }
        };

        return (
          <div className="flex flex-col">
            <span className="font-medium">{reason || t("Not specified")}</span>
            <Badge
              variant="outline"
              className={`text-xs mt-1 w-fit ${getSeverityColor()}`}
            >
              {t(severity)}
            </Badge>
          </div>
        );
      },
      enableHiding: false,
      enableSorting: true,
    },
    {
      accessorKey: "user",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("User")}
          icon={<User className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const { user } = row.original;
        if (!user) return <span className="text-muted-foreground">-</span>;

        return (
          <div className="flex flex-col">
            <span className="font-medium">{user.name}</span>
            <span className="text-xs text-muted-foreground">{user.email}</span>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "team",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Team")}
          icon={<User className="mr-2 h-4 w-4 text-orange-500" />}
        />
      ),
      cell: ({ row }) => {
        const { team } = row.original;
        if (!team) return <span className="text-muted-foreground">-</span>;

        return <span className="font-medium">{team.name}</span>;
      },
      enableHiding: true,
      enableSorting: true,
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
        if (!season) return <span className="text-muted-foreground">-</span>;

        return (
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-50">
              <Calendar className="h-3 w-3 text-violet-600" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                {season.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {season.startDate && season.endDate
                  ? `${formatDate(
                      season.startDate,
                      "YYYY",
                      lang
                    )} - ${formatDate(season.endDate, "YYYY", lang)}`
                  : "Season period"}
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
      accessorKey: "dates",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Duration")}
          icon={<Calendar className="mr-2 h-4 w-4 text-green-500" />}
        />
      ),
      cell: ({ row }) => {
        const { fromDate, toDate, treatmentDuration } = row.original;

        return (
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-xs">
              <Calendar className="h-3 w-3 text-muted-foreground" />
              <span>
                {formatDate(fromDate, "DD MMM, YYYY", lang)} -{" "}
                {formatDate(toDate, "DD MMM, YYYY", lang)}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs mt-1">
              <Clock className="h-3 w-3 text-muted-foreground" />
              <span>{treatmentDuration}</span>
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
    },
    {
      accessorKey: "cost",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Cost")}
          icon={<DollarSign className="mr-2 h-4 w-4 text-blue-500" />}
        />
      ),
      cell: ({ row }) => {
        const { treatmentCost } = row.original;

        return (
          <div className="flex items-center gap-1 justify-center">
            <DollarSign className="h-3.5 w-3.5 text-blue-500" />
            <span className="font-medium">{treatmentCost}</span>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "documents",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Documents")}
          icon={<FileText className="mr-2 h-4 w-4 text-blue-500" />}
        />
      ),
      cell: ({ row }) => {
        const { documents } = row.original;

        if (!documents || documents.length === 0) {
          return <span className="text-muted-foreground">-</span>;
        }

        return (
          <Badge variant="secondary">
            <FileText className="mr-1 h-3 w-3" />
            {documents.length}
          </Badge>
        );
      },
      enableHiding: true,
      enableSorting: false,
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
              handleOnDelete={deleteInjury}
            />

            <InjuryFormWrapper
              title={"form-update-injury-title"}
              description={"form-injury-description"}
              triggerLabel="form-update-injury"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <InjuryDetailsDialog
              injury={row.original}
              open={showDetailsDialog}
              onOpenChange={setShowDetailsDialog}
              lang={lang}
            />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label="Open menu"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 p-0 data-[state=open]:bg-muted"
                >
                  <DotsHorizontalIcon className="h-4 w-4" aria-hidden="true" />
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
                  PermissionsEnum.edit_injuries,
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
                  PermissionsEnum.delete_injuries,
                ]) && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={() => setShowDeleteDialog(true)}
                      className="flex items-center cursor-pointer hover:bg-gray-50 text-destructive"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      {t("table-delete")}
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        );
      },
      enableSorting: false,
      enableHiding: false,
      size: 50,
    },
  ];
}
