"use client";

import { deleteHall } from "@/actions/hall/delete-hall";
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
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { formatDate } from "@/utils/format-date";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { ColumnDef } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { Building, Calendar, Edit, Eye, MapPin, Trash2 } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import * as React from "react";
import { FaWarehouse } from "react-icons/fa6";
import { HallFormWrapper } from "../form/hall-form-wrapper";
import { HallDetailsDialog } from "./hall-details-dialog";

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
          icon={<FaWarehouse className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, location, images } = row.original;
        const imgSrc = images && images.length > 0 ? images[0] : undefined;

        return (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {imgSrc ? (
                <div className="relative h-8 w-8 rounded-md overflow-hidden">
                  <Image
                    src={imgSrc}
                    alt={name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted">
                  <FaWarehouse className="h-4 w-4 text-muted-foreground" />
                </div>
              )}
              <div>
                <div className="font-medium">{name}</div>
                {location && (
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {location}
                  </div>
                )}
              </div>
            </div>
          </div>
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
          icon={<Building className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const club = row.original.club;

        if (!club) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-club")}
            </span>
          );
        }

        return (
          <div className="flex items-center gap-2">
            {club.logo ? (
              <div className="relative h-6 w-6 rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src={club.logo}
                  alt={club.name}
                  fill
                  className="object-cover"
                  onError={() => {
                    console.log("Error loading club logo");
                  }}
                />
              </div>
            ) : (
              <Building className="h-5 w-5 text-violet-500" />
            )}
            <div>
              <div className="font-medium">{club.name}</div>
              {club.arabicName && (
                <div className="text-xs text-muted-foreground font-arabic">
                  {club.arabicName}
                </div>
              )}
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 200,
    },
    {
      accessorKey: "trainingSessions",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Training Sessions")}
          icon={<Calendar className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const trainingSessions = row.original.trainingSessions || [];

        if (trainingSessions.length === 0) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-training-sessions")}
            </span>
          );
        }

        return (
          <HoverCard>
            <HoverCardTrigger asChild>
              <div className="flex items-center gap-3 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <Badge
                    variant="outline"
                    className="bg-green-50 text-green-700 border-green-200 flex items-center gap-1.5"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{trainingSessions.length}</span>
                  </Badge>

                  <span className="text-xs text-muted-foreground">
                    {t("hover-for-details")}
                  </span>
                </div>
              </div>
            </HoverCardTrigger>
            <HoverCardContent className="w-[320px] p-0">
              <div className="p-3 border-b bg-muted/50">
                <h4 className="font-medium flex items-center gap-2 mb-2">
                  <FaWarehouse className="h-4 w-4 text-violet-500" />
                  {row.original.name}
                </h4>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>
                      {trainingSessions.length} {t("training-sessions")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="max-h-[320px] overflow-y-auto p-3 space-y-2">
                {trainingSessions
                  .slice(0, 5)
                  .map((session: any, index: number) => (
                    <div
                      key={session.id || index}
                      className="border rounded-lg p-2"
                    >
                      <div className="font-medium">
                        {session.team?.name || t("team-not-specified")}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {formatDate(session.startDate, "DD MMM, YYYY", lang)}{" "}
                        {formatDate(session.startDate, "hh:mm A", lang)} -{" "}
                        {formatDate(session.endDate, "hh:mm A", lang)}
                      </div>
                    </div>
                  ))}
                {trainingSessions.length > 5 && (
                  <div className="text-center text-sm text-muted-foreground">
                    + {trainingSessions.length - 5} {t("more-sessions")}
                  </div>
                )}
              </div>
            </HoverCardContent>
          </HoverCard>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 150,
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
        const [showDetailsDialog, setShowDetailsDialog] = React.useState(false);
        const { data: session } = useSession();
        const [clubs, setClubs] = React.useState<
          { id: string; name: string }[]
        >([]);

        // TODO: Fetch clubs when update form opens
        // React.useEffect(() => {
        //   if (showUpdateSheet) {
        //     async function fetchClubs() {
        //       // Fetch clubs for the form
        //       const clubsData = await fetchClubsList();
        //       if (clubsData.status) {
        //         setClubs(clubsData.data.map(club => ({ id: club.id, name: club.name })));
        //       }
        //     }
        //     fetchClubs();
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
              handleOnDelete={deleteHall}
            />

            <HallFormWrapper
              title={"form-update-hall-title"}
              description={"form-hall-description"}
              triggerLabel="form-update-hall"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <HallDetailsDialog
              hall={row.original}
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
                    PermissionsEnum.edit_halls,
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
                    PermissionsEnum.delete_halls,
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
