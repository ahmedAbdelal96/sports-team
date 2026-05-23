"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useTeams from "@/hooks/fetch/useTeams";
import { Contract } from "@/types/contract";
import { ContractForm } from "./contract-form";

export function ContractFormWrapper({
  lang,
  record,
  showTrigger = true,
  title,
  description,
  triggerLabel,
  open,
  onOpenChange,
  userId,
}: {
  lang: string;
  title: string;
  description: string;
  triggerLabel?: string;
  record?: Contract;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
}) {
  const teamsQuery = useTeams("teams", true, { userId });
  const isLoading = teamsQuery.isLoading;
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
        <ContractForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          userId={userId}
          teams={teamsQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
