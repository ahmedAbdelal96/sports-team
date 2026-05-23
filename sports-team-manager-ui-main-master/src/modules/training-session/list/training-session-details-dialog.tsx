"use client";

import { useTranslation } from "@/app/i18n/client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { TrainingSessionStatus } from "@/data/training-session-status.enum";
import { formatDate } from "@/utils/format-date";
import { Building, Calendar, Clock, MapPin, User } from "lucide-react";
import { FaListCheck } from "react-icons/fa6";

interface TrainingSessionDetailsDialogProps {
  trainingSession: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
}

export function TrainingSessionDetailsDialog({
  trainingSession,
  open,
  onOpenChange,
  lang,
}: TrainingSessionDetailsDialogProps) {
  const { t } = useTranslation(lang, "table");
  const { id, name, description, team, hall, startDate, endDate, status } =
    trainingSession;

  const getStatusColor = (status: string) => {
    switch (status) {
      case TrainingSessionStatus.SCHEDULED:
        return "bg-blue-50 text-blue-700 border-blue-200";
      case TrainingSessionStatus.COMPLETED:
        return "bg-green-50 text-green-700 border-green-200";
      case TrainingSessionStatus.CANCELLED:
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const duration = (() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = end.getTime() - start.getTime();
    const minutes = Math.floor(diff / 1000 / 60);
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours > 0) {
      return `${hours}h ${remainingMinutes > 0 ? `${remainingMinutes}m` : ""}`;
    }
    return `${minutes}m`;
  })();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:max-w-3xl max-h-[85vh]">
        <ScrollArea className="h-full max-h-[calc(85vh-40px)] pr-4">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <FaListCheck className="h-5 w-5 text-violet-500" />
              <DialogTitle className="text-xl font-semibold">
                {name || t("training-session")}
              </DialogTitle>
            </div>
            {team && (
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <User className="h-3 w-3" />
                {team.name}
              </p>
            )}
          </DialogHeader>

          <div className="mt-4 space-y-6">
            {/* Session Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{t("date")}</p>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">
                    {formatDate(startDate, "DD MMM, YYYY", lang)}
                  </span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{t("time")}</p>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">
                    {formatDate(startDate, "hh:mm A", lang)} -{" "}
                    {formatDate(endDate, "hh:mm A", lang)}
                    <span className="text-sm text-muted-foreground ml-2">
                      ({duration})
                    </span>
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{t("hall")}</p>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">
                    {hall?.name || t("not-specified")}
                  </span>
                </div>
                {hall?.location && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1 ml-6">
                    <MapPin className="h-3 w-3" />
                    {hall.location}
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            {description && (
              <>
                <Separator />
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">{t("description")}</h3>
                  <p className="text-sm whitespace-pre-line">{description}</p>
                </div>
              </>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
