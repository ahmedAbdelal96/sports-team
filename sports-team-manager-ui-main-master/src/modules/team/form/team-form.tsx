"use client";
import { createTeam } from "@/actions/team/create-team";
import { updateTeam } from "@/actions/team/update-team";
import { useTranslation } from "@/app/i18n/client";
import { FormAvatar } from "@/components/shared/fields/form-avatar";
import { FormCombobox } from "@/components/shared/fields/form-combo-box";
import { FormDate } from "@/components/shared/fields/form-date";
import { FormInput } from "@/components/shared/fields/form-input";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Club } from "@/types/club";
import { Sport } from "@/types/sport";
import { Team } from "@/types/team";
import { TeamFormInput, TeamFormSchema } from "@/utils/validators/team.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const TeamForm = ({
  record,
  lang,
  onOpenChange,
  clubs,
  sports,
}: {
  record?: Team;
  clubs: Club[];
  sports: Sport[];
  lang: string;
  onOpenChange: (open: boolean) => void;
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: TeamFormInput) => {
    console.log(data);
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("arabicName", data.arabicName);
      formData.append("clubId", data.clubId);
      formData.append("sportId", data.sportId);
      formData.append(
        "subscriptionStart",
        data.subscriptionStart.toISOString()
      );
      formData.append("subscriptionEnd", data.subscriptionEnd.toISOString());
      if (data.logo) {
        formData.append("logo", data.logo);
      }
      let res;
      if (record) {
        res = await updateTeam(record.id, formData);
      } else {
        res = await createTeam(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<TeamFormInput>(() => {
    return {
      name: "",
      ...(record
        ? {
            ...record,
            logo: record.logo || null,
            subscriptionStart: record.subscriptionStart
              ? new Date(record.subscriptionStart)
              : null,
            subscriptionEnd: record.subscriptionEnd
              ? new Date(record.subscriptionEnd)
              : null,
            clubId: record.club?.id,
            sportId: record.sport?.id,
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(TeamFormSchema),
    defaultValues,
  });

  const startYear = form.watch("subscriptionStart");
  const endYear = form.watch("subscriptionEnd");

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
        <FormInput<TeamFormInput>
          fieldName="name"
          label="form-englishName"
          type="text"
          lang={lang}
          placeholder="form-englishName-placeholder"
          required
        />
        <FormInput<TeamFormInput>
          fieldName="arabicName"
          label="form-arabicName"
          type="text"
          lang={lang}
          placeholder="form-arabicName-placeholder"
          required
        />
        <FormCombobox<TeamFormInput>
          fieldName="clubId"
          label="form-club"
          lang={lang}
          placeholder="form-club-placeholder"
          required
          options={clubs.map((club) => ({
            label: lang === "ar" ? club.arabicName || club.name : club.name,
            value: club.id,
          }))}
        />
        <FormCombobox<TeamFormInput>
          fieldName="sportId"
          label="form-sport"
          lang={lang}
          placeholder="form-sport-placeholder"
          required
          options={sports.map((sport) => ({
            label: lang === "ar" ? sport.arabicName || sport.name : sport.name,
            value: sport.id,
          }))}
        />
        <FormDate<TeamFormInput>
          fieldName="subscriptionStart"
          label="form-subscriptionStart"
          lang={lang}
          required
          // minues 5 years from now
          fromYear={
            new Date(new Date().setFullYear(new Date().getFullYear() - 5))
          }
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
        <FormDate<TeamFormInput>
          fieldName="subscriptionEnd"
          label="form-subscriptionEnd"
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
