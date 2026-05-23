"use client";
import { createPenalty } from "@/actions/penalty/create-penalty";
import { updatePenalty } from "@/actions/penalty/update-penalty";
import { useTranslation } from "@/app/i18n/client";
import { FormDateTime } from "@/components/shared/fields/form-datetime";
import { FormFile } from "@/components/shared/fields/form-file";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { PenaltyType, PenaltyTypeLabels } from "@/data/PenaltyType.enum";
import { Match } from "@/types/match";
import { Penalty } from "@/types/penalty";
import { Team } from "@/types/team";
import { User } from "@/types/user";
import {
  PenaltyFormInput,
  PenaltyFormSchema,
} from "@/utils/validators/penalty.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { InfoCircledIcon, ReloadIcon } from "@radix-ui/react-icons";
import { useEffect, useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const PenaltyForm = ({
  record,
  lang,
  onOpenChange,
  teams,
  users,
  matches,
}: {
  record?: Penalty;
  lang: string;
  onOpenChange: (open: boolean) => void;
  teams: Team[];
  users: User[];
  matches: Match[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");
  const isEditing = !!record;

  const onSubmit = async (data: PenaltyFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("teamId", data.teamId);
      formData.append("userId", data.userId);
      formData.append("penaltyType", data.penaltyType);
      formData.append("reason", data.reason);
      formData.append("resolutionDate", data.resolutionDate.toISOString());
      formData.append("playground", data.playground);
      if (data.matchId) {
        formData.append("matchId", data.matchId);
      }
      if (data.fromDate) {
        formData.append("fromDate", data.fromDate.toISOString());
      }
      if (data.toDate) {
        formData.append("toDate", data.toDate.toISOString());
      }
      if (data.fineAmount) {
        formData.append("fineAmount", data.fineAmount.toString());
      }
      if (data.documents && data.documents.length > 0) {
        for (let i = 0; i < data.documents.length; i++) {
          formData.append("documents", data.documents[i]);
        }
      }
      let res;
      if (record) {
        res = await updatePenalty(record.id, formData);
      } else {
        res = await createPenalty(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues: PenaltyFormInput = useMemo((): PenaltyFormInput => {
    return {
      teamId: "",
      userId: "",
      reason: "",
      resolutionDate: new Date(),
      penaltyType: "",
      playground: "",
      matchId: undefined,
      fromDate: undefined,
      toDate: undefined,
      fineAmount: 0,
      ...(record
        ? {
            ...record,
            teamId: record?.team?.id,
            userId: record?.user?.id,
            matchId: record?.match?.id,
            resolutionDate: record.resolutionDate
              ? new Date(record.resolutionDate)
              : undefined,
            fromDate: record.fromDate ? new Date(record.fromDate) : undefined,
            toDate: record.toDate ? new Date(record.toDate) : undefined,
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(PenaltyFormSchema),
    defaultValues,
  });

  // Watch for fields to conditionally render parts of the form
  const teamId = form.watch("teamId");
  const penaltyType = form.watch("penaltyType");

  // Filter users based on selected team
  const filteredUsers = useMemo(() => {
    if (!teamId) return users;
    return users.filter(
      (user) =>
        user.teams?.some((team) => team.id === teamId) ||
        (isEditing && user.id === record?.user?.id)
    );
  }, [teamId, users, isEditing, record]);

  // Filter matches based on selected team
  const filteredMatches = useMemo(() => {
    if (!teamId) return matches;
    return matches.filter(
      (match) =>
        match.team?.id === teamId ||
        (isEditing && match.id === record?.match?.id)
    );
  }, [teamId, matches, isEditing, record]);

  // Reset dependent fields when team changes, only if not in edit mode or team explicitly changed
  useEffect(() => {
    if (!isEditing || (isEditing && teamId !== record?.team?.id)) {
      form.setValue("userId", undefined);
      form.setValue("matchId", undefined);
    }
  }, [teamId, form, isEditing, record]);

  // Generate penalty type options
  const penaltyTypeOptions = Object.values(PenaltyType).map((type) => ({
    value: type,
    label: PenaltyTypeLabels[type],
  }));

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {!isEditing && (
          <div className="space-y-1">
            <FormSelect<PenaltyFormInput>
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
            {!teamId && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1 ml-1">
                <InfoCircledIcon className="h-3 w-3" />
                <span>{t("form-select-team-first-hint")}</span>
              </div>
            )}
          </div>
        )}

        {!isEditing && (
          <FormSelect<PenaltyFormInput>
            fieldName="userId"
            label="form-user"
            lang={lang}
            placeholder={
              !teamId ? "form-select-team-first" : "form-user-placeholder"
            }
            options={filteredUsers.map((user) => ({
              value: user.id,
              label: lang === "ar" ? user.arabicName || user.name : user.name,
            }))}
            disabled={!teamId}
            required
          />
        )}

        <FormSelect<PenaltyFormInput>
          fieldName="penaltyType"
          label="form-penalty-type"
          lang={lang}
          placeholder="form-penalty-type-placeholder"
          options={penaltyTypeOptions}
          required
        />

        <FormInput<PenaltyFormInput>
          fieldName="reason"
          label="form-reason"
          type="text"
          lang={lang}
          placeholder="form-reason-placeholder"
          required
        />

        <FormDateTime<PenaltyFormInput>
          fieldName="resolutionDate"
          label="form-resolution-date"
          lang={lang}
          required
        />

        <FormInput<PenaltyFormInput>
          fieldName="playground"
          label="form-playground"
          type="text"
          lang={lang}
          placeholder="form-playground-placeholder"
          required
        />

        <FormSelect<PenaltyFormInput>
          fieldName="matchId"
          label="form-match"
          lang={lang}
          placeholder={
            !teamId ? "form-select-team-first" : "form-match-placeholder"
          }
          options={filteredMatches.map((match) => ({
            value: match.id,
            label: `${match.name} (${new Date(
              match.date
            ).toLocaleDateString()})`,
          }))}
          disabled={!teamId}
        />

        {penaltyType === PenaltyType.SUSPENSIONS && (
          <>
            <FormDateTime<PenaltyFormInput>
              fieldName="fromDate"
              label="form-from-date"
              lang={lang}
              required
            />

            <FormDateTime<PenaltyFormInput>
              fieldName="toDate"
              label="form-to-date"
              lang={lang}
              required
            />
          </>
        )}

        {penaltyType === PenaltyType.FINES && (
          <FormInput<PenaltyFormInput>
            fieldName="fineAmount"
            label="form-fine-amount"
            type="number"
            lang={lang}
            placeholder="form-fine-amount-placeholder"
            required
          />
        )}

        <div className="col-span-full">
          <FormFile
            fieldName="documents"
            label="form-documents"
            lang={lang}
            placeholder="form-documents-placeholder"
            maxFiles={5}
          />
        </div>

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
