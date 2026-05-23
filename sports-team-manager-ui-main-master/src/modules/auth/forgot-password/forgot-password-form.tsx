"use client";

import { sendResetEmail } from "@/actions/auth/send-reset-email";
import { useTranslation } from "@/app/i18n/client";
import { FormInput } from "@/components/shared/fields/form-input";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
  ForgotPasswordFormInput,
  ForgotPasswordSchema,
} from "@/utils/validators/forget-password.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function ForgetPasswordForm({ lang }: { lang: string }) {
  const { t } = useTranslation(lang!, "form");
  const [isSubmitting, startSubmitting] = useTransition();

  const onSubmit = async (data: ForgotPasswordFormInput) => {
    startSubmitting(async () => {
      const res = await sendResetEmail(data.email);
      if (res.status) {
        toast.success(<p>{t("if-email-exists, email-will-be-sent")}</p>);
      } else {
        toast.success(<p>{t("if-email-exists, email-will-be-sent")}</p>);
      }
    });
  };

  const defaultValues = useMemo<ForgotPasswordFormInput>(() => {
    return {
      email: "",
    };
  }, []);

  const form = useForm({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-6"
      >
        <FormInput<ForgotPasswordFormInput>
          fieldName="email"
          label="form-email"
          type="text"
          lang={lang}
          placeholder="form-email-placeholder"
          required
        />
        <Button
          type="submit"
          className="hover:cursor-pointer"
          disabled={isSubmitting}
        >
          {isSubmitting && <ReloadIcon className="mx-2 animate-spin" />}
          {t("form-submit")}
        </Button>
      </form>
    </Form>
  );
}
