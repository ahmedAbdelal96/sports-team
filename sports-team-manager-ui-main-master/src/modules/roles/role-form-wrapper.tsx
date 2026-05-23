"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import usePermissions from "@/hooks/fetch/usePermissions";
import { Role } from "@/types/role";
import { RoleForm } from "./role-form";

export function RoleFormWrapper({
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
  record?: Role;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const permissionsQuery = usePermissions("permissions", open);

  const isLoading = permissionsQuery.isLoading;
  const permissions = permissionsQuery.data || [];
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
        <RoleForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          permissions={permissions}
          open={open}
        />
      )}
    </DynamicDialog>
  );
}
