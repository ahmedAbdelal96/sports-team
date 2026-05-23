"use client";
import { createSport } from "@/actions/sport/create-sport";
import { updateSport } from "@/actions/sport/update-sport";
import { useTranslation } from "@/app/i18n/client";
import { FormAvatar } from "@/components/shared/fields/form-avatar";
import { FormInput } from "@/components/shared/fields/form-input";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Sport } from "@/types/sport";
import {
  SportFormInput,
  SportFormSchema,
} from "@/utils/validators/sport.schema";
import { UserFormInput } from "@/utils/validators/user.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const SportForm = ({
  record,
  lang,
  onOpenChange,
}: {
  record?: Sport;
  lang: string;
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: SportFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("arabicName", data.arabicName);
      if (data.logo) {
        formData.append("logo", data.logo);
      }
      let res;
      if (record) {
        res = await updateSport(record.id, formData);
      } else {
        res = await createSport(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<SportFormInput>(() => {
    return {
      name: "",
      arabicName: "",
      ...(record
        ? {
            ...record,
            logo: record.logo || null,
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(SportFormSchema),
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
            label={""}
            defaultImage={record?.logo}
          />
        </div>
        <FormInput<UserFormInput>
          fieldName="name"
          label="form-englishName"
          type="text"
          lang={lang}
          placeholder="form-englishName-placeholder"
          required
        />
        <FormInput<UserFormInput>
          fieldName="arabicName"
          label="form-arabicName"
          type="text"
          lang={lang}
          placeholder="form-arabicName-placeholder"
          required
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
