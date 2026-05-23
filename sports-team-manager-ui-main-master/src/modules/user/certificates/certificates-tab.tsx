"use client";

import { deleteCertificate } from "@/actions/certificates/delete-certificate";
import { deleteCertificateDocument } from "@/actions/certificates/delete-certificate-document";
import { useTranslation } from "@/app/i18n/client";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Certificate } from "@/types/certificate";
import { formatDate } from "@/utils/format-date";
import { AlertTriangle, FileText, Loader2, Plus, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import { FilePreviewModal } from "../user-profile/details/files/file-preview-modal";
import { CertificateFormWrapper } from "./form/certificate-form-wrapper";

interface CertificatesTabProps {
  userId: string;
  certificates?: Certificate[];
  lang?: string;
}

export function CertificatesTab({
  userId,
  certificates = [],
  lang = "en",
}: CertificatesTabProps) {
  const { t } = useTranslation(lang, "common");
  const [isDeleting, startDeleteTransition] = useTransition();
  const [isDeletingDocument, startDeletingDocumentTransition] = useTransition();
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<
    Certificate | undefined
  >(undefined);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [currentPreviewFile, setCurrentPreviewFile] = useState<string | null>(
    null
  );
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [currentCertificate, setCurrentCertificate] =
    useState<Certificate | null>(null);
  const [isDeleteDocumentDialogOpen, setIsDeleteDocumentDialogOpen] =
    useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<{
    certificate: Certificate;
    document: string;
    index: number;
  } | null>(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [certificateToEdit, setCertificateToEdit] = useState<
    Certificate | undefined
  >(undefined);

  // Handle certificate deletion
  const handleCertificateDelete = (certificate: Certificate) => {
    if (!certificate.id) return;

    startDeleteTransition(async () => {
      try {
        const res = await deleteCertificate([certificate.id]);
        if (res.status) {
          toast.success(t("Certificate deleted successfully"));
        } else {
          toast.error(res.message || t("Failed to delete certificate"));
        }
      } catch (error) {
        console.error("Error deleting certificate:", error);
        toast.error(t("Failed to delete certificate"));
      }
    });
  };

  // Confirm document deletion
  const confirmDeleteDocument = (
    certificate: Certificate,
    document: string,
    index: number
  ) => {
    setDocumentToDelete({ certificate, document, index });
    setIsDeleteDocumentDialogOpen(true);
  };

  // Handle document deletion
  const handleDocumentDelete = async () => {
    if (!documentToDelete || !documentToDelete.certificate.id) return;

    startDeletingDocumentTransition(async () => {
      try {
        console.log(documentToDelete);
        const res = await deleteCertificateDocument(
          documentToDelete.certificate.id,
          userId,
          documentToDelete.document
        );

        if (res.status) {
          toast.success(t("Document deleted successfully"));

          // Close preview if currently viewing the deleted document
          if (
            previewOpen &&
            currentCertificate?.id === documentToDelete.certificate.id &&
            currentFileIndex === documentToDelete.index
          ) {
            setPreviewOpen(false);
          }
        } else {
          toast.error(res.message || t("Failed to delete document"));
        }
      } catch (error) {
        console.error("Error deleting document:", error);
        toast.error(t("Failed to delete document"));
      } finally {
        setIsDeleteDocumentDialogOpen(false);
        setDocumentToDelete(null);
      }
    });
  };

  // Preview document
  const handlePreviewDocument = (
    certificate: Certificate,
    file: string,
    fileIndex: number
  ) => {
    if (!file) {
      toast.error(t("File preview not available"));
      return;
    }

    setCurrentPreviewFile(file);
    setCurrentFileIndex(fileIndex);
    setCurrentCertificate(certificate);
    setPreviewOpen(true);
  };

  // Navigate to next/previous file in preview
  const navigatePreview = (direction: "next" | "prev") => {
    if (!currentCertificate || !currentCertificate.documents) return;

    const files = currentCertificate.documents as unknown as string[];
    if (files.length === 0) return;

    let newIndex =
      direction === "next"
        ? (currentFileIndex + 1) % files.length
        : (currentFileIndex - 1 + files.length) % files.length;

    setCurrentFileIndex(newIndex);
    setCurrentPreviewFile(files[newIndex]);
  };

  // Get file type icon
  const getFileTypeIcon = (fileType: string, size = 4) => {
    if (!fileType) return <FileText className={`h-${size} w-${size}`} />;

    if (fileType.includes("image")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("pdf")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("spreadsheet") || fileType.includes("excel")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("zip") || fileType.includes("rar")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (
      fileType.includes("javascript") ||
      fileType.includes("html") ||
      fileType.includes("css") ||
      fileType.includes("json")
    ) {
      return <FileText className={`h-${size} w-${size}`} />;
    }

    return <FileText className={`h-${size} w-${size}`} />;
  };

  // Handle edit certificate
  const handleEditCertificate = (certificate: Certificate) => {
    setCertificateToEdit(certificate);
    setOpenEditDialog(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">
          {t("text-certificates-details")}
        </h3>
        <CertificateFormWrapper
          lang={lang}
          showTrigger={false}
          title={t("Add Certificate")}
          description={t("Add a new certificate")}
          open={openCreateDialog}
          onOpenChange={setOpenCreateDialog}
          userId={userId}
        />
        <Button onClick={() => setOpenCreateDialog(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          {t("Add Certificate")}
        </Button>
      </div>

      {certificates.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg">
          <h4 className="text-lg font-medium mb-2">{t("No certificates")}</h4>
          <p className="text-sm text-muted-foreground mb-4">
            {t("No certificates have been added yet")}
          </p>
          <Button onClick={() => setOpenCreateDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            {t("Add Certificate")}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificates.map((certificate: Certificate) => (
            <Card key={certificate.id} className="overflow-hidden">
              <CardHeader>
                <CardTitle>{certificate.name}</CardTitle>
                <CardDescription>
                  {certificate.createdAt
                    ? `${t("Added on")} ${formatDate(
                        certificate.createdAt,
                        "DD MMM, YYYY",
                        lang
                      )}`
                    : t("Recently added")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {certificateToEdit?.id === certificate.id && (
                  <CertificateFormWrapper
                    lang={lang}
                    showTrigger={false}
                    title={t("Edit Certificate")}
                    description={t("Update certificate details")}
                    record={certificate}
                    open={openEditDialog}
                    onOpenChange={setOpenEditDialog}
                    userId={userId}
                  />
                )}
                <div className="space-y-3">
                  {certificate.documents &&
                    certificate.documents.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">
                          {t("Documents")}
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {certificate.documents.map(
                            (doc: string, idx: number) => (
                              <div
                                key={idx}
                                className="relative border rounded-md p-2 group hover:bg-gray-50"
                              >
                                <div
                                  className="flex flex-col items-center cursor-pointer"
                                  onClick={() =>
                                    handlePreviewDocument(certificate, doc, idx)
                                  }
                                >
                                  <FileText className="h-8 w-8 text-blue-500" />
                                  <p className="text-xs text-center truncate w-full mt-1">
                                    {t("Document")} {idx + 1}
                                  </p>
                                </div>
                                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 text-destructive"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      confirmDeleteDocument(
                                        certificate,
                                        doc,
                                        idx
                                      );
                                    }}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t pt-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEditCertificate(certificate)}
                >
                  {t("Edit")}
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleCertificateDelete(certificate)}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                      {t("Deleting...")}
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-3.5 w-3.5 mr-1" />
                      {t("Delete")}
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* File Preview Modal */}
      <FilePreviewModal
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        currentFile={currentPreviewFile}
        currentIndex={currentFileIndex}
        categoryType={null}
        categoryFiles={
          currentCertificate?.documents
            ? (currentCertificate.documents as unknown as string[])
            : []
        }
        onNavigate={navigatePreview}
        getFileTypeIcon={getFileTypeIcon}
        lang={lang}
      />

      {/* Document Delete Confirmation Dialog */}
      <AlertDialog
        open={isDeleteDocumentDialogOpen}
        onOpenChange={setIsDeleteDocumentDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-destructive" />
              {t("Confirm Delete")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("Are you sure you want to delete this document?")}{" "}
              {t("This action cannot be undone.")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setIsDeleteDocumentDialogOpen(false);
                setDocumentToDelete(null);
              }}
            >
              {t("Cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDocumentDelete}
              className="bg-destructive text-destructive-foreground"
              disabled={isDeletingDocument}
            >
              {isDeletingDocument ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                  {t("Deleting...")}
                </>
              ) : (
                t("Delete")
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
