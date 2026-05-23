"use client";

import { deleteInjury } from "@/actions/injury/delete-injury";
import { useTranslation } from "@/app/i18n/client";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { InjuryFormWrapper } from "../form/injury-form-wrapper";

interface InjuryTableToolbarActionsProps {
  table: any;
  lang: string;
}

export function InjuryTableToolbarActions({
  table,
  lang,
}: InjuryTableToolbarActionsProps) {
  const { t } = useTranslation(lang, "table");
  const { data: session } = useSession();
  const [userPermissions] = useAtom(usersPermissions);
  const [open, onOpenChange] = useState(false);

  return (
    <div className="flex items-center gap-2">
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.delete_injuries,
      ]) &&
        (table.getFilteredSelectedRowModel().rows.length > 0 ? (
          <DeleteDialog
            lang={lang}
            records={table
              .getFilteredSelectedRowModel()
              .rows.map((row: any) => row.original)}
            onSuccess={() => table.toggleAllRowsSelected(false)}
            handleOnDelete={deleteInjury}
          />
        ) : null)}
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.create_injuries,
      ]) && (
        <InjuryFormWrapper
          title={"form-create-injury-title"}
          description={"form-injury-description"}
          triggerLabel="form-new-injury"
          lang={lang}
          open={open}
          onOpenChange={onOpenChange}
        />
      )}
    </div>
  );
}
