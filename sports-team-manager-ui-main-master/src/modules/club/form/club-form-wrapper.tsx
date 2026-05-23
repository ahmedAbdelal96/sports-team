"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Club } from "@/types/club";
import { ClubForm } from "./club-form";

export function ClubFormWrapper({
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
  record?: Club;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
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
      <ClubForm lang={lang} record={record} onOpenChange={onOpenChange} />
    </DynamicDialog>
  );
}
