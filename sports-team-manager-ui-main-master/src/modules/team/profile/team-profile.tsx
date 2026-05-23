"use client";

import { useTranslation } from "@/app/i18n/client";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Team } from "@/types/team";
import { formatDate } from "@/utils/format-date";
import { Calendar, Clock, Flag, MapPin, Users } from "lucide-react";
import Image from "next/image";

interface TeamProfileProps {
  team: Team;
  lang: string;
}

export function TeamProfile({ team, lang }: TeamProfileProps) {
  const { t } = useTranslation(lang, "common");

  const {
    name,
    arabicName,
    logo,
    sport,
    club,
    subscriptionStart,
    subscriptionEnd,
    timeTables,
    regulations,
    fitnessSchedules,
    matches,
    camps,
    users = [],
    createdAt,
  } = team;

  return (
    <div className="space-y-6">
      {/* Team Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative w-24 h-24 rounded-lg overflow-hidden border bg-muted flex items-center justify-center">
              {logo ? (
                <Image
                  src={logo}
                  alt={name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                <Flag className="h-12 w-12 text-muted-foreground" />
              )}
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <h1 className="text-2xl font-bold">{name}</h1>
                {arabicName && (
                  <span className="text-lg text-muted-foreground font-medium">
                    {arabicName}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-3 mt-2">
                {sport && (
                  <Badge variant="secondary" className="text-xs">
                    {sport.name}
                  </Badge>
                )}
                {club && (
                  <Badge variant="outline" className="text-xs">
                    <MapPin className="mr-1 h-3 w-3" />
                    {club.name}
                  </Badge>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>
                    {users.length} {t("members")}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {t("since")} {formatDate(createdAt, "MMM YYYY", lang)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 md:mt-0 w-full md:w-auto">
              <div className="p-4 border rounded-lg">
                <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-500" />
                  {t("subscription")}
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">{t("start-date")}</p>
                    <p className="font-medium">
                      {formatDate(subscriptionStart, "DD MMM YYYY", lang)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">{t("end-date")}</p>
                    <p className="font-medium">
                      {formatDate(subscriptionEnd, "DD MMM YYYY", lang)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
