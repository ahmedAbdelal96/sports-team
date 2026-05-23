"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useTeams from "@/hooks/fetch/useTeams";
import { League } from "@/types/league";
import { LeagueForm } from "./league-form";

export function LeagueFormWrapper({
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
  record?: League;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const teamsQuery = useTeams("teams");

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
        <LeagueForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          teams={teamsQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
