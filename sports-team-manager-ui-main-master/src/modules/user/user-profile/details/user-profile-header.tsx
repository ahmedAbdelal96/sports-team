"use client";

import { useTranslation } from "@/app/i18n/client";
import { CountryFlag } from "@/components/shared/form-utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Team } from "@/types/team";
import type { User } from "@/types/user";
import { formatDate } from "@/utils/format-date";
import { Calendar, Mail, Phone, UserIcon } from "lucide-react";

interface UserProfileHeaderProps {
  user: User;
  lang?: string;
}

export function UserProfileHeader({
  user,
  lang = "en",
}: UserProfileHeaderProps) {
  const { t } = useTranslation(lang, "common");

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  return (
    <>
      <Card className="w-full overflow-hidden">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-shrink-0">
              <Avatar className="h-24 w-24 border-2 border-primary/10">
                <AvatarImage
                  src={user.avatar || "/placeholder.svg"}
                  alt={user.name}
                />
                <AvatarFallback className="text-lg">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {user.name}
                  </h2>
                  <Badge variant="outline" className="w-fit">
                    {user.role.name}
                  </Badge>
                  {user.profile?.loanedToClub && (
                    <Badge variant="destructive" className="w-fit">
                      {t("text-loaned-to")} {user.profile.loanedToClub}
                    </Badge>
                  )}
                </div>
                <p className="text-gray-500 mt-1">{user.arabicName}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span>{user.phone ?? t("text-not-available")}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  {CountryFlag(user.nationality)}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span>
                    {t("Born")}{" "}
                    {formatDate(user.birthDate, "DD MMM, YYYY", lang)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <UserIcon className="h-4 w-4 text-gray-400" />
                  <span>
                    {t("text-civil-number")}: {user.civilNumber}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {user.teams.map((team: Team) => (
                  <Badge key={team.id} variant="secondary">
                    {team.name} - {team.club.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
