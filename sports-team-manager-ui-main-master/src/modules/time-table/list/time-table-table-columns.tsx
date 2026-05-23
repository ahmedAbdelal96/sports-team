"use client";

import { deleteTimeTable } from "@/actions/time-table/delete-time-table";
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
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { formatDate } from "@/utils/format-date";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { ColumnDef } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { Calendar, Edit, Eye, FileText, Trash2, User } from "lucide-react";
import { useSession } from "next-auth/react";
import * as React from "react";
import { TimeTableFormWrapper } from "../form/time-table-form-wrapper";
import { TimeTableDetailsDialog } from "./time-table-details-dialog";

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
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Name")}
          icon={<Calendar className="mr-2 h-4 w-4 text-blue-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, description } = row.original;

        return (
          <div className="flex flex-col">
            <span className="font-medium">{name}</span>
            <span className="text-xs text-muted-foreground truncate max-w-[200px]">
              {description}
            </span>
          </div>
        );
      },
      enableHiding: false,
      enableSorting: true,
    },
    {
      accessorKey: "season",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Season")}
        />
      ),
      cell: ({ row }) => {
        const { season } = row.original;
        return <span className="font-medium">{season.name}</span>;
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
      accessorKey: "startDate",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Start Date")}
          icon={<Calendar className="mr-2 h-4 w-4 text-green-500" />}
        />
      ),
      cell: ({ row }) => {
        const { startDate } = row.original;

        return (
          <span className="font-medium">
            {formatDate(startDate, "DD MMM YYYY", lang)}
          </span>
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
      accessorKey: "dates",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Date")}
          icon={<Calendar className="mr-2 h-4 w-4 text-green-500" />}
        />
      ),
      cell: ({ row }) => {
        const { createdAt, updatedAt } = row.original;

        return (
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-xs">
              <span>{formatDate(createdAt, "DD MMM, YYYY", lang)}</span>
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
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
              handleOnDelete={deleteTimeTable}
            />

            <TimeTableFormWrapper
              title={"form-update-time-table-title"}
              description={"form-time-table-description"}
              triggerLabel="form-update-time-table"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <TimeTableDetailsDialog
              timeTable={row.original}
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
                  PermissionsEnum.edit_time_table,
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
                  PermissionsEnum.delete_time_table,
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
