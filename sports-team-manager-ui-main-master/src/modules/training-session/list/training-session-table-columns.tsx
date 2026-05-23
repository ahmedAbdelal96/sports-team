"use client";

import { deleteTrainingSession } from "@/actions/training-session/delete-training-session";
import { DataTableColumnHeader } from "@/components/shared/data-table/data-table-column-header";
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
import {
  Building,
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
import { FaListCheck } from "react-icons/fa6";
import { TrainingSessionFormWrapper } from "../form/training-session-form-wrapper";
import { TrainingSessionDetailsDialog } from "./training-session-details-dialog";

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
          icon={<FaListCheck className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, status, description } = row.original;

        return (
          <div className="flex items-center gap-3">
            <div className="mr-2">
              <FaListCheck className="h-5 w-5 text-violet-500" />
            </div>
            <div>
              <div className="font-medium flex items-center gap-2">
                {name || t("training-session")}
              </div>
              {description && (
                <div className="text-xs text-muted-foreground truncate max-w-[300px]">
                  {t(description)}
                </div>
              )}
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 300,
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
      size: 200,
    },
    {
      accessorKey: "startDate",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Date & Time")}
          icon={<Calendar className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const { startDate, endDate } = row.original;

        const start = new Date(startDate);
        const end = new Date(endDate);
        const diff = end.getTime() - start.getTime();
        const minutes = Math.floor(diff / 1000 / 60);
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;

        const duration =
          hours > 0
            ? `${hours}h ${remainingMinutes > 0 ? `${remainingMinutes}m` : ""}`
            : `${minutes}m`;

        return (
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">
                {formatDate(startDate, "DD MMM, YYYY", lang)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                {formatDate(startDate, "hh:mm A", lang)} -{" "}
                {formatDate(endDate, "hh:mm A", lang)}
                <span className="text-xs text-muted-foreground ml-2">
                  ({duration})
                </span>
              </span>
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
      size: 200,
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
      size: 180,
    },
    {
      accessorKey: "hall",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Hall")}
          icon={<Building className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const hall = row.original.hall;

        if (!hall) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-hall")}
            </span>
          );
        }

        return (
          <div className="flex flex-col">
            <div className="font-medium">{hall.name}</div>
            {hall.location && (
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {hall.location}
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
      id: "actions",
      cell: function Cell({ row }) {
        const [userPermissions] = useAtom(usersPermissions);
        const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
        const [showUpdateSheet, setShowUpdateSheet] = React.useState(false);
        const [showDetailsDialog, setShowDetailsDialog] = React.useState(false);
        const { data: session } = useSession();
        const [halls, setHalls] = React.useState<
          { id: string; name: string }[]
        >([]);
        const [teams, setTeams] = React.useState<
          { id: string; name: string }[]
        >([]);

        // TODO: Fetch halls and teams when update form opens
        // React.useEffect(() => {
        //   if (showUpdateSheet) {
        //     async function fetchData() {
        //       // Fetch halls for the form
        //       const hallsData = await fetchHallsList();
        //       if (hallsData.status) {
        //         setHalls(hallsData.data.map(hall => ({ id: hall.id, name: hall.name })));
        //       }
        //
        //       // Fetch teams for the form
        //       const teamsData = await fetchTeamsList();
        //       if (teamsData.status) {
        //         setTeams(teamsData.data.map(team => ({ id: team.id, name: team.name })));
        //       }
        //     }
        //     fetchData();
        //   }
        // }, [showUpdateSheet]);

        return (
          <>
            <DeleteDialog
              open={showDeleteDialog}
              onOpenChange={setShowDeleteDialog}
              records={[row.original]}
              showTrigger={false}
              onSuccess={() => row.toggleSelected(false)}
              lang={lang}
              handleOnDelete={deleteTrainingSession}
            />

            <TrainingSessionFormWrapper
              title={"form-update-training-session-title"}
              description={"form-training-session-description"}
              triggerLabel="form-update-training-session"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <TrainingSessionDetailsDialog
              trainingSession={row.original}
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
                    PermissionsEnum.edit_training_sessions,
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
                    PermissionsEnum.delete_training_sessions,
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
