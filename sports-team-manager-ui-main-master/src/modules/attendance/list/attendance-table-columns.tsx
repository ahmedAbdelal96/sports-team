"use client";

import { DataTableColumnHeader } from "@/components/shared/data-table/data-table-column-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { routes } from "@/config/routes";
import { Attendance } from "@/types/attendance";
import { formatDate } from "@/utils/format-date";
import { ColumnDef } from "@tanstack/react-table";
import { TFunction } from "i18next";
import { Eye, MoreHorizontal, QrCode, Users } from "lucide-react";
import Link from "next/link";

export function getColumns(
  t: TFunction,
  lang: string
): ColumnDef<Attendance>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected()
              ? true
              : table.getIsSomePageRowsSelected()
              ? "indeterminate"
              : false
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
    },
    {
      accessorKey: "team",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("team")} lang={lang} />
      ),
      cell: ({ row }) => {
        const team = row.getValue("team") as Attendance["team"];
        const teamName =
          lang === "ar" ? team.arabicName || team.name : team.name;
        return (
          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={team.logo} alt={teamName} />
              <AvatarFallback>{teamName}</AvatarFallback>
            </Avatar>
            <span className="font-medium">{teamName}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "type",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("type")} lang={lang} />
      ),
      cell: ({ row }) => {
        const attendance = row.original;
        let type = "General";
        let variant: "default" | "secondary" | "destructive" | "outline" =
          "default";

        if (attendance.match) {
          type = "Match";
          variant = "destructive";
        } else if (attendance.trainingSession) {
          type = "Training";
          variant = "secondary";
        } else if (attendance.camp) {
          type = "Camp";
          variant = "outline";
        }

        return (
          <div className="flex items-center gap-2">
            <Badge variant={variant}>{t(type.toLowerCase())}</Badge>
            {attendance.date && (
              <span className="text-xs text-muted-foreground">
                {formatDate(attendance.date, "DD MMM, YYYY hh:mm a", lang)}
              </span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "event",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("event")} lang={lang} />
      ),
      cell: ({ row }) => {
        const attendance = row.original;
        let eventName = "-";

        if (attendance.match) {
          eventName = `${attendance.match.team?.name || t("tbd")} vs ${
            attendance.match.opponent || t("tbd")
          }`;
        } else if (attendance.trainingSession) {
          eventName = attendance.trainingSession.name;
        } else if (attendance.camp) {
          eventName = attendance.camp.name;
        } else if (attendance.attendanceLocation) {
          eventName = attendance.attendanceLocation;
        }

        return <span className="text-sm">{eventName}</span>;
      },
    },
    {
      accessorKey: "totalUsers",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={t("participants")}
          lang={lang}
        />
      ),
      cell: ({ row }) => {
        const attendance = row.original;
        const totalUsers = attendance.users?.length || 0;
        const presentUsers =
          attendance.users?.filter((user) => user.status === "PRESENT")
            .length || 0;

        return (
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">
              {presentUsers}/{totalUsers}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "season",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={t("season")}
          lang={lang}
        />
      ),
      cell: ({ row }) => {
        const season = row.getValue("season") as Attendance["season"];
        return season ? (
          <Badge variant="outline">{season.name}</Badge>
        ) : (
          <span className="text-muted-foreground">-</span>
        );
      },
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={t("created-at")}
          lang={lang}
        />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-sm text-muted-foreground">
            {formatDate(row.getValue("createdAt"), "DD MMM, YYYY", lang)}
          </div>
        );
      },
    },
    {
      id: "actions",
      header: () => <div className="text-right">{t("actions")}</div>,
      cell: ({ row }) => {
        const attendance = row.original;

        return (
          <div className="flex items-center justify-end space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label="Open menu"
                  variant="ghost"
                  className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
                >
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">{t("open-menu")}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[160px]">
                <DropdownMenuLabel>{t("actions")}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={routes.attendance.details(attendance.id)}>
                    <Eye className="mr-2 h-4 w-4" />
                    {t("view-details")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={routes.attendance.qrCodes(attendance.id)}>
                    <QrCode className="mr-2 h-4 w-4" />
                    {t("qr-codes")}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];
}
