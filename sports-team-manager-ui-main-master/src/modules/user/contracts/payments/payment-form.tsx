"use client";

import { createContractPayment } from "@/actions/contracts-payments/create-payment";
import { updateContractPayment } from "@/actions/contracts-payments/update-payment";
import { useTranslation } from "@/app/i18n/client";
import { FormDate } from "@/components/shared/fields/form-date";
import { FormFile } from "@/components/shared/fields/form-file";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormTextarea } from "@/components/shared/fields/form-textarea";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ContractPayment } from "@/types/contract-payment";
import {
  ContractPaymentFormInput,
  ContractPaymentFormSchema,
} from "@/utils/validators/contract-payment.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const PaymentForm = ({
  record,
  lang,
  contractId,
  userId,
  onOpenChange,
}: {
  record?: ContractPayment;
  lang: string;
  contractId: string;
  userId: string;
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: ContractPaymentFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();

      // Add form data
      formData.append("contractId", contractId);
      formData.append("amount", data.amount.toString());
      formData.append("description", data.description || "");

      // Format dates
      if (data.paymentDate) {
        formData.append("paymentDate", data.paymentDate.toISOString());
      }

      if (data.dateOfReceipt) {
        formData.append("dateOfReceipt", data.dateOfReceipt.toISOString());
      }

      // Add document files
      if (data.documents && data.documents.length > 0) {
        for (let i = 0; i < data.documents.length; i++) {
          formData.append("documents", data.documents[i]);
        }
      }

      let res;
      if (record) {
        res = await updateContractPayment(record.id, formData, userId);
      } else {
        res = await createContractPayment(formData, userId);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }

      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<ContractPaymentFormInput>(() => {
    return {
      contractId: contractId,
      amount: 0,
      paymentDate: new Date(),
      dateOfReceipt: new Date(),
      documents: [],
      ...(record
        ? {
            amount: record.amount || 0,
            paymentDate: record.paymentDate
              ? new Date(record.paymentDate)
              : new Date(),
            dateOfReceipt: record.dateOfReceipt
              ? new Date(record.dateOfReceipt)
              : new Date(),
          }
        : {}),
    };
  }, [record, contractId]);

  const form = useForm<ContractPaymentFormInput>({
    resolver: zodResolver(ContractPaymentFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="col-span-full">
          <FormInput<ContractPaymentFormInput>
            fieldName="amount"
            label="form-amount"
            type="number"
            lang={lang}
            placeholder="form-amount-placeholder"
            required
          />
        </div>

        <div className="col-span-full">
          <FormDate<ContractPaymentFormInput>
            fieldName="paymentDate"
            label="form-payment-date"
            lang={lang}
            required
          />
        </div>

        <div className="col-span-full">
          <FormDate<ContractPaymentFormInput>
            fieldName="dateOfReceipt"
            label="form-receipt-date"
            lang={lang}
            required
          />
        </div>

        <div className="col-span-full">
          <FormTextarea<ContractPaymentFormInput>
            fieldName="description"
            label="form-description"
            lang={lang}
          />
        </div>

        <div className="col-span-full">
          <FormFile
            fieldName="documents"
            label="form-documents"
            lang={lang}
            maxFiles={5}
          />
        </div>

        <div className="flex justify-end gap-2 col-span-full">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <ReloadIcon className="mx-2 animate-spin" />}
            {record ? t("form-update") : t("form-submit")}
          </Button>
        </div>
      </form>
    </Form>
  );
};
