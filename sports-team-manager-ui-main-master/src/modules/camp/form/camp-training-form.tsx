"use client";
import { createCampTraining } from "@/actions/camp-training/create-camp-training";
import { updateCampTraining } from "@/actions/camp-training/update-camp-training";
import { useTranslation } from "@/app/i18n/client";
import { FormDateTime } from "@/components/shared/fields/form-datetime";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormTextarea } from "@/components/shared/fields/form-textarea";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { CampTraining } from "@/types/camp-training";
import {
  CampTrainingFormInput,
  CampTrainingFormSchema,
} from "@/utils/validators/camp-training.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const CampTrainingForm = ({
  record,
  campId,
  lang,
  onOpenChange,
}: {
  record?: CampTraining;
  campId: string;
  lang: string;
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");
  const isEditing = !!record;

  const onSubmit = async (data: CampTrainingFormInput) => {
    startSubmitTransition(async () => {
      // Create form data
      const formData = {
        name: data.name,
        description: data.description || "",
        startDate: data.startDate.toISOString(),
        duration: data.duration,
        campId,
      };

      let res;
      if (record) {
        res = await updateCampTraining(record.id, formData);
      } else {
        res = await createCampTraining(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues: CampTrainingFormInput =
    useMemo((): CampTrainingFormInput => {
      return {
        name: "",
        description: "",
        startDate: new Date(),
        duration: 60, // Default 60 minutes
        ...(record
          ? {
              ...record,
              startDate: record.startDate
                ? new Date(record.startDate)
                : new Date(),
            }
          : {}),
      };
    }, [record]);

  const form = useForm({
    resolver: zodResolver(CampTrainingFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4"
      >
        <FormInput<CampTrainingFormInput>
          fieldName="name"
          label="form-name"
          type="text"
          lang={lang}
          placeholder="form-training-name-placeholder"
          required
        />

        <FormTextarea<CampTrainingFormInput>
          fieldName="description"
          label="form-description"
          lang={lang}
          placeholder="form-description-placeholder"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormDateTime<CampTrainingFormInput>
            fieldName="startDate"
            label="form-start-date"
            lang={lang}
            required
          />

          <FormInput<CampTrainingFormInput>
            fieldName="duration"
            label="form-duration-minutes"
            type="number"
            lang={lang}
            required
          />
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && (
              <ReloadIcon className="mr-2 h-4 w-4 animate-spin" />
            )}
            {isEditing ? t("form-update") : t("form-create")}
          </Button>
        </div>
      </form>
    </Form>
  );
};
