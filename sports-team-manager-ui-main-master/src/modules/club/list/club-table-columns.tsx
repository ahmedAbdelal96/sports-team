"use client";

import { deleteClub } from "@/actions/club/delete-club";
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
import { Building, Calendar, Edit, Eye, Shield, Trash2 } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import * as React from "react";
import { ClubFormWrapper } from "../form/club-form-wrapper";
import { ClubDetailsDialog } from "./club-details-dialog";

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
          icon={<Building className="mr-2 h-4 w-4 text-violet-500" />}
        />
      ),
      cell: ({ row }) => {
        const { name, arabicName, logo } = row.original;

        return (
          <div className="flex items-center gap-3">
            {logo ? (
              <div className="relative h-8 w-8 rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src={logo}
                  alt={name}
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
            <div className="flex flex-col">
              <span className="font-medium">
                {lang === "en" ? name : arabicName}
              </span>
              <span className="text-xs text-muted-foreground">
                {lang === "en" ? arabicName : name}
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
      accessorKey: "teams",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Teams")}
          icon={<Shield className="mr-2 h-4 w-4 text-blue-500" />}
        />
      ),
      cell: ({ row }) => {
        const teams = row.original.teams || [];

        if (teams.length === 0) {
          return (
            <span className="text-muted-foreground text-sm">
              {t("no-teams")}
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
                    className="bg-blue-50 text-blue-700 border-blue-200 flex items-center gap-1.5"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    <span>{teams.length}</span>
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
                  <Building className="h-4 w-4 text-violet-500" />
                  {row.original.name}
                </h4>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Shield className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>
                      {teams.length} {t("teams")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="max-h-[320px] overflow-y-auto">
                <div className="grid grid-cols-1 gap-1 p-3">
                  {teams.map((team: any, index: number) => (
                    <div
                      key={team.id || index}
                      className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/60 transition-colors"
                    >
                      {team.logo ? (
                        <div className="relative h-8 w-8 rounded-md overflow-hidden flex-shrink-0">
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
                        <Shield className="h-5 w-5 text-blue-500" />
                      )}
                      <div className="flex flex-col">
                        <span className="font-medium text-sm">{team.name}</span>
                        {team.arabicName && (
                          <span className="text-xs text-muted-foreground font-arabic">
                            {team.arabicName}
                          </span>
                        )}
                      </div>
                      {team.sport && (
                        <Badge
                          variant="outline"
                          className="ml-auto bg-violet-50 text-violet-700 text-xs"
                        >
                          {team.sport.name}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        );
      },
      enableHiding: true,
      enableSorting: false,
      size: 100,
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

        return (
          <>
            <DeleteDialog
              open={showDeleteDialog}
              onOpenChange={setShowDeleteDialog}
              records={[row.original]}
              showTrigger={false}
              onSuccess={() => row.toggleSelected(false)}
              lang={lang}
              handleOnDelete={deleteClub}
            />

            <ClubFormWrapper
              title={"form-update-club-title"}
              description={"form-club-description"}
              triggerLabel="form-update-club"
              lang={lang}
              open={showUpdateSheet}
              onOpenChange={setShowUpdateSheet}
              record={row.original}
              showTrigger={false}
            />

            <ClubDetailsDialog
              club={row.original}
              lang={lang}
              open={showDetailsDialog}
              onOpenChange={setShowDetailsDialog}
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
                    PermissionsEnum.owners_permissions,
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
                    PermissionsEnum.owners_permissions,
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
