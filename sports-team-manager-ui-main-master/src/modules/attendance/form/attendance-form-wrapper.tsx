"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useCamps from "@/hooks/fetch/useCamps";
import useMatches from "@/hooks/fetch/useMatches";
import useTeams from "@/hooks/fetch/useTeams";
import useTrainingSessions from "@/hooks/fetch/useTrainingSessions";
import { Attendance } from "@/types/attendance";
import { AttendanceForm } from "./attendance-form";

export function AttendanceFormWrapper({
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
  record?: Attendance;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const teamsQuery = useTeams("teams");
  const campsQuery = useCamps("camps");
  const matchesQuery = useMatches("matches");
  const trainingSessionsQuery = useTrainingSessions("training-sessions");

  const isLoading =
    teamsQuery.isLoading ||
    campsQuery.isLoading ||
    matchesQuery.isLoading ||
    trainingSessionsQuery.isLoading;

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
        <AttendanceForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          teams={teamsQuery.data || []}
          matches={matchesQuery.data || []}
          trainingSessions={trainingSessionsQuery.data || []}
          camps={campsQuery.data || []}
        />
      )}
    </DynamicDialog>
  );
}
