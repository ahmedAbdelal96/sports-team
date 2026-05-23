"use client";

import { createInjury } from "@/actions/injury/create-injury";
import { deleteInjuryDocument } from "@/actions/injury/delete-injury-document";
import { updateInjury } from "@/actions/injury/update-injury";
import { useTranslation } from "@/app/i18n/client";
import { FormDate } from "@/components/shared/fields/form-date";
import { FormFile } from "@/components/shared/fields/form-file";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { FormTextarea } from "@/components/shared/fields/form-textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { InjuryTypes } from "@/data/injury-types";
import { Camp } from "@/types/camp";
import { FitnessSchedule } from "@/types/fitness-schedule";
import { Injury } from "@/types/injury";
import { Match } from "@/types/match";
import { Team } from "@/types/team";
import { TrainingSession } from "@/types/training-session";
import { User } from "@/types/user";
import { formatDate } from "@/utils/format-date";
import {
  InjuryFormInput,
  InjuryFormSchema,
} from "@/utils/validators/injury-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { InfoCircledIcon, ReloadIcon } from "@radix-ui/react-icons";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const InjuryForm = ({
  record,
  lang,
  onOpenChange,
  teams,
  users,
  matches,
  trainingSessions,
  camps,
  fitnessSchedules,
}: {
  record?: Injury;
  lang: string;
  onOpenChange: (open: boolean) => void;
  teams: Team[];
  users: User[];
  matches: Match[];
  trainingSessions: TrainingSession[];
  camps: Camp[];
  fitnessSchedules: FitnessSchedule[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const { t } = useTranslation(lang, "form");
  const isEditing = !!record;
  const [injuryPlaceType, setInjuryPlaceType] = useState<string>("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<string | null>(null);

  // Severity options
  const severityOptions = Object.values(InjuryTypes).map((type) => ({
    value: type,
    label: type,
  }));

  // Set initial injury place type based on record
  useEffect(() => {
    if (record) {
      if (record.match) {
        setInjuryPlaceType("Match");
      } else if (record.trainingSession) {
        setInjuryPlaceType("Training Session");
      } else if (record.camp) {
        setInjuryPlaceType("Camp");
      } else if (record.fitnessSchedule) {
        setInjuryPlaceType("Fitness Schedule");
      }
    }
  }, [record]);

  const onSubmit = async (data: InjuryFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();

      // Add form data
      if (data.reason) {
        formData.append("reason", data.reason);
      }
      formData.append("treatmentDuration", data.treatmentDuration);
      formData.append("treatmentCost", data.treatmentCost.toString());
      formData.append("fromDate", data.fromDate.toISOString());
      formData.append("toDate", data.toDate.toISOString());
      formData.append("severity", data.severity);
      formData.append("teamId", data.teamId);
      formData.append("userId", data.userId);

      // Add injury place fields based on selection
      if (injuryPlaceType === "Match" && data.matchId) {
        formData.append("matchId", data.matchId);
      } else if (
        injuryPlaceType === "Training Session" &&
        data.trainingSessionId
      ) {
        formData.append("trainingSessionId", data.trainingSessionId);
      } else if (injuryPlaceType === "Camp" && data.campId) {
        formData.append("campId", data.campId);
      } else if (
        injuryPlaceType === "Fitness Schedule" &&
        data.fitnessScheduleId
      ) {
        formData.append("fitnessScheduleId", data.fitnessScheduleId);
      }

      // Add document files
      if (data.documents && data.documents.length > 0) {
        for (let i = 0; i < data.documents.length; i++) {
          formData.append("documents", data.documents[i]);
        }
      }

      let res;
      if (record) {
        res = await updateInjury(record.id, formData);
      } else {
        res = await createInjury(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }

      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  // Confirm document deletion
  const confirmDeleteDocument = (documentUrl: string) => {
    setDocumentToDelete(documentUrl);
    setShowDeleteConfirm(true);
  };

  // Handle document deletion
  const handleDeleteDocument = async () => {
    if (!record?.id || !documentToDelete) {
      return;
    }

    startDeleteTransition(async () => {
      try {
        const response = await deleteInjuryDocument(
          record.id,
          documentToDelete
        );

        if (response.status) {
          toast.success("Document deleted successfully");
          setShowDeleteConfirm(false);
          setDocumentToDelete(null);
        } else {
          toast.error(response.message || "Failed to delete document");
          setShowDeleteConfirm(false);
        }
      } catch (error) {
        console.error("Error deleting document:", error);
        toast.error("An error occurred while deleting the document");
        setShowDeleteConfirm(false);
      }
    });
  };

  const defaultValues = useMemo<InjuryFormInput>(() => {
    return {
      reason: "",
      treatmentDuration: "",
      treatmentCost: 0,
      fromDate: new Date(),
      toDate: new Date(),
      severity: InjuryTypes.MINOR,
      injuryPlace: "",
      trainingSessionId: "",
      matchId: "",
      campId: "",
      fitnessScheduleId: "",
      teamId: "",
      userId: "",
      documents: [],
      ...(record
        ? {
            reason: record.reason || "",
            treatmentDuration: record.treatmentDuration || "",
            treatmentCost: record.treatmentCost || 0,
            fromDate: record.fromDate ? new Date(record.fromDate) : new Date(),
            toDate: record.toDate ? new Date(record.toDate) : new Date(),
            severity: record.severity || InjuryTypes.MINOR,
            trainingSessionId: record.trainingSession?.id || "",
            matchId: record.match?.id || "",
            campId: record.camp?.id || "",
            fitnessScheduleId: record.fitnessSchedule?.id || "",
            teamId: record.team?.id || "",
            userId: record.user?.id || "",
          }
        : {}),
    };
  }, [record]);

  const form = useForm<InjuryFormInput>({
    resolver: zodResolver(InjuryFormSchema),
    defaultValues,
  });

  // Watch for fields to conditionally render parts of the form
  const teamId = form.watch("teamId");

  // Filter users based on selected team
  const filteredUsers = useMemo(() => {
    if (!teamId) return users;
    return users.filter(
      (user) =>
        user.teams?.some((team) => team.id === teamId) ||
        (isEditing && user.id === record?.user?.id)
    );
  }, [teamId, users, isEditing, record]);

  // Filter matches, training sessions, camps, and fitness schedules based on selected team
  const filteredMatches = useMemo(() => {
    if (!teamId) return matches;
    return matches.filter((match) => match.team?.id === teamId);
  }, [teamId, matches]);

  const filteredTrainingSessions = useMemo(() => {
    if (!teamId) return trainingSessions;
    return trainingSessions.filter((session) => session.team?.id === teamId);
  }, [teamId, trainingSessions]);

  const filteredCamps = useMemo(() => {
    if (!teamId) return camps;
    return camps.filter((camp) => camp.team?.id === teamId);
  }, [teamId, camps]);

  const filteredFitnessSchedules = useMemo(() => {
    if (!teamId) return fitnessSchedules;
    return fitnessSchedules.filter((schedule) => schedule.team?.id === teamId);
  }, [teamId, fitnessSchedules]);

  // Reset dependent fields when team changes
  useEffect(() => {
    if (!isEditing || (isEditing && teamId !== record?.team?.id)) {
      form.setValue("userId", "");
      form.setValue("matchId", "");
      form.setValue("trainingSessionId", "");
      form.setValue("campId", "");
      form.setValue("fitnessScheduleId", "");
    }
  }, [teamId, form, isEditing, record]);

  // Format document name for display
  const formatDocumentName = (path: string) => {
    // Extract filename from path
    const filename = path.split("/").pop() || path;
    // Limit to 20 characters
    return filename.length > 20 ? filename.substring(0, 17) + "..." : filename;
  };

  return (
    <>
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              document.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteDocument}
              disabled={isDeleting}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          <div className="space-y-1">
            <FormSelect<InjuryFormInput>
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

          <FormSelect<InjuryFormInput>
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

          <div className="col-span-full">
            <FormTextarea<InjuryFormInput>
              fieldName="reason"
              label="form-injury-reason"
              lang={lang}
              placeholder="form-injury-reason-placeholder"
            />
          </div>

          <FormSelect<InjuryFormInput>
            fieldName="severity"
            label="form-severity"
            lang={lang}
            placeholder="form-severity-placeholder"
            options={severityOptions}
            required
          />

          <FormInput<InjuryFormInput>
            fieldName="treatmentDuration"
            label="form-treatment-duration"
            type="text"
            lang={lang}
            placeholder="form-treatment-duration-placeholder"
            required
          />

          <FormInput<InjuryFormInput>
            fieldName="treatmentCost"
            label="form-treatment-cost"
            type="number"
            lang={lang}
            placeholder="form-treatment-cost-placeholder"
            required
          />

          <FormDate<InjuryFormInput>
            fieldName="fromDate"
            label="form-from-date"
            lang={lang}
            required
          />

          <FormDate<InjuryFormInput>
            fieldName="toDate"
            label="form-to-date"
            lang={lang}
            required
          />

          <div className="col-span-full">
            <Label>{t("form-injury-place")}</Label>
            <RadioGroup
              className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-2"
              value={injuryPlaceType}
              onValueChange={setInjuryPlaceType}
            >
              <div className="flex items-center space-x-2 border p-2 rounded-md">
                <RadioGroupItem value="Match" id="match" />
                <Label htmlFor="match" className="cursor-pointer">
                  {t("form-match")}
                </Label>
              </div>
              <div className="flex items-center space-x-2 border p-2 rounded-md">
                <RadioGroupItem value="Training Session" id="training" />
                <Label htmlFor="training" className="cursor-pointer">
                  {t("form-training-session")}
                </Label>
              </div>
              <div className="flex items-center space-x-2 border p-2 rounded-md">
                <RadioGroupItem value="Camp" id="camp" />
                <Label htmlFor="camp" className="cursor-pointer">
                  {t("form-camp")}
                </Label>
              </div>
              <div className="flex items-center space-x-2 border p-2 rounded-md">
                <RadioGroupItem value="Fitness Schedule" id="fitness" />
                <Label htmlFor="fitness" className="cursor-pointer">
                  {t("form-fitness-schedule")}
                </Label>
              </div>
            </RadioGroup>
          </div>

          {injuryPlaceType === "Match" && (
            <div className="col-span-full">
              <FormSelect<InjuryFormInput>
                fieldName="matchId"
                label="form-match"
                lang={lang}
                placeholder={
                  !teamId ? "form-select-team-first" : "form-match-placeholder"
                }
                options={filteredMatches.map((match) => ({
                  value: match.id,
                  label: `${match.name} (${formatDate(
                    match.date,
                    "DD MMM, YYYY",
                    lang
                  )})`,
                }))}
                disabled={!teamId}
              />
            </div>
          )}

          {injuryPlaceType === "Training Session" && (
            <div className="col-span-full">
              <FormSelect<InjuryFormInput>
                fieldName="trainingSessionId"
                label="form-training-session"
                lang={lang}
                placeholder={
                  !teamId
                    ? "form-select-team-first"
                    : "form-training-session-placeholder"
                }
                options={filteredTrainingSessions.map((session) => ({
                  value: session.id,
                  label: `${session.name} (${formatDate(
                    session.startDate,
                    "DD MMM, YYYY",
                    lang
                  )})`,
                }))}
                disabled={!teamId}
              />
            </div>
          )}

          {injuryPlaceType === "Camp" && (
            <div className="col-span-full">
              <FormSelect<InjuryFormInput>
                fieldName="campId"
                label="form-camp"
                lang={lang}
                placeholder={
                  !teamId ? "form-select-team-first" : "form-camp-placeholder"
                }
                options={filteredCamps.map((camp) => ({
                  value: camp.id,
                  label: `${camp.name} (${formatDate(
                    camp.startDate,
                    "DD MMM, YYYY",
                    lang
                  )})`,
                }))}
                disabled={!teamId}
              />
            </div>
          )}

          {injuryPlaceType === "Fitness Schedule" && (
            <div className="col-span-full">
              <FormSelect<InjuryFormInput>
                fieldName="fitnessScheduleId"
                label="form-fitness-schedule"
                lang={lang}
                placeholder={
                  !teamId
                    ? "form-select-team-first"
                    : "form-fitness-schedule-placeholder"
                }
                options={filteredFitnessSchedules.map((schedule) => ({
                  value: schedule.id,
                  label: `${schedule.name} (${formatDate(
                    schedule.startDate,
                    "DD MMM, YYYY",
                    lang
                  )})`,
                }))}
                disabled={!teamId}
              />
            </div>
          )}

          <div className="col-span-full">
            <FormFile
              fieldName="documents"
              label={isEditing ? "form-add-documents" : "form-documents"}
              lang={lang}
              placeholder="form-documents-placeholder"
              maxFiles={5}
            />
          </div>

          <div className="flex justify-end gap-2 col-span-full">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <ReloadIcon className="mx-2 animate-spin" />}
              {record ? t("form-update") : t("form-submit")}
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
};
