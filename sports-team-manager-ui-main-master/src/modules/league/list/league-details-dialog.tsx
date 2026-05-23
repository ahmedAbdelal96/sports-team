"use client";

import { useTranslation } from "@/app/i18n/client";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/utils/format-date";
import { Calendar, Clock, Trophy, User } from "lucide-react";
import { FaTrophy } from "react-icons/fa6";

interface LeagueDetailsDialogProps {
  league: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
}

export function LeagueDetailsDialog({
  league,
  open,
  onOpenChange,
  lang,
}: LeagueDetailsDialogProps) {
  const { t } = useTranslation(lang, "table");
  const { id, name, team, season, startDate, endDate, matches, createdAt } =
    league;

  const duration = (() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = end.getTime() - start.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(days / 7);

    if (weeks > 0) {
      const remainingDays = days % 7;
      return `${weeks} ${weeks === 1 ? t("week") : t("weeks")}${
        remainingDays > 0
          ? ` ${remainingDays} ${remainingDays === 1 ? t("day") : t("days")}`
          : ""
      }`;
    }
    return `${days} ${days === 1 ? t("day") : t("days")}`;
  })();

  const isActive = (() => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);
    return now >= start && now <= end;
  })();

  const isUpcoming = (() => {
    const now = new Date();
    const start = new Date(startDate);
    return now < start;
  })();

  const isCompleted = (() => {
    const now = new Date();
    const end = new Date(endDate);
    return now > end;
  })();

  const getStatusLabel = () => {
    if (isActive) return t("active");
    if (isUpcoming) return t("upcoming");
    if (isCompleted) return t("completed");
    return "";
  };

  const getStatusColor = () => {
    if (isActive) return "bg-green-50 text-green-700 border-green-200";
    if (isUpcoming) return "bg-blue-50 text-blue-700 border-blue-200";
    if (isCompleted) return "bg-gray-50 text-gray-700 border-gray-200";
    return "";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:max-w-3xl max-h-[85vh]">
        <ScrollArea className="h-full max-h-[calc(85vh-40px)] pr-4">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <FaTrophy className="h-5 w-5 text-amber-500" />
              <DialogTitle className="text-xl font-semibold">
                {name}
              </DialogTitle>
              <Badge
                variant="outline"
                className={`ml-auto ${getStatusColor()}`}
              >
                {t(getStatusLabel())}
              </Badge>
            </div>
            {team && (
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <User className="h-3 w-3" />
                {team.name}
              </p>
            )}
          </DialogHeader>

          <div className="mt-4 space-y-6">
            {/* League Details */}
            <div className="grid grid-cols-2 gap-4">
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
                <p className="text-sm text-muted-foreground">{t("end-date")}</p>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">
                    {formatDate(endDate, "DD MMM, YYYY", lang)}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{t("duration")}</p>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{duration}</span>
                </div>
              </div>

              {season && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("season")}</p>
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{season.name}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Matches Section */}
            {matches && matches.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">
                    {t("matches")} ({matches.length})
                  </h3>
                  {/* <div className="space-y-3">
                    {matches.slice(0, 5).map((match: any) => (
                      <div key={match.id} className="border rounded-lg p-3">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className="font-medium">
                              {match.homeTeam?.name || t("team-not-specified")}{" "}
                              vs{" "}
                              {match.awayTeam?.name || t("team-not-specified")}
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {formatDate(match.date, "DD MMM, YYYY", lang)}
                          </div>
                        </div>
                        {match.hall && (
                          <div className="text-xs text-muted-foreground mt-1">
                            {t("venue")}: {match.hall.name}
                          </div>
                        )}
                        {match.time && (
                          <div className="text-xs text-muted-foreground">
                            {formatDate(match.time, "hh:mm A", lang)}
                          </div>
                        )}
                        {match.status && (
                          <div className="mt-2 flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {match.status}
                            </Badge>
                            {match.result && (
                              <div className="font-medium">{match.result}</div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                    {matches.length > 5 && (
                      <div className="text-center text-sm text-muted-foreground">
                        + {matches.length - 5} {t("more-matches")}
                      </div>
                    )}
                  </div> */}
                </div>
              </>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
