"use client";

import { deleteUser } from "@/actions/user/delete-user";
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
import { routes } from "@/config/routes";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import {
  CheckCircledIcon,
  CircleIcon,
  CrossCircledIcon,
  DotsHorizontalIcon,
} from "@radix-ui/react-icons";
import type { ColumnDef } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import Link from "next/link";
import * as React from "react";
import {
  FaBuilding,
  FaCheckCircle,
  FaFemale,
  FaIdCard,
  FaMale,
  FaPhone,
  FaUserAlt,
  FaUsers,
} from "react-icons/fa";
import { UserFormWrapper } from "../form/user-form-wrapper";

type Status = "Active" | "Inactive";
type Gender = "MALE" | "FEMALE";

export function getStatusIcon(status: Status) {
  const statusIcons = {
    Active: CheckCircledIcon,
    Inactive: CrossCircledIcon,
  };
  return statusIcons[status] || CircleIcon;
}

export function getStatusColor(status: Status) {
  const statusColors = {
    Active:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800",
    Inactive:
      "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950 dark:text-rose-400 dark:border-rose-800",
  };
  return (
    statusColors[status] ||
    "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
  );
}

export function getGenderIcon(gender: Gender) {
  const GenderIcons = {
    MALE: FaMale,
    FEMALE: FaFemale,
  };
  return GenderIcons[gender] || CircleIcon;
}

export function getGenderColor(gender: Gender) {
  const genderColors = {
    MALE: "text-sky-600 dark:text-sky-400",
    FEMALE: "text-pink-600 dark:text-pink-400",
  };
  return genderColors[gender] || "";
}

export function getRoleColor(role: string) {
  const roleColors: Record<string, string> = {
    admin:
      "bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-800",
    manager:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-400 dark:border-blue-800",
    coach:
      "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400 dark:border-green-800",
    player:
      "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-400 dark:border-purple-800",
    parent:
      "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-400 dark:border-orange-800",
  };
  return (
    roleColors[role?.toLowerCase()] ||
    "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
  );
}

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
        const { name, arabicName, avatar, emailVerified } = row.original;
        const primaryName = lang === "ar" ? arabicName || name : name;
        const secondaryName = lang === "ar" ? name : arabicName;

        return (
          <div className="flex items-center gap-3">
            <div className="relative">
              <AvatarCard
                imgUrl={avatar}
                name={primaryName}
                description={secondaryName}
              />
              {emailVerified && (
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border border-white"></div>
              )}
              {!emailVerified && (
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-gray-400 rounded-full border border-white"></div>
              )}
            </div>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "civilNumber",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Civil Number")}
          icon={<FaIdCard className="mx-2 h-4 w-4 text-amber-500" />}
        />
      ),
      cell: ({ row }) => {
        const civilNumber = row.getValue("civilNumber") as string;

        return (
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm px-2 py-1 bg-gray-50 rounded border text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              {civilNumber}
            </span>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: true,
    },
    {
      accessorKey: "phone",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Phone")}
          icon={<FaPhone className="mx-2 h-4 w-4 text-emerald-500" />}
        />
      ),
      cell: ({ row }) => {
        const phone = row.original.phone;

        return (
          <div className="flex items-center gap-2">
            {phone ? (
              <span className="font-mono text-sm px-2 py-1 bg-gray-50 rounded border text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                {phone}
              </span>
            ) : (
              <span className="text-gray-400 text-sm italic">{t("N/A")}</span>
            )}
          </div>
        );
      },
      enableSorting: false,
      enableHiding: true,
    },
    {
      accessorKey: "role",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Role")}
          icon={<FaUserAlt className="mx-2 h-4 w-4 text-indigo-500" />}
        />
      ),
      cell: ({ row }) => {
        const { role } = row.original;

        return (
          <div className="flex justify-start items-center">
            <Badge variant="outline" className="px-2 py-1">
              {t(role.name)}
            </Badge>
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
      enableColumnFilter: false,
    },
    {
      accessorKey: "gender",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Gender")}
          icon={
            <div className="mx-2 h-4 w-4 flex items-center justify-center">
              <FaMale className="h-3 w-3 text-sky-500 " />
              <FaFemale className="h-3 w-3 ml-0.5 text-pink-500" />
            </div>
          }
        />
      ),
      cell: ({ row }) => {
        const gender = row.getValue("gender") as Gender;
        const GenderIcon = getGenderIcon(gender);
        const genderColor = getGenderColor(gender);

        return (
          <div className="flex justify-start items-center">
            <Badge
              variant="outline"
              className={`px-3 py-1 ${
                gender === "MALE"
                  ? "bg-sky-50 border-sky-200 dark:bg-sky-950 dark:border-sky-800"
                  : "bg-pink-50 border-pink-200 dark:bg-pink-950 dark:border-pink-800"
              }`}
            >
              <GenderIcon className={`mx-2 h-4 w-4 ${genderColor}`} />
              <span className={`capitalize ${genderColor}`}>{t(gender)}</span>
            </Badge>
          </div>
        );
      },
      filterFn: (row, id, value) => {
        return Array.isArray(value) && value.includes(row.getValue(id));
      },
      enableSorting: false,
      enableHiding: true,
      enableColumnFilter: false,
    },
    {
      accessorKey: "affiliation",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Affiliation")}
          icon={
            <div className="mx-4 h-4 w-4 flex items-center justify-start">
              <FaBuilding className="h-3.5 w-3.5 text-blue-500" />
              <FaUsers className="h-3.5 w-3.5 mx-0.5 text-purple-500" />
            </div>
          }
        />
      ),
      cell: ({ row }) => {
        const teams = row.original.teams || [];

        if (teams.length === 0) {
          return (
            <span className="text-gray-400 text-sm italic">
              {t("no-affiliation")}
            </span>
          );
        }

        // Group teams by club
        const clubsMap = new Map();
        teams.forEach((team: any) => {
          if (team.club) {
            const clubId = team.club.id;
            if (!clubsMap.has(clubId)) {
              clubsMap.set(clubId, {
                club: team.club,
                teams: [team],
              });
            } else {
              clubsMap.get(clubId).teams.push(team);
            }
          }
        });

        const clubsWithTeams = Array.from(clubsMap.values());

        return (
          <div className="space-y-2 max-w-[200px]">
            {clubsWithTeams.map((item: any, index: number) => (
              <div key={index} className="text-sm">
                {/* Club */}
                <div className="font-medium text-blue-600 mb-1">
                  {lang === "ar"
                    ? item.club?.arabicName || item.club?.name
                    : item.club?.name}
                </div>

                {/* Teams */}
                <div className="text-xs text-gray-600 pl-2">
                  {item.teams.map((team: any, teamIndex: number) => (
                    <div key={teamIndex} className="truncate">
                      •{" "}
                      {lang === "ar" ? team.arabicName || team.name : team.name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      },
      enableHiding: true,
      enableSorting: false,
    },
    {
      accessorKey: "status",
      header: ({ column }) => (
        <DataTableColumnHeader
          lang={lang}
          column={column}
          title={t("Status")}
          icon={<FaCheckCircle className="mx-2 h-4 w-4 text-emerald-500" />}
        />
      ),
      cell: ({ row }) => {
        const tempPassword = row.original.tempPassword;
        const isActive = tempPassword === true;
        const status: Status = isActive ? "Active" : "Inactive";
        const StatusIcon = getStatusIcon(status);

        return (
          <div className="flex items-center">
            <Badge
              variant="outline"
              className={`flex items-center gap-1.5 px-2.5 py-0.5 ${getStatusColor(
                status
              )}`}
            >
              <StatusIcon className="h-3.5 w-3.5" />
              <span>{t(status)}</span>
            </Badge>
          </div>
        );
      },
      enableSorting: true,
      enableHiding: true,
      filterFn: (row, id, value) => {
        return (
          Array.isArray(value) && value.includes(!!row.original.emailVerified)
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
              handleOnDelete={deleteUser}
            />
            <UserFormWrapper
              title={"form-update-user-title"}
              description={"form-user-description"}
              triggerLabel="form-update-user"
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
                  className="flex size-8 bg-white shadow-sm hover:bg-gray-50 
                  dark:bg-black  p-0 data-[state=open]:bg-muted transition-all duration-200"
                >
                  <DotsHorizontalIcon className="size-4" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <>
                  <Link href={routes.user.details(row.original.id)}>
                    <DropdownMenuItem className="cursor-pointer hover:bg-gray-50">
                      {t("table-show")}
                    </DropdownMenuItem>
                  </Link>
                </>
                {hasRequiredPermissions(userPermissions, [
                  PermissionsEnum.edit_users,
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
                  PermissionsEnum.delete_users,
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
