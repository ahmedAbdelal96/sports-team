"use client";

import { deleteSportLogo } from "@/actions/sport/delete-sport-logo";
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
import type { Team } from "@/types/team";
import { formatDate } from "@/utils/format-date";
import { Building, Calendar, ImageIcon, Shield, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRunning } from "react-icons/fa";

interface SportDetailsDialogProps {
  sport: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
  onDeleteLogo?: () => Promise<void> | void;
}

export function SportDetailsDialog({
  sport,
  open,
  onOpenChange,
  lang,
  onDeleteLogo,
}: SportDetailsDialogProps) {
  const { t } = useTranslation(lang, "table");
  const { id, name, arabicName, logo, createdAt, teams } = sport;
  const [isDeleting, setIsDeleting] = useState(false);

  const totalTeams = sport?.teams?.length || 0;

  const handleDeleteLogo = async () => {
    try {
      setIsDeleting(true);
      const res = await deleteSportLogo(id);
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
              <FaRunning className="h-5 w-5 text-violet-500" />
              <DialogTitle className="text-xl font-semibold">
                {name}
              </DialogTitle>
            </div>
            {arabicName && (
              <p className="text-sm text-muted-foreground font-arabic">
                {arabicName}
              </p>
            )}
          </DialogHeader>

          <div className="mt-4 space-y-6">
            {/* Sport Logo/Avatar */}
            <div className="flex flex-col items-center justify-center">
              {logo ? (
                <>
                  <div className="relative h-32 w-32 rounded-lg overflow-hidden border">
                    <Image
                      src={logo || "/placeholder.svg"}
                      alt={name}
                      fill
                      className="object-cover"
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
                    {t("sport-logo")}
                  </span>
                </>
              )}
            </div>

            <Separator />

            {/* Sport Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">{t("sport-details")}</h3>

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
                  <p className="text-sm text-muted-foreground">{t("clubs")}</p>
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{teams.length}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("teams")}</p>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{totalTeams}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clubs and their Teams Section */}
            {teams && teams.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Building className="h-5 w-5 text-violet-500" />
                    <h3 className="text-lg font-medium">
                      {t("clubs-and-teams")}
                    </h3>
                  </div>

                  <div className="space-y-6">
                    {/* Group teams by club */}
                    {(() => {
                      // Group teams by club
                      const clubsMap = new Map();

                      // First, group teams by club
                      teams.forEach((team: Team) => {
                        const clubId = team.club?.id || "unassigned";
                        if (!clubsMap.has(clubId)) {
                          clubsMap.set(clubId, {
                            club: team.club || {
                              id: "unassigned",
                              name: t("unassigned"),
                            },
                            teams: [],
                          });
                        }
                        clubsMap.get(clubId).teams.push(team);
                      });

                      const clubsWithTeams = Array.from(clubsMap.values());

                      return clubsWithTeams.map(
                        (clubData: any, index: number) => (
                          <div
                            key={clubData.club.id || index}
                            className="border rounded-lg overflow-hidden"
                          >
                            <div className="flex items-center gap-3 p-3 bg-muted/30">
                              {clubData.club.logo ? (
                                <div className="relative h-8 w-8 rounded-md overflow-hidden flex-shrink-0">
                                  <Image
                                    src={clubData.club.logo}
                                    alt={clubData.club.name}
                                    fill
                                    className="object-cover"
                                    onError={() => {
                                      console.log("Error loading club logo");
                                    }}
                                  />
                                </div>
                              ) : (
                                <Building className="h-6 w-6 text-violet-500" />
                              )}
                              <div className="flex-grow">
                                <div className="font-medium">
                                  {clubData.club.name}
                                </div>
                                {clubData.club.arabicName && (
                                  <div className="text-xs text-muted-foreground font-arabic">
                                    {clubData.club.arabicName}
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center justify-center rounded-full w-7 h-7 bg-blue-50 text-blue-700 font-medium text-sm">
                                {clubData.teams.length}
                              </div>
                            </div>

                            <div className="divide-y">
                              {clubData.teams.map(
                                (team: Team, teamIndex: number) => (
                                  <div
                                    key={team.id || teamIndex}
                                    className="flex items-center gap-3 p-3 pl-6 hover:bg-muted/20 transition-colors"
                                  >
                                    <Shield className="h-4 w-4 text-blue-500" />
                                    <div className="flex-grow">
                                      <div className="font-medium">
                                        {team.name}
                                      </div>
                                      {team.arabicName && (
                                        <div className="text-xs text-muted-foreground font-arabic">
                                          {team.arabicName}
                                        </div>
                                      )}
                                    </div>
                                    {team.logo && (
                                      <div className="relative h-6 w-6 rounded-md overflow-hidden flex-shrink-0">
                                        <Image
                                          src={team.logo}
                                          alt={team.name}
                                          fill
                                          className="object-cover"
                                          onError={() => {
                                            console.log(
                                              "Error loading team logo"
                                            );
                                          }}
                                        />
                                      </div>
                                    )}
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        )
                      );
                    })()}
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

interface TeamWithClubsProps {
  team: Team;
  lang: string;
  t: any;
}
