"use client";

import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { ContractPayment } from "@/types/contract-payment";
import { PaymentForm } from "./payment-form";

export function PaymentFormWrapper({
  lang,
  record,
  showTrigger = true,
  title,
  description,
  triggerLabel,
  open,
  onOpenChange,
  contractId,
  userId,
}: {
  lang: string;
  title: string;
  description: string;
  triggerLabel?: string;
  record?: ContractPayment;
  showTrigger?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contractId: string;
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
      <PaymentForm
        lang={lang}
        record={record}
        onOpenChange={onOpenChange}
        contractId={contractId}
        userId={userId}
      />
    </DynamicDialog>
  );
}
