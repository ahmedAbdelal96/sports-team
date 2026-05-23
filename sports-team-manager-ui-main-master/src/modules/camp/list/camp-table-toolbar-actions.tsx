"use client";

import { deleteCamp } from "@/actions/camp/delete-camp";
import { useTranslation } from "@/app/i18n/client";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { type Table } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { CampFormWrapper } from "../form/camp-form-wrapper";

interface CampTableToolbarActionsProps {
  table: Table<any>;
  lang: string;
}

export function CampTableToolbarActions({
  table,
  lang,
}: CampTableToolbarActionsProps) {
  const { t } = useTranslation(lang, "table");
  const { data: session } = useSession();
  const [userPermissions] = useAtom(usersPermissions);
  const [open, onOpenChange] = useState(false);

  return (
    <div className="flex items-center gap-2">
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.delete_camps,
      ]) &&
        (table.getFilteredSelectedRowModel().rows.length > 0 ? (
          <DeleteDialog
            lang={lang}
            records={table
              .getFilteredSelectedRowModel()
              .rows.map((row) => row.original)}
            onSuccess={() => table.toggleAllRowsSelected(false)}
            handleOnDelete={deleteCamp}
          />
        ) : null)}
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.create_camps,
      ]) && (
        <CampFormWrapper
          title={"form-create-camp-title"}
          description={"form-camp-description"}
          triggerLabel="form-new-camp"
          lang={lang}
          open={open}
          onOpenChange={onOpenChange}
        />
      )}
    </div>
  );
}
