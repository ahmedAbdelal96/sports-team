"use client";

import { createRegulation } from "@/actions/regulations/create-regulation";
import { deleteRegulationDocument } from "@/actions/regulations/delete-regulation-document";
import { updateRegulation } from "@/actions/regulations/update-regulation";
import { useTranslation } from "@/app/i18n/client";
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
import { Regulation } from "@/types/regulation";
import { Team } from "@/types/team";
import {
  RegulationFormInput,
  RegulationFormSchema,
} from "@/utils/validators/regulation.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const RegulationForm = ({
  record,
  lang,
  onOpenChange,
  teams,
}: {
  record?: Regulation;
  lang: string;
  onOpenChange: (open: boolean) => void;
  teams: Team[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const { t } = useTranslation(lang, "form");
  const isEditing = !!record;
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<string | null>(null);

  const onSubmit = async (data: RegulationFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();

      // Add form data
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("teamId", data.teamId);

      // Add document files
      if (data.documents && data.documents.length > 0) {
        for (let i = 0; i < data.documents.length; i++) {
          formData.append("documents", data.documents[i]);
        }
      }

      let res;
      if (record) {
        res = await updateRegulation(record.id, formData);
      } else {
        res = await createRegulation(formData);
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
        const response = await deleteRegulationDocument(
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

  const defaultValues = useMemo<RegulationFormInput>(() => {
    return {
      name: "",
      description: "",
      teamId: "",
      documents: [],
      ...(record
        ? {
            name: record.name || "",
            description: record.description || "",
            teamId: record.team?.id || "",
          }
        : {}),
    };
  }, [record]);

  const form = useForm<RegulationFormInput>({
    resolver: zodResolver(RegulationFormSchema),
    defaultValues,
  });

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
          className="grid grid-cols-1 gap-4"
        >
          <div className="col-span-full">
            <FormInput<RegulationFormInput>
              fieldName="name"
              label="form-name"
              type="text"
              lang={lang}
              placeholder="form-name-placeholder"
              required
            />
          </div>

          <div className="col-span-full">
            <FormTextarea<RegulationFormInput>
              fieldName="description"
              label="form-description"
              lang={lang}
              placeholder="form-description-placeholder"
              required
            />
          </div>

          <div className="col-span-full">
            <FormSelect<RegulationFormInput>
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
