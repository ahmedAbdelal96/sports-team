"use client";

import { changePasswordAdmin } from "@/actions/auth/change-password-admin";
import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { User } from "@/types/user";
import {
  PasswordAdminChangeFormInput,
  passwordAdminChangeFormSchema,
} from "@/utils/validators/password-admin-change.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

interface PasswordChangeTabProps {
  user: User;
  lang?: string;
}

export function PasswordChangeTab({
  user,
  lang = "en",
}: PasswordChangeTabProps) {
  const { t } = useTranslation(lang, "common");
  const [isPending, startTransition] = useTransition();

  const form = useForm<PasswordAdminChangeFormInput>({
    resolver: zodResolver(passwordAdminChangeFormSchema),
    defaultValues: {
      password: "",
      confirmedPassword: "",
    },
  });

  const onSubmit = (data: PasswordAdminChangeFormInput) => {
    startTransition(async () => {
      try {
        const response = await changePasswordAdmin({
          userId: user.id,
          password: data.password,
        });

        if (response?.status === false) {
          toast.error(response.message || "Failed to change password");
        } else {
          toast.success("Password changed successfully");
          form.reset();
        }
      } catch (error) {
        toast.error("An error occurred while changing password");
      }
    });
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {t("Change Password")}
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          {t("Update password for")} {user.name}
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("New Password")}</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder={t("Enter new password")}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmedPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Confirm Password")}</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder={t("Confirm new password")}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="pt-4">
            <Button
              lang={lang}
              className="w-full"
              type="submit"
              disabled={isPending}
            >
              {t("Change Password")}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
