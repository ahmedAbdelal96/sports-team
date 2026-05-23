"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Spinner } from "@/components/ui/spinner";
import useClubs from "@/hooks/fetch/useClubs";
import { Hall } from "@/types/hall";
import { HallForm } from "./hall-form";

export function HallFormWrapper({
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
  record?: Hall;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const clubsQuery = useClubs("clubs");
  const isLoading = clubsQuery.isLoading;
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
        <HallForm
          lang={lang}
          record={record}
          onOpenChange={onOpenChange}
          clubs={clubsQuery.data}
        />
      )}
    </DynamicDialog>
  );
}
