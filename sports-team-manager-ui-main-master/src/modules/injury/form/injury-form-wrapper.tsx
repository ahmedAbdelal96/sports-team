"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useCamps from "@/hooks/fetch/useCamps";
import useFitnessSchedules from "@/hooks/fetch/useFitnessSchedules";
import useMatches from "@/hooks/fetch/useMatches";
import useTeams from "@/hooks/fetch/useTeams";
import useTrainingSessions from "@/hooks/fetch/useTrainingSessions";
import useUsers from "@/hooks/fetch/useUsers";
import { Injury } from "@/types/injury";
import { InjuryForm } from "./injury-form";

export function InjuryFormWrapper({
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
  record?: Injury;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const teamsQuery = useTeams("teams");
  const usersQuery = useUsers("users");
  const matchesQuery = useMatches("matches");
  const trainingSessionsQuery = useTrainingSessions("trainingSessions");
  const campsQuery = useCamps("camps");
  const fitnessSchedulesQuery = useFitnessSchedules("fitnessSchedules");

  const isLoading =
    teamsQuery.isLoading ||
    usersQuery.isLoading ||
    matchesQuery.isLoading ||
    trainingSessionsQuery.isLoading ||
    campsQuery.isLoading ||
    fitnessSchedulesQuery.isLoading;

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
        <InjuryForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          teams={teamsQuery.data}
          users={usersQuery.data}
          matches={matchesQuery.data}
          trainingSessions={trainingSessionsQuery.data}
          camps={campsQuery.data}
          fitnessSchedules={fitnessSchedulesQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
