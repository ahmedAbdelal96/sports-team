"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useMatches from "@/hooks/fetch/useMatches";
import useTeams from "@/hooks/fetch/useTeams";
import useUsers from "@/hooks/fetch/useUsers";
import { Penalty } from "@/types/penalty";
import { PenaltyForm } from "./penalty-form";

export function PenaltyFormWrapper({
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
  record?: Penalty;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const teamsQuery = useTeams("teams");
  const usersQuery = useUsers("users");
  const matchesQuery = useMatches("matches");

  const isLoading =
    teamsQuery.isLoading || usersQuery.isLoading || matchesQuery.isLoading;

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
        <PenaltyForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          teams={teamsQuery.data}
          users={usersQuery.data}
          matches={matchesQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
