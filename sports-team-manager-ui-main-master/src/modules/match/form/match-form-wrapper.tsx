"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useHalls from "@/hooks/fetch/useHalls";
import useLeagues from "@/hooks/fetch/useLeagues";
import useTeams from "@/hooks/fetch/useTeams";
import useUsers from "@/hooks/fetch/useUsers";
import { Match } from "@/types/match";
import { MatchForm } from "./match-form";

export function MatchFormWrapper({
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
  record?: Match;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const teamsQuery = useTeams("teams");
  const hallsQuery = useHalls("halls");
  const leaguesQuery = useLeagues("leagues");
  const userQuery = useUsers("users");

  const isLoading =
    teamsQuery.isLoading ||
    hallsQuery.isLoading ||
    leaguesQuery.isLoading ||
    userQuery.isLoading;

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
        <MatchForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          teams={teamsQuery.data}
          halls={hallsQuery.data}
          leagues={leaguesQuery.data}
          users={userQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
