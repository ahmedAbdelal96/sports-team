"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useTeams from "@/hooks/fetch/useTeams";
import { TimeTable } from "@/types/time-table";
import { TimeTableForm } from "./time-table-form";

export function TimeTableFormWrapper({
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
  record?: TimeTable;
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
        <TimeTableForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          teams={teamsQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
