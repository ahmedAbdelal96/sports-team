"use client";

import { deleteTimeTable } from "@/actions/time-table/delete-time-table";
import { useTranslation } from "@/app/i18n/client";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { TimeTableFormWrapper } from "../form/time-table-form-wrapper";

interface TimeTableToolbarActionsProps {
  table: any;
  lang: string;
}

export function TimeTableToolbarActions({
  table,
  lang,
}: TimeTableToolbarActionsProps) {
  const { t } = useTranslation(lang, "table");
  const { data: session } = useSession();
  const [userPermissions] = useAtom(usersPermissions);
  const [open, onOpenChange] = useState(false);

  return (
    <div className="flex items-center gap-2">
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.delete_time_table,
      ]) &&
        (table.getFilteredSelectedRowModel().rows.length > 0 ? (
          <DeleteDialog
            lang={lang}
            records={table
              .getFilteredSelectedRowModel()
              .rows.map((row: any) => row.original)}
            onSuccess={() => table.toggleAllRowsSelected(false)}
            handleOnDelete={deleteTimeTable}
          />
        ) : null)}
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.create_time_table,
      ]) && (
        <TimeTableFormWrapper
          title={"form-create-time-table-title"}
          description={"form-time-table-description"}
          triggerLabel="form-new-time-table"
          lang={lang}
          open={open}
          onOpenChange={onOpenChange}
        />
      )}
    </div>
  );
}
