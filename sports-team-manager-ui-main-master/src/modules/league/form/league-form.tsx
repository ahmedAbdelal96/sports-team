"use client";
import { createLeague } from "@/actions/league/create-league";
import { updateLeague } from "@/actions/league/update-league";
import { useTranslation } from "@/app/i18n/client";
import { FormDateTime } from "@/components/shared/fields/form-datetime";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { League } from "@/types/league";
import { Team } from "@/types/team";
import {
  LeagueFormInput,
  LeagueFormSchema,
} from "@/utils/validators/league.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const LeagueForm = ({
  record,
  lang,
  onOpenChange,
  teams,
}: {
  record?: League;
  lang: string;
  onOpenChange: (open: boolean) => void;
  teams: Team[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: LeagueFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("teamId", data.teamId);
      if (data.name) formData.append("name", data.name);
      if (data.arabicName) formData.append("arabicName", data.arabicName);
      if (data.location) formData.append("location", data.location);
      formData.append("startDate", data.startDate.toISOString());
      formData.append("endDate", data.endDate.toISOString());

      let res;
      if (record) {
        res = await updateLeague(record.id, formData);
      } else {
        res = await createLeague(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<LeagueFormInput>(() => {
    return {
      teamId: "",
      name: undefined,
      arabicName: undefined,
      startDate: undefined,
      endDate: undefined,
      location: undefined,
      ...(record
        ? {
            ...record,
            teamId: record.team?.id || "",
            startDate: record.startDate
              ? new Date(record.startDate)
              : undefined,
            endDate: record.endDate ? new Date(record.endDate) : undefined,
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(LeagueFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <FormSelect<LeagueFormInput>
          fieldName="teamId"
          label="form-team"
          lang={lang}
          placeholder="form-team-placeholder"
          options={teams.map((team) => ({
            value: team.id,
            label: lang === "ar" ? team.arabicName || team.name : team.name,
          }))}
          required
        />

        <FormInput<LeagueFormInput>
          fieldName="name"
          label="form-name"
          type="text"
          lang={lang}
          placeholder="form-name-placeholder"
        />

        <FormInput<LeagueFormInput>
          fieldName="arabicName"
          label="form-arabic-name"
          type="text"
          lang={lang}
          placeholder="form-arabic-name-placeholder"
        />

        <FormDateTime<LeagueFormInput>
          fieldName="startDate"
          label="form-start-date"
          lang={lang}
          required
        />

        <FormDateTime<LeagueFormInput>
          fieldName="endDate"
          label="form-end-date"
          lang={lang}
          required
        />

        <FormSelect<LeagueFormInput>
          fieldName="location"
          label="form-league-location"
          lang={lang}
          placeholder="form-league-location-placeholder"
          options={[
            { value: "LOCAL", label: t("league-location-local") },
            { value: "GLOBAL", label: t("league-location-global") },
          ]}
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
