"use client";

import { deleteTrainingSession } from "@/actions/training-session/delete-training-session";
import { useTranslation } from "@/app/i18n/client";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { type Table } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { TrainingSessionFormWrapper } from "../form/training-session-form-wrapper";

interface TrainingSessionTableToolbarActionsProps {
  table: Table<any>;
  lang: string;
}

export function TrainingSessionTableToolbarActions({
  table,
  lang,
}: TrainingSessionTableToolbarActionsProps) {
  const { t } = useTranslation(lang, "table");
  const { data: session } = useSession();
  const [userPermissions] = useAtom(usersPermissions);
  const [open, onOpenChange] = useState(false);
  const [halls, setHalls] = useState<{ id: string; name: string }[]>([]);
  const [teams, setTeams] = useState<{ id: string; name: string }[]>([]);

  // TODO: Fetch halls and teams for the dropdown
  // useEffect(() => {
  //   async function fetchData() {
  //     // Fetch halls for the form
  //     const hallsData = await fetchHallsList();
  //     if (hallsData.status) {
  //       setHalls(hallsData.data.map(hall => ({ id: hall.id, name: hall.name })));
  //     }
  //
  //     // Fetch teams for the form
  //     const teamsData = await fetchTeamsList();
  //     if (teamsData.status) {
  //       setTeams(teamsData.data.map(team => ({ id: team.id, name: team.name })));
  //     }
  //   }
  //   fetchData();
  // }, []);

  return (
    <div className="flex items-center gap-2">
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.delete_training_sessions,
      ]) &&
        (table.getFilteredSelectedRowModel().rows.length > 0 ? (
          <DeleteDialog
            lang={lang}
            records={table
              .getFilteredSelectedRowModel()
              .rows.map((row) => row.original)}
            onSuccess={() => table.toggleAllRowsSelected(false)}
            handleOnDelete={deleteTrainingSession}
          />
        ) : null)}
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.create_training_sessions,
      ]) && (
        <TrainingSessionFormWrapper
          title={"form-create-training-session-title"}
          description={"form-training-session-description"}
          triggerLabel="form-new-training-session"
          lang={lang}
          open={open}
          onOpenChange={onOpenChange}
        />
      )}
    </div>
  );
}
