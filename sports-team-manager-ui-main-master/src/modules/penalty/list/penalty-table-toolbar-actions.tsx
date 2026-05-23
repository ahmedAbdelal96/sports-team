"use client";

import { deleteHall } from "@/actions/hall/delete-hall";
import { useTranslation } from "@/app/i18n/client";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { type Table } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { PenaltyFormWrapper } from "../form/penalty-form-wrapper";

interface PenaltyTableToolbarActionsProps {
  table: Table<any>;
  lang: string;
}

export function PenaltyTableToolbarActions({
  table,
  lang,
}: PenaltyTableToolbarActionsProps) {
  const { t } = useTranslation(lang, "table");
  const { data: session } = useSession();
  const [userPermissions] = useAtom(usersPermissions);
  const [open, onOpenChange] = useState(false);
  const [clubs, setClubs] = useState<{ id: string; name: string }[]>([]);

  // TODO: Fetch clubs for the dropdown
  // useEffect(() => {
  //   async function fetchClubs() {
  //     // Fetch clubs for the form
  //     const clubsData = await fetchClubsList();
  //     if (clubsData.status) {
  //       setClubs(clubsData.data.map(club => ({ id: club.id, name: club.name })));
  //     }
  //   }
  //   fetchClubs();
  // }, []);

  return (
    <div className="flex items-center gap-2">
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.delete_penalties,
      ]) &&
        (table.getFilteredSelectedRowModel().rows.length > 0 ? (
          <DeleteDialog
            lang={lang}
            records={table
              .getFilteredSelectedRowModel()
              .rows.map((row) => row.original)}
            onSuccess={() => table.toggleAllRowsSelected(false)}
            handleOnDelete={deleteHall}
          />
        ) : null)}
      {hasRequiredPermissions(userPermissions, [
        PermissionsEnum.create_penalties,
      ]) && (
        <PenaltyFormWrapper
          title={"form-create-penalty-title"}
          description={"form-penalty-description"}
          triggerLabel="form-new-penalty"
          lang={lang}
          open={open}
          onOpenChange={onOpenChange}
        />
      )}
    </div>
  );
}
