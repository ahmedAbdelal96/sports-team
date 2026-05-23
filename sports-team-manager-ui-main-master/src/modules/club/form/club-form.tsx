"use client";
import { createClub } from "@/actions/club/create-club";
import { updateClub } from "@/actions/club/update-club";
import { useTranslation } from "@/app/i18n/client";
import { FormAvatar } from "@/components/shared/fields/form-avatar";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormTextarea } from "@/components/shared/fields/form-textarea";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Club } from "@/types/club";
import { ClubFormInput, ClubFormSchema } from "@/utils/validators/club.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const ClubForm = ({
  record,
  lang,
  onOpenChange,
}: {
  record?: Club;
  lang: string;
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: ClubFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("arabicName", data.arabicName);
      if (data.logo) {
        formData.append("logo", data.logo);
      }
      let res;
      if (record) {
        res = await updateClub(record.id, formData);
      } else {
        res = await createClub(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<ClubFormInput>(() => {
    return {
      name: "",
      arabicName: "",
      location: "",
      arabicLocation: "",
      country: "",
      ...(record
        ? {
            ...record,
            logo: record.logo || null,
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(ClubFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="col-span-full">
          <FormAvatar
            fieldName="logo"
            lang={lang}
            label={"form-logo"}
            defaultImage={record?.logo}
          />
        </div>
        <FormInput<ClubFormInput>
          fieldName="name"
          label="form-englishName"
          type="text"
          lang={lang}
          placeholder="form-englishName-placeholder"
          required
        />
        <FormInput<ClubFormInput>
          fieldName="arabicName"
          label="form-arabicName"
          type="text"
          lang={lang}
          placeholder="form-arabicName-placeholder"
          required
        />
        <FormTextarea<ClubFormInput>
          fieldName="location"
          label="form-location"
          lang={lang}
          placeholder="form-location-placeholder"
        />
        <FormTextarea<ClubFormInput>
          fieldName="arabicLocation"
          label="form-arabicLocation"
          lang={lang}
          placeholder="form-arabicLocation-placeholder"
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
