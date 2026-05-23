"use client";

import { deleteCamp } from "@/actions/camp/delete-camp";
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
import { Calendar, Edit, Eye, MapPin, Tent, Trash2, Users } from "lucide-react";
import { useSession } from "next-auth/react";
import * as React from "react";
import { CampFormWrapper } from "../form/camp-form-wrapper";
import { CampDetailsDialog } from "./camp-details-dialog";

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
          icon={<Tent className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, arabicName, description } = row.original;
        const primaryName = lang === "ar" ? arabicName || name : name;
        const secondaryName = lang === "ar" ? name : arabicName;

        return (
          <div className="flex items-start gap-2 flex-col max-w-[300px]">
            <div className="font-medium truncate max-w-full">
              {primaryName || t("not-available")}
            </div>
            {secondaryName && (
              <div className="text-xs text-muted-foreground truncate max-w-full">
                {secondaryName}
              </div>
            )}
            {description && (
              <div className="text-xs text-muted-foreground truncate max-w-full">
                {description}
              </div>
            )}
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
          icon={<Users className="mr-2 h-4 w-4 text-blue-500" />}
        />
      ),
      cell: ({ row }) => {
        const { team } = row.original;

        return (
          <div className="flex items-center gap-2">
            {team?.logo && (
              <div className="h-8 w-8 rounded-full overflow-hidden">
                <img
                  src={team.logo}
                  alt={team.name}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="font-medium">{team?.name}</div>
          </div>
        );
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
          icon={<Calendar className="mr-2 h-4 w-4 text-emerald-500" />}
        />
      ),
      cell: ({ row }) => {
        const { season } = row.original;

        return (
          <div className="flex items-center">
            <Badge
              variant="outline"
              className="bg-emerald-50 text-emerald-700 border-emerald-200"
            >
              {season?.name}
            </Badge>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "location",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Location")}
          icon={<MapPin className="mr-2 h-4 w-4 text-red-500" />}
        />
      ),
      cell: ({ row }) => {
        const { location } = row.original;

        return (
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{location}</span>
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
          icon={<Calendar className="mr-2 h-4 w-4 text-orange-500" />}
        />
      ),
      cell: ({ row }) => {
        const { startDate, endDate } = row.original;

        return (
          <div className="flex flex-col space-y-1">
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground">
                {t("from")}:
              </span>
              <span>{formatDate(startDate, "DD MMM, YYYY", lang)}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground">{t("to")}:</span>
              <span>{formatDate(endDate, "DD MMM, YYYY", lang)}</span>
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "trainings",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Trainings")}
          icon={<Calendar className="mr-2 h-4 w-4 text-purple-500" />}
        />
      ),
      cell: ({ row }) => {
        const { campTrainings } = row.original;
        const count = campTrainings?.length || 0;

        return (
          <div className="flex items-center">
            <Badge
              variant="outline"
              className={`${
                count > 0
                  ? "bg-purple-50 text-purple-700 border-purple-200"
                  : "bg-gray-50 text-gray-700 border-gray-200"
              }`}
            >
              {count} {t("trainings")}
            </Badge>
          </div>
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
              handleOnDelete={deleteCamp}
            />
            <CampFormWrapper
              title={"form-update-camp-title"}
              description={"form-camp-description"}
              triggerLabel="form-update-camp"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />
            <CampDetailsDialog
              camp={row.original}
              open={showDetailsDialog}
              onOpenChange={setShowDetailsDialog}
              lang={lang}
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label="Open menu"
                  variant="ghost"
                  className="flex size-8 bg-white shadow-sm hover:bg-gray-50 
                  dark:bg-black p-0 data-[state=open]:bg-muted transition-all duration-200"
                >
                  <DotsHorizontalIcon className="size-4" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem
                  onSelect={() => setShowDetailsDialog(true)}
                  className="cursor-pointer hover:bg-gray-50"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  {t("table-view")}
                </DropdownMenuItem>
                {hasRequiredPermissions(userPermissions, [
                  PermissionsEnum.edit_camps,
                ]) && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={() => setShowUpdateSheet(true)}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      {t("table-edit")}
                    </DropdownMenuItem>
                  </>
                )}
                {hasRequiredPermissions(userPermissions, [
                  PermissionsEnum.delete_camps,
                ]) && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={() => setShowDeleteDialog(true)}
                      className="text-red-600 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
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
