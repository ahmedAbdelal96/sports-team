"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Season } from "@/types/season";
import { SeasonForm } from "./season-form";

export function SeasonFormWrapper({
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
  record?: Season;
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
      <SeasonForm lang={lang} record={record} onOpenChange={onOpenChange} />
    </DynamicDialog>
  );
}
