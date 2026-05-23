"use client";

import { deleteSeason } from "@/actions/season/delete-season";
import { useTranslation } from "@/app/i18n/client";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { type Table } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { SeasonFormWrapper } from "../form/season-form-wrapper";
interface TasksTableToolbarActionsProps {
  table: Table<any>;
  lang: string;
}

export function TasksTableToolbarActions({
  table,
  lang,
}: TasksTableToolbarActionsProps) {
  const { t } = useTranslation(lang, "table");
  const { data: session } = useSession();
  const [userPermissions] = useAtom(usersPermissions);
  const [open, onOpenChange] = useState(false);

  return (
    <div className="flex items-center gap-2">
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.owners_permissions,
      ]) && table.getFilteredSelectedRowModel().rows.length > 0 ? (
        <DeleteDialog
          lang={lang}
          records={table
            .getFilteredSelectedRowModel()
            .rows.map((row) => row.original)}
          onSuccess={() => table.toggleAllRowsSelected(false)}
          handleOnDelete={deleteSeason}
        />
      ) : null}
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.create_users,
      ]) && (
        <SeasonFormWrapper
          title={"form-create-season-title"}
          description={"form-season-description"}
          triggerLabel="form-new-season"
          lang={lang}
          open={open}
          onOpenChange={onOpenChange}
        />
      )}
    </div>
  );
}
