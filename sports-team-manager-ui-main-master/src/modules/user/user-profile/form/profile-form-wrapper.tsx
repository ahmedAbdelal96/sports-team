"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Profile } from "@/types/profile";
import { ProfileForm } from "./profile-form";

export function ProfileFormWrapper({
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
  showTrigger?: boolean;
  record?: Profile;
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
      <ProfileForm lang={lang} record={record} onOpenChange={onOpenChange} />
    </DynamicDialog>
  );
}
