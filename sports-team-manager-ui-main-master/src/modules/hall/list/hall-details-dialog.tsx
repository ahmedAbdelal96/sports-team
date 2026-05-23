"use client";

import { deleteHallImage } from "@/actions/hall/delete-hall-image";
import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Match } from "@/types/match";
import { TrainingSession } from "@/types/training-session";
import { formatDate } from "@/utils/format-date";
import { Building, Calendar, ImageIcon, MapPin, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaWarehouse } from "react-icons/fa6";

interface HallDetailsDialogProps {
  hall: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
}

export function HallDetailsDialog({
  hall,
  open,
  onOpenChange,
  lang,
}: HallDetailsDialogProps) {
  const { t } = useTranslation(lang, "table");
  const {
    id,
    name,
    location,
    images,
    createdAt,
    club,
    trainingSessions,
    matches,
  } = hall;
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedImage, setSelectedImage] = useState(
    images && images.length > 0 ? images[0] : null
  );

  const totalTrainingSessions = trainingSessions?.length || 0;
  const totalMatches = matches?.length || 0;

  const handleDeleteImage = async (imageUrl: string) => {
    try {
      setIsDeleting(true);
      // Extract image filename from URL
      const imageName = imageUrl.split("/").pop();
      if (!imageName) {
        toast.error(t("image-not-found"));
        return;
      }

      const res = await deleteHallImage(id, imageName);
      if (res.status) {
        toast.success(t("image-deleted"));
        // If the deleted image was the selected one, select another one
        if (selectedImage === imageUrl && images.length > 1) {
          const remainingImages = images.filter(
            (img: string) => img !== imageUrl
          );
          setSelectedImage(remainingImages[0]);
        }
      } else {
        toast.error(t("image-not-deleted"));
      }
    } catch (error) {
      console.error("Failed to delete image:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:max-w-3xl max-h-[85vh]">
        <ScrollArea className="h-full max-h-[calc(85vh-40px)] pr-4">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <FaWarehouse className="h-5 w-5 text-violet-500" />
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
            {/* Hall Images Gallery */}
            <div className="space-y-4">
              {images && images.length > 0 ? (
                <>
                  {/* Main selected image display */}
                  <div className="relative h-64 w-full rounded-lg overflow-hidden border">
                    <Image
                      src={selectedImage || "/placeholder.svg"}
                      alt={name}
                      fill
                      className="object-contain"
                    />
                  </div>

                  {/* Image thumbnails */}
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {images.map((img: string, index: number) => (
                      <div
                        key={index}
                        className={`relative h-16 w-16 rounded-md overflow-hidden border cursor-pointer ${
                          selectedImage === img ? "ring-2 ring-violet-500" : ""
                        }`}
                        onClick={() => setSelectedImage(img)}
                      >
                        <Image
                          src={img}
                          alt={`${name} image ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Delete button for selected image */}
                  <div className="flex justify-end">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteImage(selectedImage)}
                      disabled={isDeleting}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      {isDeleting ? t("deleting") : t("delete-image")}
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex h-32 w-full items-center justify-center rounded-lg bg-muted">
                    <ImageIcon className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <span className="mt-2 text-sm font-medium text-center block">
                    {t("no-images")}
                  </span>
                </>
              )}
            </div>

            <Separator />

            {/* Hall Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">{t("hall-details")}</h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    {t("created-at")}
                  </p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {formatDate(createdAt, "DD MMM, YYYY", lang)}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("club")}</p>
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {club?.name || t("none")}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    {t("training-sessions")}
                  </p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{totalTrainingSessions}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    {t("matches")}
                  </p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{totalMatches}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Training Sessions Section */}
            {trainingSessions && trainingSessions.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">
                    {t("training-sessions")}
                  </h3>
                  <div className="space-y-2">
                    {trainingSessions
                      .slice(0, 5)
                      .map((session: TrainingSession) => (
                        <div key={session.id} className="border rounded-lg p-3">
                          <div className="flex justify-between items-center">
                            <div className="font-medium">
                              {session.team?.name || t("team-not-specified")}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {formatDate(
                                session.startDate,
                                "DD MMM, YYYY",
                                lang
                              )}
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {formatDate(session.startDate, "hh:mm A", lang)} -{" "}
                            {formatDate(session.endDate, "hh:mm A", lang)}
                          </div>
                        </div>
                      ))}
                    {trainingSessions.length > 5 && (
                      <div className="text-center text-sm text-muted-foreground">
                        + {trainingSessions.length - 5} {t("more-sessions")}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Matches Section */}
            {matches && matches.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">{t("matches")}</h3>
                  <div className="space-y-2">
                    {matches.slice(0, 5).map((match: Match) => (
                      <div key={match.id} className="border rounded-lg p-3">
                        <div className="flex justify-between items-center">
                          <div className="font-medium">
                            {match.team?.name || t("team-not-specified")}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {formatDate(match.date, "DD MMM, YYYY", lang)}
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(match.date, "hh:mm A", lang)}
                        </div>
                      </div>
                    ))}
                    {matches.length > 5 && (
                      <div className="text-center text-sm text-muted-foreground">
                        + {matches.length - 5} {t("more-matches")}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
