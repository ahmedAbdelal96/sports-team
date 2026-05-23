"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Sport } from "@/types/sport";
import { SportForm } from "./sport-form";

export function SportFormWrapper({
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
  record?: Sport;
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
      <SportForm lang={lang} record={record} onOpenChange={onOpenChange} />
    </DynamicDialog>
  );
}
