"use client";
import { createCamp } from "@/actions/camp/create-camp";
import { updateCamp } from "@/actions/camp/update-camp";
import { useTranslation } from "@/app/i18n/client";
import { FormDate } from "@/components/shared/fields/form-date";
import { FormFile } from "@/components/shared/fields/form-file";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { FormTextarea } from "@/components/shared/fields/form-textarea";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Camp } from "@/types/camp";
import { Team } from "@/types/team";
import { CampFormInput, CampFormSchema } from "@/utils/validators/camp.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const CampForm = ({
  record,
  lang,
  onOpenChange,
  teams,
}: {
  record?: Camp;
  lang: string;
  onOpenChange: (open: boolean) => void;
  teams: Team[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");
  const isEditing = !!record;

  const onSubmit = async (data: CampFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("teamId", data.teamId);
      formData.append("name", data.name);
      formData.append("description", data.description || "");
      formData.append("location", data.location);
      formData.append("startDate", data.startDate.toISOString());
      formData.append("endDate", data.endDate.toISOString());

      if (data.documents && data.documents.length > 0) {
        for (let i = 0; i < data.documents.length; i++) {
          formData.append("documents", data.documents[i]);
        }
      }

      let res;
      if (record) {
        res = await updateCamp(record.id, formData);
      } else {
        res = await createCamp(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues: CampFormInput = useMemo((): CampFormInput => {
    return {
      teamId: "",
      seasonId: "",
      name: "",
      description: "",
      location: "",
      startDate: new Date(),
      endDate: new Date(),
      ...(record
        ? {
            ...record,
            teamId: record?.team?.id,
            seasonId: record?.season?.id,
            startDate: record.startDate
              ? new Date(record.startDate)
              : new Date(),
            endDate: record.endDate ? new Date(record.endDate) : new Date(),
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(CampFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <FormSelect<CampFormInput>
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

        <FormInput<CampFormInput>
          fieldName="name"
          label="form-name"
          type="text"
          lang={lang}
          placeholder="form-camp-name-placeholder"
        />

        <FormInput<CampFormInput>
          fieldName="arabicName"
          label="form-arabic-name"
          type="text"
          lang={lang}
          placeholder="form-camp-name-placeholder"
        />

        <FormInput<CampFormInput>
          fieldName="location"
          label="form-location"
          type="text"
          lang={lang}
          placeholder="form-location-placeholder"
          required
        />

        <div className="md:col-span-2">
          <FormTextarea<CampFormInput>
            fieldName="description"
            label="form-description"
            lang={lang}
            placeholder="form-description-placeholder"
          />
        </div>

        <FormDate<CampFormInput>
          fieldName="startDate"
          label="form-start-date"
          lang={lang}
          required
        />

        <FormDate<CampFormInput>
          fieldName="endDate"
          label="form-end-date"
          lang={lang}
          required
        />

        <div className="md:col-span-2">
          <FormFile
            fieldName="documents"
            label="form-documents"
            lang={lang}
            maxFiles={5}
          />
        </div>

        <div className="md:col-span-2 flex justify-end">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && (
              <ReloadIcon className="mr-2 h-4 w-4 animate-spin" />
            )}
            {isEditing ? t("form-update") : t("form-create")}
          </Button>
        </div>
      </form>
    </Form>
  );
};
