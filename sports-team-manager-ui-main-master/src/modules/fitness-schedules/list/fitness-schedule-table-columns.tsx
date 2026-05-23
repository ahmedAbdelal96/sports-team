"use client";

import { deleteFitnessSchedule } from "@/actions/fitness-schedule/delete-fitness-schedule";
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
import {
  Activity,
  Calendar,
  Clock,
  Edit,
  Eye,
  FileText,
  Trash2,
  Trophy,
  User,
} from "lucide-react";
import { useSession } from "next-auth/react";
import * as React from "react";
import { FitnessScheduleFormWrapper } from "../form/fitness-schedule-form-wrapper";
import { FitnessScheduleDetailsDialog } from "./fitness-schedule-details-dialog";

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
          icon={<Activity className="mr-2 h-4 w-4 text-blue-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, description } = row.original;
        return (
          <div className="flex flex-col">
            <span className="font-medium">{name}</span>
            <span className="text-xs text-muted-foreground line-clamp-1">
              {t(description)}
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
          icon={<Trophy className="mr-2 h-4 w-4 text-amber-500" />}
        />
      ),
      cell: ({ row }) => {
        const season = row.original.season;

        if (!season) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-season")}
            </span>
          );
        }

        return (
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-500" />
            <div>
              <div className="font-medium">{season.name}</div>
              {season.arabicName && (
                <div className="text-xs text-muted-foreground font-arabic">
                  {season.arabicName}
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
      accessorKey: "schedule",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Schedule")}
          icon={<Calendar className="mr-2 h-4 w-4 text-green-500" />}
        />
      ),
      cell: ({ row }) => {
        const { startDate, endDate, weekDays } = row.original;

        return (
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-xs">
              <Calendar className="h-3 w-3 text-muted-foreground" />
              <span>
                {formatDate(startDate, "DD MMMM YYYY", lang)} -{" "}
                {formatDate(endDate, "DD MMMM YYYY", lang)}
              </span>
            </div>
            {weekDays && weekDays.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1">
                {weekDays.map((day: string, index: number) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    <Clock className="mr-1 h-3 w-3" />
                    {t(day)}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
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
              handleOnDelete={deleteFitnessSchedule}
            />

            <FitnessScheduleFormWrapper
              title={"form-update-fitness-schedule-title"}
              description={"form-fitness-schedule-description"}
              triggerLabel="form-update-fitness-schedule"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <FitnessScheduleDetailsDialog
              fitnessSchedule={row.original}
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
                  PermissionsEnum.edit_fitness_schedule,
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
                  PermissionsEnum.delete_fitness_schedule,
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
