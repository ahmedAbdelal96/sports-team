"use client";
import { createSeason } from "@/actions/season/create-season";
import { updateSeason } from "@/actions/season/update-season";
import { useTranslation } from "@/app/i18n/client";
import { FormDate } from "@/components/shared/fields/form-date";
import { FormInput } from "@/components/shared/fields/form-input";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Season } from "@/types/season";
import {
  SeasonFormInput,
  SeasonFormSchema,
} from "@/utils/validators/season-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const SeasonForm = ({
  record,
  lang,
  onOpenChange,
}: {
  record?: Season;
  lang: string;
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: SeasonFormInput) => {
    startSubmitTransition(async () => {
      let res;
      if (record) {
        res = await updateSeason(record.id, data);
      } else {
        res = await createSeason(data);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<SeasonFormInput>(() => {
    return {
      name: "",
      startDate: undefined,
      endDate: undefined,
      ...(record
        ? {
            ...record,
            startDate: record.startDate
              ? new Date(record.startDate)
              : undefined,
            endDate: record.endDate ? new Date(record.endDate) : undefined,
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(SeasonFormSchema),
    defaultValues,
  });

  const startYear = form.watch("startDate");
  const endYear = form.watch("endDate");

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="col-span-full">
          <FormInput<SeasonFormInput>
            fieldName="name"
            label="form-name"
            type="text"
            lang={lang}
            placeholder="form-name-placeholder"
            required
          />
        </div>
        <FormDate<SeasonFormInput>
          fieldName="startDate"
          label="form-startDate"
          lang={lang}
          required
          fromYear={new Date()}
          toYear={
            new Date(
              new Date().setFullYear(
                endYear
                  ? endYear.getFullYear() + 10
                  : new Date().getFullYear() + 10
              )
            )
          }
        />
        <FormDate<SeasonFormInput>
          fieldName="endDate"
          label="form-endDate"
          lang={lang}
          required
          fromYear={startYear}
          toYear={
            new Date(
              new Date().setFullYear(
                startYear
                  ? startYear.getFullYear() + 10
                  : new Date().getFullYear() + 10
              )
            )
          }
        />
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
