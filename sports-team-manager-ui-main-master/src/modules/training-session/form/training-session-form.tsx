"use client";
import { createTrainingSession } from "@/actions/training-session/create-training-session";
import { updateTrainingSession } from "@/actions/training-session/update-training-session";
import { useTranslation } from "@/app/i18n/client";
import { FormDateTime } from "@/components/shared/fields/form-datetime";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { FormTextarea } from "@/components/shared/fields/form-textarea";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { TrainingSessionStatus } from "@/data/training-session-status.enum";
import { Hall } from "@/types/hall";
import { Team } from "@/types/team";
import { TrainingSession } from "@/types/training-session";
import {
  TrainingSessionFormInput,
  TrainingSessionFormSchema,
} from "@/utils/validators/training-session.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const TrainingSessionForm = ({
  record,
  lang,
  onOpenChange,
  halls,
  teams,
}: {
  record?: TrainingSession;
  lang: string;
  onOpenChange: (open: boolean) => void;
  halls: Hall[];
  teams: Team[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");

  const onSubmit = async (data: TrainingSessionFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("teamId", data.teamId);
      formData.append("hallId", data.hallId);
      formData.append("startDate", data.startDate.toISOString());
      formData.append("endDate", data.endDate.toISOString());
      formData.append("status", data.status);

      if (data.name) {
        formData.append("name", data.name);
      }

      if (data.description) {
        formData.append("description", data.description);
      }

      let res;
      if (record) {
        res = await updateTrainingSession(record.id, formData);
      } else {
        res = await createTrainingSession(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<TrainingSessionFormInput>(() => {
    return {
      teamId: "",
      hallId: "",
      startDate: undefined,
      endDate: undefined,
      name: "",
      description: "",
      status: TrainingSessionStatus.SCHEDULED,
      ...(record
        ? {
            ...record,
            teamId: record.team?.id || "",
            hallId: record.hall?.id || "",
            startDate: record.startDate
              ? new Date(record.startDate)
              : undefined,
            endDate: record.endDate ? new Date(record.endDate) : undefined,
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(TrainingSessionFormSchema),
    defaultValues,
  });

  const statusOptions = useMemo(() => {
    return Object.values(TrainingSessionStatus).map((status) => ({
      value: status,
      label: t(`training-session-status-${status.toLowerCase()}`),
    }));
  }, [t]);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <FormSelect<TrainingSessionFormInput>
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

        <FormSelect<TrainingSessionFormInput>
          fieldName="hallId"
          label="form-hall"
          lang={lang}
          placeholder="form-hall-placeholder"
          options={halls.map((hall) => ({
            value: hall.id,
            label: hall.name,
          }))}
          required
        />

        <FormDateTime<TrainingSessionFormInput>
          fieldName="startDate"
          label="form-start-date"
          lang={lang}
          required
        />

        <FormDateTime<TrainingSessionFormInput>
          fieldName="endDate"
          label="form-end-date"
          lang={lang}
          required
        />

        <div className="col-span-full">
          <FormInput<TrainingSessionFormInput>
            fieldName="name"
            label="form-name"
            type="text"
            lang={lang}
            placeholder="form-name-placeholder"
          />
        </div>

        <div className="col-span-full">
          <FormTextarea<TrainingSessionFormInput>
            fieldName="description"
            label="form-description"
            lang={lang}
            placeholder="form-description-placeholder"
          />
        </div>

        <FormSelect<TrainingSessionFormInput>
          fieldName="status"
          label="form-status"
          lang={lang}
          placeholder="form-status-placeholder"
          options={statusOptions}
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
