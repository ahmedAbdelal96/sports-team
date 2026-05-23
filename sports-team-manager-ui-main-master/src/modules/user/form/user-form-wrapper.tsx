"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useRoles from "@/hooks/fetch/useRoles";
import useTeams from "@/hooks/fetch/useTeams";
import { User } from "@/types/user";
import { UserForm } from "./user-form";

export function UserFormWrapper({
  lang,
  record,
  showTrigger = true,
  title,
  description,
  triggerLabel,
  open,
  onOpenChange,
}: {
  lang: string;
  title: string;
  description: string;
  triggerLabel?: string;
  record?: User;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const rolesQuery = useRoles("roles");
  const teamsQuery = useTeams("teams");

  const isLoading = rolesQuery.isLoading || teamsQuery.isLoading;

  return (
    <DynamicDialog
      title={title}
      description={description}
      triggerLabel={triggerLabel || " "}
      lang={lang}
      showTrigger={showTrigger}
      open={open}
      onOpenChange={onOpenChange}
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <UserForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          roles={rolesQuery.data}
          teams={teamsQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
