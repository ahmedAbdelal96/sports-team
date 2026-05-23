"use client";

import { deleteClubLogo } from "@/actions/club/delete-club-logo";
import { useTranslation } from "@/app/i18n/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { Team } from "@/types/team";
import { formatDate } from "@/utils/format-date";
import { Building, Calendar, ImageIcon, Shield, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";

interface ClubDetailsDialogProps {
  club: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
  onDeleteLogo?: () => Promise<void> | void;
}

export function ClubDetailsDialog({
  club,
  open,
  onOpenChange,
  lang,
  onDeleteLogo,
}: ClubDetailsDialogProps) {
  const { t } = useTranslation(lang, "table");
  const {
    id,
    name,
    arabicName,
    logo,
    createdAt,
    teams = [],
    location,
    arabicLocation,
  } = club;
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteLogo = async () => {
    try {
      setIsDeleting(true);
      const res = await deleteClubLogo(id);
      if (res.status) {
        toast.success(t("logo-deleted"));
      } else {
        toast.error(t("logo-not-deleted"));
      }
    } catch (error) {
      console.error("Failed to delete logo:", error);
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
              <Building className="h-5 w-5 text-violet-500" />
              <DialogTitle className="text-xl font-semibold">
                {name}
              </DialogTitle>
            </div>
            {arabicName && (
              <p className="text-sm text-muted-foreground font-arabic">
                {arabicName}
              </p>
            )}
            {location && (
              <div className="flex items-center gap-1.5 mt-1">
                <Badge variant="outline" className="bg-gray-50">
                  {location}
                  {arabicLocation && ` / ${arabicLocation}`}
                </Badge>
              </div>
            )}
          </DialogHeader>

          <div className="mt-4 space-y-6">
            {/* Club Logo/Avatar */}
            <div className="flex flex-col items-center justify-center">
              {logo ? (
                <>
                  <div className="relative h-32 w-32 rounded-lg overflow-hidden border">
                    <Image
                      src={logo || "/placeholder.svg"}
                      alt={name}
                      fill
                      className="object-cover"
                      onError={() => {
                        console.log("Error loading club logo");
                      }}
                    />
                  </div>
                  <div className="mt-3 flex flex-col items-center gap-2">
                    <Button
                      variant="destructive"
                      size="default"
                      onClick={handleDeleteLogo}
                      disabled={isDeleting}
                      className="mt-2 w-full"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      {isDeleting ? t("deleting") : t("delete-logo")}
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex h-32 w-32 items-center justify-center rounded-lg bg-muted">
                    <ImageIcon className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <span className="mt-2 text-sm font-medium">
                    {t("club-logo")}
                  </span>
                </>
              )}
            </div>

            <Separator />

            {/* Club Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">{t("club-details")}</h3>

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
                  <p className="text-sm text-muted-foreground">{t("teams")}</p>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{teams.length}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Teams Section */}
            {teams && teams.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-500" />
                    <h3 className="text-lg font-medium">{t("teams")}</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {teams.map((team: Team, index: number) => (
                      <div
                        key={team.id || index}
                        className="flex items-center gap-3 p-4 rounded-lg border bg-card"
                      >
                        {team.logo ? (
                          <div className="relative h-12 w-12 rounded-md overflow-hidden flex-shrink-0">
                            <Image
                              src={team.logo}
                              alt={team.name}
                              fill
                              className="object-cover"
                              onError={() => {
                                console.log("Error loading team logo");
                              }}
                            />
                          </div>
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-muted flex-shrink-0">
                            <Shield className="h-6 w-6 text-blue-500" />
                          </div>
                        )}
                        <div className="flex flex-col">
                          <span className="font-medium">{team.name}</span>
                          {team.arabicName && (
                            <span className="text-xs text-muted-foreground font-arabic">
                              {team.arabicName}
                            </span>
                          )}
                        </div>
                        {team.sport && (
                          <Badge
                            variant="outline"
                            className="ml-auto bg-violet-50 text-violet-700"
                          >
                            {team.sport.name}
                          </Badge>
                        )}
                      </div>
                    ))}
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
