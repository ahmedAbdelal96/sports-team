"use client";

import { useTranslation } from "@/app/i18n/client";
import ErrorAlert from "@/components/shared/error-alert";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormPassword } from "@/components/shared/fields/form-password";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { routes } from "@/config/routes";
import {
  LoginFormInput,
  LoginFormSchema,
} from "@/utils/validators/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { signIn, SignInResponse, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import ActivateUserDialog from "./activate-user-form";

export default function SignInForm({ lang }: { lang: string }) {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, startSubmiting] = useTransition();
  const { t } = useTranslation(lang!, "form");
  const [showActivateUserForm, setShowActivateUserForm] =
    useState<boolean>(false);
  const [userName, setUserName] = useState<string | null>(null);

  const closeActivateUserForm = () => {
    setShowActivateUserForm(false);
  };

  const { data: session } = useSession();

  useEffect(() => {
    if (session) {
      router.push(routes.analytics.home);
    }
  }, [session, router]);

  const onSubmit = async (data: LoginFormInput) => {
    startSubmiting(async () => {
      setErrorMsg(null);
      const loginData: SignInResponse = await signIn("credentials", {
        ...data,
        redirect: false,
        callbackUrl: routes.analytics.home,
      });
      console.log("[login] signIn response:", loginData);
      if (loginData.error === "Please Change Your Password to Continue") {
        setUserName(data.userName!);
        setShowActivateUserForm(true);
      } else if (!loginData.ok) {
        toast.error(t(loginData.error));
        setErrorMsg(loginData.error);
      }
      if (loginData && loginData.ok) {
        router.push(loginData.url!);
      }
    });
  };

  const defaultValues = useMemo<LoginFormInput>(() => {
    return {
      userName: "",
      password: "",
    };
  }, []);

  const form = useForm({
    resolver: zodResolver(LoginFormSchema),
    defaultValues,
  });

  return (
    <>
      <ActivateUserDialog
        open={showActivateUserForm}
        onOpenChange={closeActivateUserForm}
        userName={userName}
        lang={lang}
      />
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-6"
        >
          {errorMsg && <ErrorAlert lang={lang} message={errorMsg} />}
          <FormInput<LoginFormInput>
            fieldName="userName"
            label="form-username"
            type="text"
            lang={lang}
            placeholder="form-username-placeholder"
            required
          />
          <FormPassword<LoginFormInput>
            fieldName="password"
            label="form-password"
            lang={lang}
            placeholder="form-password-placeholder"
            required
          />
          <div className="flex items-center justify-end pb-1">
            <Link
              href={routes.auth.forgotPassword}
              className="h-auto p-0 text-sm font-semibold text-gray-700 underline transition-colors hover:text-primary hover:no-underline"
            >
              {t("form-forgot-password")}
            </Link>
          </div>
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
