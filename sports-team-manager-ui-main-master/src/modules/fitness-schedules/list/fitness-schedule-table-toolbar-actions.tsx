"use client";

import { deleteFitnessSchedule } from "@/actions/fitness-schedule/delete-fitness-schedule";
import { useTranslation } from "@/app/i18n/client";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { FitnessScheduleFormWrapper } from "../form/fitness-schedule-form-wrapper";

interface FitnessScheduleTableToolbarActionsProps {
  table: any;
  lang: string;
}

export function FitnessScheduleTableToolbarActions({
  table,
  lang,
}: FitnessScheduleTableToolbarActionsProps) {
  const { t } = useTranslation(lang, "table");
  const { data: session } = useSession();
  const [userPermissions] = useAtom(usersPermissions);
  const [open, onOpenChange] = useState(false);

  return (
    <div className="flex items-center gap-2">
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.delete_fitness_schedule,
      ]) &&
        (table.getFilteredSelectedRowModel().rows.length > 0 ? (
          <DeleteDialog
            lang={lang}
            records={table
              .getFilteredSelectedRowModel()
              .rows.map((row: any) => row.original)}
            onSuccess={() => table.toggleAllRowsSelected(false)}
            handleOnDelete={deleteFitnessSchedule}
          />
        ) : null)}
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.create_fitness_schedule,
      ]) && (
        <FitnessScheduleFormWrapper
          title={"form-create-fitness-schedule-title"}
          description={"form-fitness-schedule-description"}
          triggerLabel="form-new-fitness-schedule"
          lang={lang}
          open={open}
          onOpenChange={onOpenChange}
        />
      )}
    </div>
  );
}
