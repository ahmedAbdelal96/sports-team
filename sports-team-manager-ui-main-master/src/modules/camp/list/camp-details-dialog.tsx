"use client";

import { deleteCampTraining } from "@/actions/camp-training/delete-camp-training";
import { deleteCampDocument } from "@/actions/camp/delete-camp-document";
import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DynamicDialog } from "@/components/ui/forms/create-dialog";
import { DeleteDialog } from "@/components/ui/forms/delete-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PermissionsEnum } from "@/data/permissions.enum";
import { usersPermissions } from "@/store/permissions-atom";
import { formatDate } from "@/utils/format-date";
import { hasRequiredPermissions } from "@/utils/has-required-permissions";
import { useAtom } from "jotai";
import {
  Calendar,
  Clock,
  Download,
  Edit,
  ExternalLink,
  FileText,
  MapPin,
  PlusCircle,
  Tent,
  Timer,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FaFile,
  FaFileAlt,
  FaFileImage,
  FaFilePdf,
  FaFileWord,
} from "react-icons/fa";
import { CampTrainingForm } from "../form/camp-training-form";

interface CampDetailsDialogProps {
  camp: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
}

export function CampDetailsDialog({
  camp,
  open,
  onOpenChange,
  lang,
}: CampDetailsDialogProps) {
  const { t } = useTranslation(lang, "camp");
  const [userPermissions] = useAtom(usersPermissions);
  const {
    id,
    name,
    description,
    team,
    season,
    location,
    startDate,
    endDate,
    documents,
    campTrainings,
    createdAt,
  } = camp;

  // State variables for document management
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(
    documents && documents.length > 0 ? documents[0] : null
  );
  const [documentsList, setDocumentsList] = useState<string[]>(documents || []);

  // State variables for camp training
  const [openTrainingForm, setOpenTrainingForm] = useState(false);
  const [editingTraining, setEditingTraining] = useState(null);
  const [trainingToDelete, setTrainingToDelete] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  // Handle document deletion
  const handleDeleteDocument = async (documentUrl: string) => {
    try {
      setIsDeleting(true);
      const res = await deleteCampDocument(id, documentUrl);

      if (res.status) {
        toast.success(t("document-deleted"));

        // Update local state
        const updatedDocuments = documentsList.filter(
          (doc) => doc !== documentUrl
        );
        setDocumentsList(updatedDocuments);

        // If the deleted document was selected, select another one
        if (selectedDocument === documentUrl && updatedDocuments.length > 0) {
          setSelectedDocument(updatedDocuments[0]);
        } else if (updatedDocuments.length === 0) {
          setSelectedDocument(null);
        }
      } else {
        toast.error(t("document-not-deleted"));
      }
    } catch (error) {
      console.error("Failed to delete document:", error);
      toast.error(t("error-deleting-document"));
    } finally {
      setIsDeleting(false);
    }
  };

  // Handle opening training form for edit
  const handleEditTraining = (training: any) => {
    setEditingTraining(training);
    setOpenTrainingForm(true);
  };

  // Handle delete training dialog
  const handleDeleteTraining = (training: any) => {
    setTrainingToDelete(training);
    setOpenDeleteDialog(true);
  };

  // Get file icon based on file extension
  const getFileIcon = (filename: string) => {
    const extension = filename.split(".").pop()?.toLowerCase();

    switch (extension) {
      case "pdf":
        return <FaFilePdf className="h-5 w-5 text-red-500" />;
      case "doc":
      case "docx":
        return <FaFileWord className="h-5 w-5 text-blue-500" />;
      case "jpg":
      case "jpeg":
      case "png":
      case "gif":
        return <FaFileImage className="h-5 w-5 text-green-500" />;
      case "txt":
        return <FaFileAlt className="h-5 w-5 text-gray-500" />;
      default:
        return <FaFile className="h-5 w-5 text-gray-500" />;
    }
  };

  // Format document name for display
  const formatDocumentName = (path: string) => {
    // Extract filename from path
    const filename = path.split("/").pop() || path;
    // Limit to 20 characters
    return filename.length > 20 ? filename.substring(0, 17) + "..." : filename;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:max-w-3xl max-h-[85vh]">
        <ScrollArea className="h-full max-h-[calc(85vh-40px)] pr-4">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <Tent className="h-5 w-5 text-violet-500" />
              <DialogTitle className="text-xl font-semibold">
                {name}
              </DialogTitle>
            </div>
            {location && (
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {location}
              </p>
            )}
          </DialogHeader>

          <div className="mt-4 space-y-6">
            {/* Camp Info Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">{t("camp-details")}</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("team")}</p>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {team?.name || t("none")}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("season")}</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {season?.name || t("none")}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    {t("start-date")}
                  </p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {formatDate(startDate, "DD MMM, YYYY", lang)}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    {t("end-date")}
                  </p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {formatDate(endDate, "DD MMM, YYYY", lang)}
                    </span>
                  </div>
                </div>
              </div>
              {description && (
                <div className="space-y-1 mt-2">
                  <p className="text-sm text-muted-foreground">
                    {t("description")}
                  </p>
                  <p className="text-sm">{description}</p>
                </div>
              )}
            </div>

            {/* Documents Section */}
            {documentsList && documentsList.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-medium flex items-center gap-2">
                    <FileText className="h-5 w-5 text-violet-500" />
                    {t("documents")}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Document Preview */}
                    <div className="border rounded-lg overflow-hidden p-4 bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center min-h-[200px]">
                      {selectedDocument && (
                        <>
                          <div className="flex flex-col items-center justify-center p-4 gap-3">
                            {getFileIcon(selectedDocument)}
                            <span className="text-center font-medium break-all">
                              {formatDocumentName(selectedDocument)}
                            </span>
                          </div>
                          <div className="flex gap-2 mt-4">
                            <Button size="sm" variant="outline" asChild>
                              <a
                                href={`${selectedDocument}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                              >
                                <Download className="h-4 w-4 mr-2" />
                                {t("download")}
                              </a>
                            </Button>
                            <Button size="sm" asChild>
                              <a
                                href={`${selectedDocument}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="h-4 w-4 mr-2" />
                                {t("view")}
                              </a>
                            </Button>
                          </div>
                          {hasRequiredPermissions(userPermissions, [
                            PermissionsEnum.edit_camps,
                          ]) && (
                            <div className="mt-4">
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() =>
                                  handleDeleteDocument(selectedDocument)
                                }
                                disabled={isDeleting}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                {isDeleting ? t("deleting") : t("delete")}
                              </Button>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    {/* Document List */}
                    <div className="border rounded-lg overflow-hidden">
                      <div className="p-3 bg-gray-100 dark:bg-gray-800 border-b">
                        <h4 className="font-medium">{t("all-documents")}</h4>
                      </div>
                      <div className="max-h-[200px] overflow-y-auto">
                        {documentsList.map((doc: string, index: number) => (
                          <div
                            key={index}
                            className={`p-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer border-b last:border-b-0 ${
                              selectedDocument === doc
                                ? "bg-blue-50 dark:bg-blue-900/20"
                                : ""
                            }`}
                            onClick={() => setSelectedDocument(doc)}
                          >
                            {getFileIcon(doc)}
                            <span className="truncate flex-1">
                              {formatDocumentName(doc)}
                            </span>
                            {hasRequiredPermissions(userPermissions, [
                              PermissionsEnum.edit_camps,
                            ]) && (
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-7 w-7 text-red-500 opacity-0 group-hover:opacity-100 hover:opacity-100 focus:opacity-100"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteDocument(doc);
                                }}
                                disabled={isDeleting}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Camp Trainings Section */}
            <Separator />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-purple-500" />
                  {t("camp-trainings")}
                </h3>
                {hasRequiredPermissions(userPermissions, [
                  PermissionsEnum.create_camps,
                ]) && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setEditingTraining(null);
                      setOpenTrainingForm(true);
                    }}
                  >
                    <PlusCircle className="h-4 w-4 mr-2" />
                    {t("add-training")}
                  </Button>
                )}
              </div>

              {/* Training Form Dialog */}
              <DynamicDialog
                title={
                  editingTraining
                    ? "form-update-camp-training-title"
                    : "form-create-camp-training-title"
                }
                description={"form-camp-training-description"}
                triggerLabel=""
                lang={lang}
                showTrigger={false}
                open={openTrainingForm}
                onOpenChange={setOpenTrainingForm}
              >
                <CampTrainingForm
                  lang={lang}
                  record={editingTraining}
                  campId={id}
                  onOpenChange={setOpenTrainingForm}
                />
              </DynamicDialog>

              {/* Delete Training Dialog */}
              {trainingToDelete && (
                <DeleteDialog
                  open={openDeleteDialog}
                  onOpenChange={setOpenDeleteDialog}
                  records={[trainingToDelete]}
                  showTrigger={false}
                  onSuccess={() => {
                    setTrainingToDelete(null);
                    // Reload data or update local state here if needed
                  }}
                  lang={lang}
                  handleOnDelete={deleteCampTraining}
                />
              )}

              {/* Trainings Table */}
              {campTrainings && campTrainings.length > 0 ? (
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t("name")}</TableHead>
                        <TableHead>{t("date")}</TableHead>
                        <TableHead>{t("duration")}</TableHead>
                        {hasRequiredPermissions(userPermissions, [
                          PermissionsEnum.edit_camps,
                          PermissionsEnum.delete_camps,
                        ]) && (
                          <TableHead className="w-20 text-right">
                            {t("actions")}
                          </TableHead>
                        )}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {campTrainings.map((training: any) => (
                        <TableRow key={training.id}>
                          <TableCell className="font-medium">
                            <div className="max-w-[200px]">
                              <div className="truncate">{training.name}</div>
                              {training.description && (
                                <div className="text-xs text-muted-foreground truncate">
                                  {training.description}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                              <span>
                                {formatDate(
                                  training.startDate,
                                  "DD MMM, YYYY",
                                  lang
                                )}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>
                                {formatDate(
                                  training.startDate,
                                  "hh:mm A",
                                  lang
                                )}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5">
                              <Timer className="h-3.5 w-3.5 text-muted-foreground" />
                              <span>
                                {training.duration} {t("minutes")}
                              </span>
                            </div>
                          </TableCell>
                          {(hasRequiredPermissions(userPermissions, [
                            PermissionsEnum.edit_camps,
                          ]) ||
                            hasRequiredPermissions(userPermissions, [
                              PermissionsEnum.delete_camps,
                            ])) && (
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                {hasRequiredPermissions(userPermissions, [
                                  PermissionsEnum.edit_camps,
                                ]) && (
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => handleEditTraining(training)}
                                  >
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                )}
                                {hasRequiredPermissions(userPermissions, [
                                  PermissionsEnum.delete_camps,
                                ]) && (
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                    onClick={() =>
                                      handleDeleteTraining(training)
                                    }
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          )}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="border rounded-lg p-8 text-center text-muted-foreground">
                  <Calendar className="h-8 w-8 mx-auto mb-2 opacity-20" />
                  <p>{t("no-trainings")}</p>
                  <p className="text-sm mt-1">{t("add-training-hint")}</p>
                </div>
              )}
            </div>

            {/* Additional Information */}
            <Separator />
            <div className="text-sm text-muted-foreground">
              <p>
                {t("created-at")}:{" "}
                {formatDate(createdAt, "DD MMM YYYY, hh:mm A", lang)}
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
