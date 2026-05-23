"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useHalls from "@/hooks/fetch/useHalls";
import useTeams from "@/hooks/fetch/useTeams";
import { TrainingSession } from "@/types/training-session";
import { TrainingSessionForm } from "./training-session-form";

export function TrainingSessionFormWrapper({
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
  record?: TrainingSession;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const hallsQuery = useHalls("halls");
  const teamsQuery = useTeams("teams");

  const isLoading = hallsQuery.isLoading || teamsQuery.isLoading;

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
        <TrainingSessionForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          halls={hallsQuery.data}
          teams={teamsQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
