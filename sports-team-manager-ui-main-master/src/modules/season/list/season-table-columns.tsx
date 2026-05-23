"use client";

import { deleteSeason } from "@/actions/season/delete-season";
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
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { formatDate } from "@/utils/format-date";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { ColumnDef } from "@tanstack/react-table";
import { differenceInDays } from "date-fns";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import * as React from "react";
import { FaCalendarAlt, FaCalendarCheck, FaUserAlt } from "react-icons/fa";
import { SeasonFormWrapper } from "../form/season-form-wrapper";

export function getColumns(t: any, lang: string): ColumnDef<any>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <div className="flex items-center">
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
            className="translate-y-0.5 mx-2"
          />
        </div>
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
          className="translate-y-0.5 mx-2"
        />
      ),
      enableSorting: false,
      enableHiding: false,
      size: 20,
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Name")}
          icon={<FaUserAlt className="mx-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, arabicName, avatar, status = "Active" } = row.original;

        return (
          <div className="flex items-center gap-2">
            <AvatarCard imgUrl={avatar} name={name} description={arabicName} />
          </div>
        );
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
          icon={<FaCalendarAlt className="mx-2 h-4 w-4 text-green-500" />}
        />
      ),
      cell: ({ row }) => {
        const startDate = row.original.startDate;

        return (
          <div className="flex items-center">
            <span className="ml-2 font-medium">
              {startDate
                ? formatDate(new Date(startDate), "DD MMMM YYYY", lang)
                : "-"}
            </span>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "endDate",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("End Date")}
          icon={<FaCalendarCheck className="mx-2 h-4 w-4 text-red-500" />}
        />
      ),
      cell: ({ row }) => {
        const endDate = row.original.endDate;

        return (
          <div className="flex items-center">
            <span className="ml-2 font-medium">
              {endDate
                ? formatDate(new Date(endDate), "DD MMMM YYYY", lang)
                : "-"}
            </span>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "duration",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Duration")}
        />
      ),
      cell: ({ row }) => {
        const startDate = row.original.startDate;
        const endDate = row.original.endDate;
        const duration = differenceInDays(endDate, startDate);
        return (
          <Badge variant="outline" className="ml-2">
            {duration} {t("days")}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      cell: function Cell({ row }) {
        const [userPermissions] = useAtom(usersPermissions);

        const [showDeleteTaskDialog, setShowDeleteTaskDialog] =
          React.useState(false);
        const [showUpdateTaskSheet, setShowUpdateTaskSheet] =
          React.useState(false);
        const { data: session } = useSession();

        return (
          <>
            <DeleteDialog
              open={showDeleteTaskDialog}
              onOpenChange={setShowDeleteTaskDialog}
              records={[row.original]}
              showTrigger={false}
              onSuccess={() => row.toggleSelected(false)}
              lang={lang}
              handleOnDelete={deleteSeason}
            />
            <SeasonFormWrapper
              title={"form-update-season-title"}
              description={"form-season-description"}
              triggerLabel="form-update-season"
              lang={lang}
              open={showUpdateTaskSheet}
              onOpenChange={setShowUpdateTaskSheet}
              record={row.original}
              showTrigger={false}
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label="Open menu"
                  variant="ghost"
                  className="flex size-8 shadow-sm"
                >
                  <DotsHorizontalIcon className="size-4" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {hasRequiredPermissions(userPermissions, [
                  PermissionsEnum.owners_permissions,
                ]) && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={() => setShowUpdateTaskSheet(true)}
                      className="cursor-pointer hover:bg-gray-50"
                    >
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
                      onSelect={() => setShowDeleteTaskDialog(true)}
                      className="text-red-600 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900"
                    >
                      {t("table-delete")}
                      <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        );
      },
      size: 40,
    },
  ];
}
