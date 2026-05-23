"use client";

import { sendReminderDevice } from "@/actions/notification/send-reminder-device";
import { sendReminderTopic } from "@/actions/notification/send-reminder-topic";
import { useTranslation } from "@/app/i18n/client";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { FormTextarea } from "@/components/shared/fields/form-textarea";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { PermissionsEnum } from "@/data/permissions.enum";
import useClubs from "@/hooks/fetch/useClubs";
import useSports from "@/hooks/fetch/useSports";
import useTeams from "@/hooks/fetch/useTeams";
import useUsers from "@/hooks/fetch/useUsers";
import { usersPermissions } from "@/store/permissions-atom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAtom } from "jotai";
import { Bell } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";

const NotificationSchema = z
  .object({
    title: z.string().min(1, "Title is required"),
    body: z.string().min(1, "Message is required"),
    targetType: z.enum(["user", "team", "club", "sport", "all"]),
    targetId: z.string().optional(),
    topic: z.string().optional(),
    FCMToken: z.string().optional(),
  })
  .refine(
    (data) => {
      // targetId is required for all types except "all"
      if (data.targetType !== "all" && !data.targetId) {
        return false;
      }
      return true;
    },
    {
      message: "Target selection is required",
      path: ["targetId"],
    }
  );

type NotificationFormData = z.infer<typeof NotificationSchema>;

interface NotificationFormProps {
  lang: string;
}

export function NotificationForm({ lang }: NotificationFormProps) {
  const [userPermissions] = useAtom(usersPermissions);
  const { t } = useTranslation(lang, "form");
  const [open, setOpen] = useState(false);
  const [isSubmitting, startSubmitTransition] = useTransition();

  // Check if user is Super Admin
  const isSuperAdmin = userPermissions.includes(
    PermissionsEnum.owners_permissions
  );

  // Fetch data for dropdowns
  const { data: users } = useUsers("users", open);
  const { data: teams } = useTeams("teams", open);
  const { data: clubs } = useClubs("clubs", open && isSuperAdmin);
  const { data: sports } = useSports("sports", open && isSuperAdmin);

  const form = useForm<NotificationFormData>({
    resolver: zodResolver(NotificationSchema),
    defaultValues: {
      title: "",
      body: "",
      targetType: "user",
      targetId: "",
    },
  });

  const targetType = form.watch("targetType");

  const options = useMemo(() => {
    const options = [];
    if (userPermissions.includes(PermissionsEnum.owners_permissions)) {
      options.push({
        value: "all",
        label: t("everyone"),
      });
      options.push({
        value: "sport",
        label: t("specific-sport"),
      });
      options.push({
        value: "club",
        label: t("specific-club"),
      });
    }
    options.push({
      value: "team",
      label: t("specific-team"),
    });
    options.push({
      value: "user",
      label: t("specific-user"),
    });

    return options;
  }, [userPermissions, t]);

  const onSubmit = async (data: NotificationFormData) => {
    startSubmitTransition(async () => {
      try {
        let result: any = null;

        if (data.targetType === "user") {
          // For users, send FCMToken
          if (!data.targetId || data.targetId.length < 10) {
            toast.error(t("Selected user doesn't have a valid FCM token"));
            return;
          }
          const payload = {
            title: data.title,
            body: data.body,
            FCMToken: data.targetId, // targetId contains the user's FCM token
          };
          result = await sendReminderDevice(payload);
        } else if (data.targetType === "all") {
          // For all users, send topic
          const payload = {
            title: data.title,
            body: data.body,
            topic: "all", // Topic for all users
          };
          result = await sendReminderTopic(payload);
        } else {
          // For team, club, sport - send with ID as topic
          const payload = {
            title: data.title,
            body: data.body,
            topic: `${data.targetType}_${data.targetId}`, // e.g., "team_123", "club_456"
          };
          result = await sendReminderTopic(payload);
        }

        if (result?.status) {
          toast.success(t("notification-sent-successfully"));
          form.reset();
          setOpen(false);
        } else {
          toast.error(result?.message || t("Failed to send notification"));
        }
      } catch (error: any) {
        toast.error(error.message || t("An error occurred"));
      }
    });
  };

  const getTargetOptions = () => {
    const isArabic = lang === "ar";

    switch (targetType) {
      case "user":
        return (
          users
            ?.filter((user: any) => user.FCMToken) // Only show users with FCM tokens
            ?.map((user: any) => ({
              value: user.FCMToken,
              label: `${isArabic ? user.arabicName || user.name : user.name} (${
                user.email
              })`,
            })) || []
        );
      case "team":
        return (
          teams?.map((team: any) => ({
            value: team.id,
            label: isArabic ? team.arabicName || team.name : team.name,
          })) || []
        );
      case "club":
        return (
          clubs?.map((club: any) => ({
            value: club.id,
            label: isArabic ? club.arabicName || club.name : club.name,
          })) || []
        );
      case "sport":
        return (
          sports?.map((sport: any) => ({
            value: sport.id,
            label: isArabic ? sport.arabicName || sport.name : sport.name,
          })) || []
        );
      default:
        return [];
    }
  };

  const targetOptions = getTargetOptions();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Bell className={`h-4 w-4 ${lang === "ar" ? "ml-2" : "mr-2"}`} />
          {t("send-notification")}
        </Button>
      </DialogTrigger>
      <DialogContent
        className={`sm:max-w-[600px] ${lang === "ar" ? "rtl" : "ltr"}`}
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <DialogHeader>
          <DialogTitle>{t("send-notification")}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormInput<NotificationFormData>
              fieldName="title"
              label="notification-title"
              placeholder="enter-notification-title"
              lang={lang}
              type="text"
            />
            <FormTextarea<NotificationFormData>
              fieldName="body"
              label="notification-message"
              placeholder="enter-notification-message"
              lang={lang}
            />
            <FormSelect<NotificationFormData>
              fieldName="targetType"
              label="send-to"
              lang={lang}
              options={options}
              required={true}
              disabled={false}
              description={""}
            />

            {targetType !== "all" && (
              <>
                <FormSelect<NotificationFormData>
                  fieldName="targetId"
                  label={
                    targetType === "user"
                      ? t("select-user")
                      : targetType === "team"
                      ? t("select-team")
                      : targetType === "club"
                      ? t("select-club")
                      : targetType === "sport"
                      ? t("select-sport")
                      : ""
                  }
                  lang={lang}
                  options={targetOptions.map((option) => ({
                    value: option.value,
                    label: option.label,
                  }))}
                  required={true}
                  disabled={false}
                  description={
                    targetType === "user"
                      ? t("Only users with FCM tokens are shown")
                      : ""
                  }
                />
                {targetType === "user" && targetOptions.length === 0 && (
                  <p className="text-sm text-amber-600 dark:text-amber-400">
                    ⚠️{" "}
                    {t(
                      "No users with FCM tokens found. Users need to have the mobile app installed and logged in."
                    )}
                  </p>
                )}
              </>
            )}

            <div
              className={`flex justify-end gap-2 ${
                lang === "ar" ? "flex-row-reverse" : ""
              }`}
            >
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                {t("cancel")}
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? t("sending") : t("send-notification")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
