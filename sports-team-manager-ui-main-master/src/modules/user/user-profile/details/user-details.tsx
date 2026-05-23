"use client";

import { deleteProfileFile } from "@/actions/profile/delete-profile-file";
import { updateProfile } from "@/actions/profile/update-profile";
import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { User } from "@/types/user";
import { formatDate } from "@/utils/format-date";
import { Edit, FileSpreadsheet, FileText } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import toast from "react-hot-toast";
import { ProfileFormWrapper } from "../form/profile-form-wrapper";
import { FileCategoryCard } from "./files/file-category-card";
import { FilePreviewModal } from "./files/file-preview-modal";

interface UserDetailsProps {
  user: User;
  lang?: string; // Add lang as an optional prop
}

export function UserDetails({ user, lang = "en" }: UserDetailsProps) {
  const profile = user.profile;
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [isDeleting, startDeleteTransition] = useTransition();
  const [isUploading, startUploadingTransition] = useTransition();
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const { t } = useTranslation(lang, "common");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [currentPreviewFile, setCurrentPreviewFile] = useState<any>(null);
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [currentCategory, setCurrentCategory] = useState<string | null>(null);

  // Create file upload refs for each file category
  const civilIdFileInputRef = useRef<HTMLInputElement>(null);
  const passportFileInputRef = useRef<HTMLInputElement>(null);
  const birthCertFileInputRef = useRef<HTMLInputElement>(null);
  const loanContractFileInputRef = useRef<HTMLInputElement>(null);

  const fileCategories = [
    {
      title: t("text-civil-number-images"),
      description: t("Civil ID related documents and files"),
      files: profile?.civilNumberFiles || [],
      fileType: "civilNumberFiles",
      icon: <FileText className="h-5 w-5" />,
      inputRef: civilIdFileInputRef,
    },
    {
      title: t("text-passport-images"),
      description: t("Passport related documents and files"),
      files: profile?.passportFiles || [],
      fileType: "passportFiles",
      icon: <FileText className="h-5 w-5" />,
      inputRef: passportFileInputRef,
    },
    {
      title: t("text-birth-certificate-images"),
      description: t("Birth certificate and related documents"),
      files: profile?.birthCertificateFiles || [],
      fileType: "birthCertificateFiles",
      icon: <FileText className="h-5 w-5" />,
      inputRef: birthCertFileInputRef,
    },
    {
      title: t("text-loanContractImage-images-if-loaned"),
      description: t("Loan contract and related documents"),
      files: profile?.loanContractFiles || [],
      fileType: "loanContractFiles",
      icon: <FileText className="h-5 w-5" />,
      inputRef: loanContractFileInputRef,
    },
  ];

  // Function to open file preview in modal
  const openFilePreview = (
    file: any,
    categoryIndex: number,
    fileIndex: number
  ) => {
    if (!file) {
      toast.error(t("File preview not available"));
      return;
    }

    setCurrentPreviewFile(file);
    setCurrentFileIndex(fileIndex);
    setCurrentCategory(fileCategories[categoryIndex].fileType);
    setPreviewOpen(true);
  };

  // Navigate to next/previous file in preview
  const navigatePreview = (direction: "next" | "prev") => {
    if (!currentCategory) return;

    const categoryFiles =
      fileCategories.find((c) => c.fileType === currentCategory)?.files || [];
    if (categoryFiles.length === 0) return;

    let newIndex =
      direction === "next"
        ? (currentFileIndex + 1) % categoryFiles.length
        : (currentFileIndex - 1 + categoryFiles.length) % categoryFiles.length;

    setCurrentFileIndex(newIndex);
    setCurrentPreviewFile(categoryFiles[newIndex]);
  };

  const handleFileDelete = (fileId: string) => {
    if (!profile?.id) return;

    startDeleteTransition(async () => {
      const res = await deleteProfileFile(profile.id, fileId);

      if (!res.status) {
        toast.error(res.message);
        return;
      }

      toast.success(t("text-file-deleted-successfully"));
      setRefreshTrigger((prev) => prev + 1); // Trigger refresh

      // Close preview if currently previewing the deleted file
      if (
        previewOpen &&
        currentPreviewFile &&
        currentPreviewFile.id === fileId
      ) {
        setPreviewOpen(false);
      }
    });
  };

  const handleFileUpload = (fileType: string, files: FileList | null) => {
    if (!files || files.length === 0 || !profile?.id) return;

    startUploadingTransition(async () => {
      const formData = new FormData();

      // Add files to form data
      Array.from(files).forEach((file) => {
        formData.append(fileType, file);
      });

      // Call the update profile API with just the files
      const res = await updateProfile(profile.id, formData);

      if (!res.status) {
        toast.error(res.message || t("Failed to upload files"));
        return;
      }

      toast.success(t("Files uploaded successfully"));
      setRefreshTrigger((prev) => prev + 1); // Trigger refresh
    });
  };

  const getFileTypeIcon = (fileType: string, size = 4) => {
    if (!fileType) return <FileText className={`h-${size} w-${size}`} />;

    if (fileType.includes("image")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("pdf")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("spreadsheet") || fileType.includes("excel")) {
      return <FileSpreadsheet className={`h-${size} w-${size}`} />;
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

  // Debug file info in console to understand structure
  useEffect(() => {
    if (process.env.NODE_ENV === "development" && fileCategories) {
      fileCategories.forEach((category) => {
        if (category.files && category.files.length > 0) {
          console.log(`File example in ${category.title}:`, category.files[0]);
        }
      });
    }
  }, [refreshTrigger]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">{t("text-user-profile")}</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsEditDialogOpen(true)}
        >
          <Edit className="h-4 w-4 mr-2" />
          {t("text-edit-profile")}
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="profile">{t("Profile")}</TabsTrigger>
          <TabsTrigger value="documents">{t("Documents")}</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("text-profile-details")}</CardTitle>
              <CardDescription>
                {t("Additional information about the team member")}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-passport-number")}
                </p>
                <p>{profile?.passportNumber || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-address")}
                </p>
                <p>{profile?.address || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("Arabic Address")}
                </p>
                <p>{profile?.arabicAddress || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-civilNumberExpireDate")}
                </p>
                <p>
                  {profile?.civilNumberExpireDate
                    ? formatDate(
                        profile.civilNumberExpireDate,
                        "DD MMM, YYYY",
                        lang
                      )
                    : t("text-not-available")}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-passportNumberExpireDate")}
                </p>
                <p>
                  {profile?.passportNumberExpireDate
                    ? formatDate(
                        profile.passportNumberExpireDate,
                        "DD MMM, YYYY",
                        lang
                      )
                    : t("text-not-available")}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-birth-location")}
                </p>
                <p>{profile?.birthLocation || t("text-not-available")}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("text-player-info")}</CardTitle>
              <CardDescription>
                {t("Physical attributes and sport information")}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-tall-cm")}
                </p>
                <p>{profile?.tall || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-weight-kg")}
                </p>
                <p>{profile?.weight || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-tshirtNumber")}
                </p>
                <p>{profile?.tshirtNumber || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-position")}
                </p>
                <p>{profile?.position || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-player-status")}
                </p>
                <p>{profile?.playerStatus || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-leftOrRight")}
                </p>
                <p>{t(profile?.leftOrRight || "text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-clubJoinDate")}
                </p>
                <p>
                  {profile?.clubJoinDate
                    ? formatDate(profile.clubJoinDate, "DD MMM, YYYY", lang)
                    : t("text-not-available")}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-previousClub")}
                </p>
                <p>{profile?.previousClub || t("text-not-available")}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("text-loan-details")}</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-loaned-from-club")}
                </p>
                <p>{profile?.loanedFromClub || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-loaned-to-club")}
                </p>
                <p>{profile?.loanedToClub || t("text-not-available")}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-date-loaned-from-club")}
                </p>
                <p>
                  {profile?.dateLoanedFromClub
                    ? formatDate(
                        profile.dateLoanedFromClub,
                        "DD MMM, YYYY",
                        lang
                      )
                    : t("text-not-available")}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-date-loaned-to-club")}
                </p>
                <p>
                  {profile?.dateLoanedToClub
                    ? formatDate(profile.dateLoanedToClub, "DD MMM, YYYY", lang)
                    : t("text-not-available")}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-loan-start-date")}
                </p>
                <p>
                  {profile?.loanStartDate
                    ? formatDate(profile.loanStartDate, "DD MMM, YYYY", lang)
                    : t("text-not-available")}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("text-loan-end-date")}
                </p>
                <p>
                  {profile?.loanEndDate
                    ? formatDate(profile.loanEndDate, "DD MMM, YYYY", lang)
                    : t("text-not-available")}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 gap-4">
            {fileCategories.map((category, categoryIndex) => (
              <FileCategoryCard
                key={categoryIndex}
                title={category.title}
                description={category.description}
                files={category.files}
                fileType={category.fileType}
                icon={category.icon}
                categoryIndex={categoryIndex}
                onPreview={openFilePreview}
                onUpload={handleFileUpload}
                onDelete={handleFileDelete}
                isUploading={isUploading}
                isDeleting={isDeleting}
                lang={lang}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* File Preview Modal */}
      <FilePreviewModal
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        currentFile={currentPreviewFile}
        currentIndex={currentFileIndex}
        categoryType={currentCategory}
        categoryFiles={
          currentCategory
            ? fileCategories.find((c) => c.fileType === currentCategory)
                ?.files || []
            : []
        }
        onNavigate={navigatePreview}
        getFileTypeIcon={getFileTypeIcon}
        lang={lang}
      />

      <ProfileFormWrapper
        lang={lang}
        showTrigger={false}
        title={t("text-edit-profile")}
        description={t("Edit the profile details")}
        record={profile}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
      />
    </div>
  );
}
