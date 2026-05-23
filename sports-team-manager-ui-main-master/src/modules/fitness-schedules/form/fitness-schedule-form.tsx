"use client";

import { createFitnessSchedule } from "@/actions/fitness-schedule/create-fitness-schedule";
import { deleteFitnessScheduleDocument } from "@/actions/fitness-schedule/delete-fitness-schedule-document";
import { updateFitnessSchedule } from "@/actions/fitness-schedule/update-fitness-schedule";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Form } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { FitnessSchedule } from "@/types/fitness-schedule";
import { Team } from "@/types/team";
import { User } from "@/types/user";
import {
  FitnessScheduleFormInput,
  FitnessScheduleFormSchema,
} from "@/utils/validators/fitness-schedule.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { InfoCircledIcon, ReloadIcon } from "@radix-ui/react-icons";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const FitnessScheduleForm = ({
  record,
  lang,
  onOpenChange,
  teams,
  users,
}: {
  record?: FitnessSchedule;
  lang: string;
  onOpenChange: (open: boolean) => void;
  teams: Team[];
  users: User[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const { t } = useTranslation(lang, "form");
  const isEditing = !!record;
  const [selectedWeekDays, setSelectedWeekDays] = useState<string[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<string | null>(null);

  const weekDays = [
    "SATURDAY",
    "SUNDAY",
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
  ];

  const onSubmit = async (data: FitnessScheduleFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();

      // Add form data
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("teamId", data.teamId);
      formData.append("userId", data.userId);
      formData.append("startDate", data.startDate.toISOString());
      formData.append("endDate", data.endDate.toISOString());

      // Add week days
      if (selectedWeekDays.length > 0) {
        for (let i = 0; i < selectedWeekDays.length; i++) {
          formData.append("weekDays", selectedWeekDays[i]);
        }
      }

      // Add document files
      if (data.documents && data.documents.length > 0) {
        for (let i = 0; i < data.documents.length; i++) {
          formData.append("documents", data.documents[i]);
        }
      }

      let res;
      if (record) {
        res = await updateFitnessSchedule(record.id, formData);
      } else {
        res = await createFitnessSchedule(formData);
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
        const response = await deleteFitnessScheduleDocument(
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

  const defaultValues = useMemo<FitnessScheduleFormInput>(() => {
    return {
      name: "",
      description: "",
      teamId: "",
      userId: "",
      startDate: new Date(),
      endDate: new Date(),
      documents: [],
      ...(record
        ? {
            name: record.name || "",
            description: record.description || "",
            teamId: record.team?.id || "",
            userId: record.user?.id || "",
            startDate: record.startDate
              ? new Date(record.startDate)
              : new Date(),
            endDate: record.endDate ? new Date(record.endDate) : new Date(),
          }
        : {}),
    };
  }, [record]);

  // Initialize selected week days from record
  useEffect(() => {
    if (record && record.weekDays) {
      setSelectedWeekDays(record.weekDays);
    }
  }, [record]);

  const form = useForm<FitnessScheduleFormInput>({
    resolver: zodResolver(FitnessScheduleFormSchema),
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

  // Reset dependent fields when team changes, only if not in edit mode or team explicitly changed
  useEffect(() => {
    if (!isEditing || (isEditing && teamId !== record?.team?.id)) {
      form.setValue("userId", "");
    }
  }, [teamId, form, isEditing, record]);

  // Handle week day selection
  const handleWeekDayChange = (day: string) => {
    setSelectedWeekDays((prev) => {
      if (prev.includes(day)) {
        return prev.filter((d) => d !== day);
      } else {
        return [...prev, day];
      }
    });
  };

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
          <div className="col-span-full">
            <FormInput<FitnessScheduleFormInput>
              fieldName="name"
              label="form-name"
              type="text"
              lang={lang}
              placeholder="form-name-placeholder"
              required
            />
          </div>

          <div className="col-span-full">
            <FormTextarea<FitnessScheduleFormInput>
              fieldName="description"
              label="form-description"
              lang={lang}
              placeholder="form-description-placeholder"
              required
            />
          </div>

          <div className="space-y-1">
            <FormSelect<FitnessScheduleFormInput>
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

          <FormSelect<FitnessScheduleFormInput>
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

          <FormDate<FitnessScheduleFormInput>
            fieldName="startDate"
            label="form-start-date"
            lang={lang}
            required
          />

          <FormDate<FitnessScheduleFormInput>
            fieldName="endDate"
            label="form-end-date"
            lang={lang}
            required
          />

          <div className="col-span-full">
            <Label>{t("form-week-days")}</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="flex items-center space-x-2 border p-2 rounded-md"
                >
                  <Checkbox
                    id={`day-${day}`}
                    checked={selectedWeekDays.includes(day)}
                    onCheckedChange={() => handleWeekDayChange(day)}
                  />
                  <Label
                    htmlFor={`day-${day}`}
                    className="cursor-pointer text-sm font-normal"
                  >
                    {t(day)}
                  </Label>
                </div>
              ))}
            </div>
          </div>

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
