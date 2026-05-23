"use client";

import { deleteRegulation } from "@/actions/regulations/delete-regulation";
import { useTranslation } from "@/app/i18n/client";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { RegulationFormWrapper } from "../form/regulation-form-wrapper";

interface RegulationsTableToolbarActionsProps {
  table: any;
  lang: string;
}

export function RegulationsTableToolbarActions({
  table,
  lang,
}: RegulationsTableToolbarActionsProps) {
  const { t } = useTranslation(lang, "table");
  const { data: session } = useSession();
  const [userPermissions] = useAtom(usersPermissions);
  const [open, onOpenChange] = useState(false);

  return (
    <div className="flex items-center gap-2">
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.delete_regulations,
      ]) &&
        (table.getFilteredSelectedRowModel().rows.length > 0 ? (
          <DeleteDialog
            lang={lang}
            records={table
              .getFilteredSelectedRowModel()
              .rows.map((row: any) => row.original)}
            onSuccess={() => table.toggleAllRowsSelected(false)}
            handleOnDelete={deleteRegulation}
          />
        ) : null)}
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.create_regulations,
      ]) && (
        <RegulationFormWrapper
          title={"form-create-regulation-title"}
          description={"form-regulation-description"}
          triggerLabel="form-new-regulation"
          lang={lang}
          open={open}
          onOpenChange={onOpenChange}
        />
      )}
    </div>
  );
}
