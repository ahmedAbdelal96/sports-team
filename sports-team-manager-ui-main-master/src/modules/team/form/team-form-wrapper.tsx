"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useClubs from "@/hooks/fetch/useClubs";
import useSports from "@/hooks/fetch/useSports";
import { Team } from "@/types/team";
import { TeamForm } from "./team-form";
export function TeamFormWrapper({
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
  record?: Team;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const clubsQuery = useClubs("clubs");
  const sportsQuery = useSports("sports");

  const isLoading = clubsQuery.isLoading || sportsQuery.isLoading;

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
        <TeamForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          clubs={clubsQuery.data}
          sports={sportsQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
