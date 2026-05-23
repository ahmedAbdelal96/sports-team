"use client";

import { resetPassword } from "@/actions/auth/reset-password";
import { useTranslation } from "@/app/i18n/client";
import { FormPassword } from "@/components/shared/fields/form-password";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { routes } from "@/config/routes";
import {
  ResetPasswordFormInput,
  ResetPasswordSchema,
} from "@/utils/validators/reset-password.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function ResetPasswordForm({ lang }: { lang: string }) {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const id = searchParams.get("id");
  const router = useRouter();
  const { t } = useTranslation(lang!, "form");
  const [isSubmitting, startSubmiting] = useTransition();

  const onSubmit = async (data: ResetPasswordFormInput) => {
    startSubmiting(async () => {
      const res = await resetPassword({
        id,
        token,
        newPassword: data.newPassword,
      });
      if (res.status) {
        toast.success(t("form-password-reset-successfuly"));
        router.push(routes.auth.login);
      } else {
        toast.error(t(res.message));
      }
    });
  };

  const defaultValues = useMemo<ResetPasswordFormInput>(() => {
    return {
      newPassword: "",
    };
  }, []);

  const form = useForm({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues,
  });

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-6"
        >
          <FormPassword<ResetPasswordFormInput>
            fieldName="newPassword"
            label="form-new-password"
            lang={lang}
            placeholder="form-new-password-placeholder"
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
    </>
  );
}
