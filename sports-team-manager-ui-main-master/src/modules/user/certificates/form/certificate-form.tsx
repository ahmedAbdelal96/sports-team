"use client";
import { createCertificate } from "@/actions/certificates/create-certificate";
import { updateCertificate } from "@/actions/certificates/update-certificate";
import { useTranslation } from "@/app/i18n/client";
import { FormFile } from "@/components/shared/fields/form-file";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormTextarea } from "@/components/shared/fields/form-textarea";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Certificate } from "@/types/certificate";
import {
  CertificatesFormInput,
  CertificatesFormSchema,
} from "@/utils/validators/certificates.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const CertificateForm = ({
  record,
  lang,
  userId,
  onOpenChange,
}: {
  record?: Certificate;
  userId: string;
  lang: string;
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: CertificatesFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("userId", userId);
      formData.append("details", data.details);
      if (data.documents && data.documents.length > 0) {
        for (let i = 0; i < data.documents.length; i++) {
          formData.append("documents", data.documents[i]);
        }
      }
      let res;
      if (record) {
        res = await updateCertificate(record.id, userId, formData);
      } else {
        res = await createCertificate(userId, formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<CertificatesFormInput>(() => {
    return {
      name: "",
      userId: "",
      details: "",
      ...(record
        ? {
            ...record,
            documents: [],
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(CertificatesFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="col-span-full">
          <FormInput<CertificatesFormInput>
            fieldName="name"
            label="form-name"
            type="text"
            lang={lang}
            placeholder="form-name-placeholder"
            required
          />
        </div>
        <div className="col-span-full">
          <FormTextarea<CertificatesFormInput>
            fieldName="details"
            label="form-details"
            lang={lang}
            placeholder="form-details-placeholder"
            required
          />
        </div>
        <div className="col-span-full">
          <FormFile
            fieldName="documents"
            label="form-documents"
            lang={lang}
            placeholder="form-documents-placeholder"
            maxFiles={5}
          />
        </div>
        <div className="flex justify-end gap-2 col-span-full">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <ReloadIcon className="mx-2 animate-spin" />}
            {t("form-submit")}
          </Button>
        </div>
      </form>
    </Form>
  );
};
