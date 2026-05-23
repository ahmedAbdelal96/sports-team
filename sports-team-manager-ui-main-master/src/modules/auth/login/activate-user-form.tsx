"use client";
import { activateUser } from "@/actions/auth/activate-user";
import { useTranslation } from "@/app/i18n/client";
import ErrorAlert from "@/components/shared/error-alert";
import { FormPassword } from "@/components/shared/fields/form-password";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import {
  ActivateUserFormInput,
  ActivateUserFormSchema,
} from "@/utils/validators/activate-user.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const initialValues = {
  password: "",
  newPassword: "",
  confirmPassword: "",
};

export default function ActivateUserDialog({
  open,
  onOpenChange,
  userName,
  lang,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
  lang: string;
}) {
  const router = useRouter();
  const [isSubmitting, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const { t } = useTranslation(lang!, "form");

  const onSubmit = async (data: ActivateUserFormInput) => {
    setErrorMsg(null);
    startTransition(async () => {
      const { confirmPassword, ...otherData } = data;
      const res = await activateUser({
        userName,
        password: otherData.password,
        newPassword: otherData.newPassword,
      });
      if (!res.status) {
        setErrorMsg(res.message);
        toast.error(t(res.message));
      } else {
        const loginData = await signIn("credentials", {
          userName,
          password: data.newPassword,
        });
        if (loginData && loginData.ok) {
          router.push(loginData.url!);
        }
      }
    });
  };

  const defaultValues = useMemo<ActivateUserFormInput>(() => {
    return {
      password: "",
      newPassword: "",
      confirmPassword: "",
    };
  }, []);

  const form = useForm({
    resolver: zodResolver(ActivateUserFormSchema),
    defaultValues,
  });

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto no-scrollbar md:max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              <div className="flex flex-col items-center justify-center ">
                <h3 className="text-lg font-semibold text-gray-900 md:text-2xl">
                  {t("form-pick-password")}
                </h3>
              </div>
            </DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-1 gap-6"
            >
              <FormPassword<ActivateUserFormInput>
                fieldName="password"
                label="form-old-password"
                lang={lang}
                placeholder="form-placeholder-old-password"
                required
              />
              <FormPassword<ActivateUserFormInput>
                fieldName="newPassword"
                label="form-new-password"
                lang={lang}
                placeholder="form-new-password-placeholder"
                required
              />
              <FormPassword<ActivateUserFormInput>
                fieldName="confirmPassword"
                label="form-confirm-password"
                lang={lang}
                placeholder="form-placeholder-confirm-password"
                required
              />
              {errorMsg && <ErrorAlert lang={lang} message={errorMsg} />}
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
        </DialogContent>
      </Dialog>
    </>
  );
}
