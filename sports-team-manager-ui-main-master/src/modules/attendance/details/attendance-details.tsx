"use client";

import { useTranslation } from "@/app/i18n/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { routes } from "@/config/routes";
import { Attendance } from "@/types/attendance";
import { formatDate } from "@/utils/format-date";
import {
  Calendar,
  CheckCircle,
  Clock,
  Dumbbell,
  MapPin,
  QrCode,
  Tent,
  Trophy,
  Users,
  XCircle,
} from "lucide-react";
import Link from "next/link";

interface AttendanceDetailsProps {
  attendance: Attendance;
  lang: string;
}

export function AttendanceDetails({
  attendance,
  lang,
}: AttendanceDetailsProps) {
  const { t } = useTranslation(lang, "common");

  const getEventIcon = () => {
    if (attendance.match) return <Trophy className="h-5 w-5" />;
    if (attendance.trainingSession) return <Dumbbell className="h-5 w-5" />;
    if (attendance.camp) return <Tent className="h-5 w-5" />;
    return <Calendar className="h-5 w-5" />;
  };

  const getEventName = () => {
    if (attendance.match) {
      return `${attendance.match.team?.name || t("tbd")} vs ${
        attendance.match.opponent || t("tbd")
      }`;
    }
    if (attendance.trainingSession) {
      return attendance.trainingSession.name;
    }
    if (attendance.camp) {
      return attendance.camp.name;
    }
    return attendance.attendanceLocation || t("general-attendance");
  };

  const getEventType = () => {
    if (attendance.match) return t("match");
    if (attendance.trainingSession) return t("training");
    if (attendance.camp) return t("camp");
    return t("general");
  };

  const presentCount =
    attendance.users?.filter((user) => user.status === "PRESENT").length || 0;
  const absentCount =
    attendance.users?.filter((user) => user.status === "ABSENT").length || 0;
  const excusedCount =
    attendance.users?.filter((user) => user.status === "EXCUSED").length || 0;
  const totalUsers = attendance.users?.length || 0;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PRESENT":
        return (
          <Badge className="bg-green-100 text-green-800">{t("present")}</Badge>
        );
      case "ABSENT":
        return <Badge className="bg-red-100 text-red-800">{t("absent")}</Badge>;
      case "EXCUSED":
        return (
          <Badge className="bg-blue-100 text-blue-800">{t("excused")}</Badge>
        );
      default:
        return <Badge variant="outline">{t("unknown")}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">{t("attendance-details")}</h1>
        </div>
        <div className="flex items-center space-x-2">
          <Button asChild variant="outline">
            <Link href={routes.attendance.qrCodes(attendance.id)}>
              <QrCode className="mr-2 h-4 w-4" />
              {t("qr-codes")}
            </Link>
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold">{presentCount}</p>
              <p className="text-sm text-muted-foreground">{t("present")}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <XCircle className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold">{absentCount}</p>
              <p className="text-sm text-muted-foreground">{t("absent")}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold">{excusedCount}</p>
              <p className="text-sm text-muted-foreground">{t("excused")}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold">{totalUsers}</p>
              <p className="text-sm text-muted-foreground">{t("total")}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Event Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {getEventIcon()}
              <span>{t("event-information")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage
                  src={attendance.team.logo}
                  alt={attendance.team.name}
                />
                <AvatarFallback>
                  {(lang === "ar"
                    ? attendance.team.arabicName || attendance.team.name
                    : attendance.team.name
                  )
                    .slice(0, 2)
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">
                  {lang === "ar"
                    ? attendance.team.arabicName || attendance.team.name
                    : attendance.team.name}
                </p>
                <p className="text-sm text-muted-foreground">{t("team")}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {t("type")}:
                </span>
                <Badge variant="outline">{getEventType()}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {t("event")}:
                </span>
                <span className="text-sm font-medium">{getEventName()}</span>
              </div>
              {attendance.attendanceLocation && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {t("location")}:
                  </span>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">
                      {attendance.attendanceLocation}
                    </span>
                  </div>
                </div>
              )}
              {attendance.season && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {t("season")}:
                  </span>
                  <Badge variant="outline">{attendance.season.name}</Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Attendance Summary */}
        <Card>
          <CardHeader>
            <CardTitle>{t("attendance-summary")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>{t("attendance-rate")}</span>
                <span className="font-bold">
                  {totalUsers > 0
                    ? Math.round((presentCount / totalUsers) * 100)
                    : 0}
                  %
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{
                    width: `${
                      totalUsers > 0 ? (presentCount / totalUsers) * 100 : 0
                    }%`,
                  }}
                ></div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-lg font-bold text-green-600">
                    {presentCount}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("present")}
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold text-red-600">
                    {absentCount}
                  </p>
                  <p className="text-xs text-muted-foreground">{t("absent")}</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-blue-600">
                    {excusedCount}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("excused")}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Attendance List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>{t("member-attendance")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {attendance.users?.map((userAttendance) => (
              <div
                key={userAttendance.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage
                      src={userAttendance.user.avatar}
                      alt={userAttendance.user.name}
                    />
                    <AvatarFallback>
                      {(lang === "ar"
                        ? userAttendance.user.arabicName ||
                          userAttendance.user.name
                        : userAttendance.user.name
                      )
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">
                      {lang === "ar"
                        ? userAttendance.user.arabicName ||
                          userAttendance.user.name
                        : userAttendance.user.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {userAttendance.user.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    {userAttendance.checkInTime && (
                      <p className="text-sm text-green-600">
                        {t("check-in")}:{" "}
                        {formatDate(
                          userAttendance.checkInTime,
                          "DD MMM, YYYY hh:mm A",
                          lang
                        )}
                      </p>
                    )}
                    {userAttendance.checkOutTime && (
                      <p className="text-sm text-blue-600">
                        {t("check-out")}:{" "}
                        {formatDate(
                          userAttendance.checkOutTime,
                          "DD MMM, YYYY hh:mm A",
                          lang
                        )}
                      </p>
                    )}
                  </div>
                  {getStatusBadge(userAttendance.status)}
                </div>
              </div>
            ))}

            {(!attendance.users || attendance.users.length === 0) && (
              <div className="text-center py-8 text-muted-foreground">
                {t("no-users-assigned-attendance")}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
