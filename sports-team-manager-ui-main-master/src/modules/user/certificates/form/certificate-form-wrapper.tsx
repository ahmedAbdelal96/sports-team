"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { Certificate } from "@/types/certificate";
import { CertificateForm } from "./certificate-form";

export function CertificateFormWrapper({
  lang,
  record,
  showTrigger = true,
  title,
  description,
  triggerLabel,
  open,
  onOpenChange,
  userId,
}: {
  lang: string;
  title: string;
  description: string;
  triggerLabel?: string;
  record?: Certificate;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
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
      <CertificateForm
        lang={lang}
        record={record}
        onOpenChange={onOpenChange}
        userId={userId}
      />
    </DynamicDialog>
  );
}
