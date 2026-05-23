"use client";

import { updateAttendanceUserStatus } from "@/actions/attendance/update-attendance-user-status";
import { useTranslation } from "@/app/i18n/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Attendance } from "@/types/attendance";
import { AttendanceOnUser } from "@/types/attendanceOnUser";
import { formatDate } from "@/utils/format-date";
import {
  Calendar,
  CheckCircle2,
  Dumbbell,
  Edit,
  LogIn,
  LogOut,
  MapPin,
  Printer,
  QrCode,
  Search,
  Tent,
  Trophy,
  User,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useReactToPrint } from "react-to-print";

interface AttendanceQRCodesProps {
  attendance: Attendance;
  lang: string;
}

type QRDisplayMode = "both" | "checkin" | "checkout";

// Helper functions for attendance details
const getEventIcon = (attendance: Attendance) => {
  if (attendance.match) return <Trophy className="h-5 w-5" />;
  if (attendance.trainingSession) return <Dumbbell className="h-5 w-5" />;
  if (attendance.camp) return <Tent className="h-5 w-5" />;
  return <Calendar className="h-5 w-5" />;
};

const getEventName = (attendance: Attendance, t: any) => {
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

const getEventType = (attendance: Attendance, t: any) => {
  if (attendance.match) return t("match");
  if (attendance.trainingSession) return t("training");
  if (attendance.camp) return t("camp");
  return t("general");
};

// Status update dialog component
const StatusUpdateDialog = ({
  attendanceUser,
  attendanceId,
  onStatusUpdate,
  lang,
}: {
  attendanceUser: AttendanceOnUser;
  attendanceId: string;
  onStatusUpdate: () => void;
  lang: string;
}) => {
  const { t } = useTranslation(lang, "common");
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState(attendanceUser.status || "ABSENT");
  const [checkInTime, setCheckInTime] = useState(
    attendanceUser.checkInTime
      ? new Date(attendanceUser.checkInTime).toISOString().slice(0, 16)
      : ""
  );
  const [checkOutTime, setCheckOutTime] = useState(
    attendanceUser.checkOutTime
      ? new Date(attendanceUser.checkOutTime).toISOString().slice(0, 16)
      : ""
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const result = await updateAttendanceUserStatus({
        attendanceId,
        userId: attendanceUser.user.id,
        status,
        checkInTime: checkInTime ? new Date(checkInTime) : undefined,
        checkOutTime: checkOutTime ? new Date(checkOutTime) : undefined,
      });

      if (result.status) {
        toast.success(t("status-updated-successfully"));
        setOpen(false);
        onStatusUpdate();
      } else {
        toast.error(result.message || t("failed-to-update-status"));
      }
    } catch (error) {
      toast.error(t("error-updating-status"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action: "check-in" | "check-out") => {
    const now = new Date().toISOString().slice(0, 16);

    if (action === "check-in") {
      setStatus("PRESENT");
      setCheckInTime(now);
      if (!checkOutTime) {
        setCheckOutTime(now);
      }
    } else {
      if (status !== "PRESENT") {
        setStatus("PRESENT");
      }
      setCheckOutTime(now);
      if (!checkInTime) {
        setCheckInTime(now);
      }
    }
  };

  const userName =
    lang === "ar"
      ? attendanceUser.user.arabicName || attendanceUser.user.name
      : attendanceUser.user.name;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Edit className="mr-2 h-4 w-4" />
          {t("update-status")}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("update-attendance-status")}</DialogTitle>
          <DialogDescription>
            {t("update-status-for")} {userName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Quick Actions */}

          <Separator />

          {/* Status Selection */}
          <div className="space-y-2">
            <Label htmlFor="status">{t("status")}</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue placeholder={t("select-status")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PRESENT">{t("present")}</SelectItem>
                <SelectItem value="ABSENT">{t("absent")}</SelectItem>
                <SelectItem value="EXCUSED">{t("excused")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Check-in Time */}
          <div className="space-y-2">
            <Label htmlFor="checkInTime">{t("check-in-time")}</Label>
            <Input
              id="checkInTime"
              type="datetime-local"
              value={checkInTime}
              onChange={(e) => setCheckInTime(e.target.value)}
            />
          </div>

          {/* Check-out Time */}
          <div className="space-y-2">
            <Label htmlFor="checkOutTime">{t("check-out-time")}</Label>
            <Input
              id="checkOutTime"
              type="datetime-local"
              value={checkOutTime}
              onChange={(e) => setCheckOutTime(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            {t("cancel")}
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? t("updating") : t("update-status")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Printable component that will be printed
const PrintableQRCodes = ({
  attendance,
  filteredUsers,
  lang,
  qrDisplayMode,
}: {
  attendance: Attendance;
  filteredUsers: AttendanceOnUser[];
  lang: string;
  qrDisplayMode: QRDisplayMode;
}) => {
  const { t } = useTranslation(lang, "common");

  const getEventName = () => {
    if (attendance.match) {
      return `${attendance.match.team?.name || t("tbd")} vs ${
        attendance.match.opponent
      }`;
    }
    if (attendance.trainingSession) {
      return attendance.trainingSession.name || t("training-session");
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

  const teamName =
    lang === "ar"
      ? attendance.team.arabicName || attendance.team.name
      : attendance.team.name;

  // Calculate attendance statistics for print
  const presentCount =
    attendance.users?.filter((user) => user.status === "PRESENT").length || 0;
  const absentCount =
    attendance.users?.filter((user) => user.status === "ABSENT").length || 0;
  const excusedCount =
    attendance.users?.filter((user) => user.status === "EXCUSED").length || 0;
  const totalUsers = attendance.users?.length || 0;

  return (
    <div className="p-6 bg-white text-black">
      {/* Header with detailed information */}
      <div className="text-center mb-6 border-b pb-4">
        <h1 className="text-2xl font-bold mb-3">{t("attendance-qr-codes")}</h1>

        {/* QR Display Mode Info */}
        <div className="text-sm text-gray-600 mb-3">
          {qrDisplayMode === "checkin" && (
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
              {t("check-in")} {t("qr-codes-only")}
            </span>
          )}
          {qrDisplayMode === "checkout" && (
            <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full">
              {t("check-out")} {t("qr-codes-only")}
            </span>
          )}
          {qrDisplayMode === "both" && (
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              {t("both")} {t("qr-codes")}
            </span>
          )}
        </div>

        <div className="text-lg font-semibold text-gray-700 mb-2">
          {teamName}
        </div>
        <div className="text-md text-gray-600 mb-4">{getEventName()}</div>

        {/* Event Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
          <div>
            <div className="font-medium">{t("event-type")}</div>
            <div>{getEventType()}</div>
          </div>
          {attendance.attendanceLocation && (
            <div>
              <div className="font-medium">{t("location")}</div>
              <div>{attendance.attendanceLocation}</div>
            </div>
          )}
          {attendance.season && (
            <div>
              <div className="font-medium">{t("season")}</div>
              <div>{attendance.season.name}</div>
            </div>
          )}
          <div>
            <div className="font-medium">{t("date")}</div>
            <div>{formatDate(attendance.createdAt, "DD MMM, YYYY", lang)}</div>
          </div>
        </div>

        {/* Attendance Summary */}
        <div className="grid grid-cols-4 gap-4 text-sm">
          <div className="bg-green-50 p-2 rounded">
            <div className="font-bold text-green-700">{presentCount}</div>
            <div className="text-green-600">{t("present")}</div>
          </div>
          <div className="bg-red-50 p-2 rounded">
            <div className="font-bold text-red-700">{absentCount}</div>
            <div className="text-red-600">{t("absent")}</div>
          </div>
          <div className="bg-blue-50 p-2 rounded">
            <div className="font-bold text-blue-700">{excusedCount}</div>
            <div className="text-blue-600">{t("excused")}</div>
          </div>
          <div className="bg-gray-50 p-2 rounded">
            <div className="font-bold text-gray-700">{totalUsers}</div>
            <div className="text-gray-600">{t("total")}</div>
          </div>
        </div>
      </div>

      {/* QR Codes Grid - responsive to display mode */}
      <div
        className={`grid gap-6 ${
          qrDisplayMode === "both"
            ? "grid-cols-2"
            : "grid-cols-1 md:grid-cols-2"
        }`}
      >
        {filteredUsers.map((attendanceUser) => {
          const userName =
            lang === "ar"
              ? attendanceUser.user.arabicName || attendanceUser.user.name
              : attendanceUser.user.name;

          return (
            <div
              key={attendanceUser.id}
              className="border border-gray-300 rounded-lg p-4 page-break-inside-avoid"
            >
              <div className="text-center">
                {/* User Info */}
                <div className="mb-4">
                  <h3 className="font-bold text-lg mb-1">{userName}</h3>
                  <p className="text-sm text-gray-600">
                    {attendanceUser.user.email}
                  </p>
                </div>

                {/* QR Codes */}
                <div
                  className={`gap-4 mb-4 ${
                    qrDisplayMode === "both"
                      ? "grid grid-cols-2"
                      : "flex justify-center"
                  }`}
                >
                  {(() => {
                    const qrCode = attendance.QRCodes?.find(
                      (qr) => qr.user.id === attendanceUser.user.id
                    );
                    return (
                      <>
                        {/* Check-in QR */}
                        {(qrDisplayMode === "checkin" ||
                          qrDisplayMode === "both") && (
                          <div className="text-center">
                            <div className="mb-2 flex justify-center items-center relative">
                              <QRCodeSVG
                                value={
                                  qrCode?.checkInQRCode ||
                                  `check-in:${attendance.id}:${attendanceUser.user.id}`
                                }
                                size={qrDisplayMode === "both" ? 80 : 120}
                                level="M"
                                includeMargin
                              />
                              {/* Used indicator for print */}
                              {qrCode?.checkInUsed && (
                                <div className="absolute top-0 right-0">
                                  <div className="bg-green-600 text-white rounded-full p-1">
                                    <svg
                                      width="12"
                                      height="12"
                                      viewBox="0 0 24 24"
                                      fill="currentColor"
                                    >
                                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                  </div>
                                </div>
                              )}
                            </div>
                            <p className="text-xs font-medium text-green-600">
                              {t("check-in").toUpperCase()}
                              {qrCode?.checkInUsed && " ✓ USED"}
                            </p>
                          </div>
                        )}

                        {/* Check-out QR */}
                        {(qrDisplayMode === "checkout" ||
                          qrDisplayMode === "both") && (
                          <div className="text-center">
                            <div className="mb-2 flex justify-center items-center relative">
                              <QRCodeSVG
                                value={
                                  qrCode?.checkOutQRCode ||
                                  `check-out:${attendance.id}:${attendanceUser.user.id}`
                                }
                                size={qrDisplayMode === "both" ? 80 : 120}
                                level="M"
                                includeMargin
                              />
                              {/* Used indicator for print */}
                              {qrCode?.checkOutUsed && (
                                <div className="absolute top-0 right-0">
                                  <div className="bg-red-600 text-white rounded-full p-1">
                                    <svg
                                      width="12"
                                      height="12"
                                      viewBox="0 0 24 24"
                                      fill="currentColor"
                                    >
                                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                  </div>
                                </div>
                              )}
                            </div>
                            <p className="text-xs font-medium text-red-600">
                              {t("check-out").toUpperCase()}
                              {qrCode?.checkOutUsed && " ✓ USED"}
                            </p>
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>

                {/* Status */}
                <div className="text-xs text-gray-500">
                  {t("status")}:{" "}
                  {t(attendanceUser.status?.toLowerCase() || "absent")}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Print Footer */}
      <div className="mt-8 pt-4 border-t border-gray-300 text-center text-xs text-gray-500">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <div>
            {t("printed-on")}:{" "}
            {formatDate(new Date(), "DD MMM, YYYY hh:mm A", lang)}
          </div>
          <div>
            {t("display-mode")}:{" "}
            {qrDisplayMode === "checkin"
              ? t("check-in-only")
              : qrDisplayMode === "checkout"
              ? t("check-out-only")
              : t("both")}
          </div>
          <div>
            {t("total-members")}: {filteredUsers.length}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media print {
          @page {
            size: A4;
            margin: 1cm;
          }
          .page-break-inside-avoid {
            page-break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
};

export function AttendanceQRCodes({
  attendance,
  lang,
}: AttendanceQRCodesProps) {
  const { t } = useTranslation(lang, "common");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [refreshKey, setRefreshKey] = useState(0);
  const [qrDisplayMode, setQrDisplayMode] = useState<QRDisplayMode>("both");
  const printRef = useRef<HTMLDivElement>(null);
  console.log("attendance", attendance);
  const teamName =
    lang === "ar"
      ? attendance.team.arabicName || attendance.team.name
      : attendance.team.name;
  console.log("attendance", attendance);
  // Calculate attendance statistics
  const presentCount =
    attendance.users?.filter((user) => user.status === "PRESENT").length || 0;
  const absentCount =
    attendance.users?.filter((user) => user.status === "ABSENT").length || 0;
  const excusedCount =
    attendance.users?.filter((user) => user.status === "EXCUSED").length || 0;
  const totalUsers = attendance.users?.length || 0;

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Attendance_QR_Codes_${qrDisplayMode.toUpperCase()}_${teamName}_${formatDate(
      attendance.createdAt,
      lang
    )}`,
    pageStyle: `
      @media print {
        body {
          -webkit-print-color-adjust: exact;
          color-adjust: exact;
        }
        @page {
          size: A4;
          margin: 1cm;
        }
        .page-break-inside-avoid {
          page-break-inside: avoid;
        }
      }
    `,
  });

  // Filter users based on search term and status
  const filteredUsers = (attendance.users || []).filter(
    (attendanceUser: AttendanceOnUser) => {
      const userName =
        lang === "ar"
          ? attendanceUser.user.arabicName || attendanceUser.user.name
          : attendanceUser.user.name;

      // Search term filter
      const matchesSearch =
        searchTerm === "" ||
        userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        attendanceUser.user.email
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      // Status filter
      const matchesStatus =
        statusFilter === "all" ||
        (attendanceUser.status || "ABSENT").toUpperCase() ===
          statusFilter.toUpperCase();

      return matchesSearch && matchesStatus;
    }
  );

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case "PRESENT":
        return "bg-green-100 text-green-800 border-green-200";
      case "ABSENT":
        return "bg-red-100 text-red-800 border-red-200";
      case "EXCUSED":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleStatusUpdate = () => {
    // Force a re-render by updating the key
    setRefreshKey((prev) => prev + 1);
    // In a real app, you might want to refetch the data here
  };

  return (
    <div className="container mx-auto p-4 space-y-4" key={refreshKey}>
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <QrCode className="h-6 w-6" />
            <span>{t("attendance-qr-codes")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">{teamName}</h3>
              <p className="text-muted-foreground">
                {getEventName(attendance, t)}
              </p>
            </div>

            {/* Search and Filters */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder={t("search-by-name-or-email")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Status Filter */}
                <div className="flex items-center gap-2">
                  <Label
                    htmlFor="status-filter"
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {t("filter-by-status")}:
                  </Label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]" id="status-filter">
                      <SelectValue placeholder={t("all-statuses")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t("all-statuses")}</SelectItem>
                      <SelectItem value="PRESENT">{t("present")}</SelectItem>
                      <SelectItem value="ABSENT">{t("absent")}</SelectItem>
                      <SelectItem value="EXCUSED">{t("excused")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Actions and Count */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-sm">
                    {filteredUsers.length} {t("of")}{" "}
                    {attendance.users?.length ?? 0} {t("members")}
                  </Badge>
                  {(searchTerm || statusFilter !== "all") && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSearchTerm("");
                        setStatusFilter("all");
                      }}
                      className="text-xs"
                    >
                      {t("clear-filters")}
                    </Button>
                  )}
                </div>

                <Button
                  onClick={handlePrint}
                  size="sm"
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  <Printer className="mr-2 h-4 w-4" />
                  {t("print-qr-codes")}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compact Event Details and QR Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Event Information */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-base">
              {getEventIcon(attendance)}
              <span>{t("event-information")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={attendance.team.logo}
                  alt={attendance.team.name}
                />
                <AvatarFallback className="text-xs">
                  {teamName.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{teamName}</p>
                <p className="text-xs text-muted-foreground">
                  {getEventType(attendance, t)}
                </p>
              </div>
            </div>

            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {t("event")}:
                </span>
                <span className="text-xs font-medium text-right max-w-[60%] truncate">
                  {getEventName(attendance, t)}
                </span>
              </div>
              {attendance.attendanceLocation && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {t("location")}:
                  </span>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span className="text-xs">
                      {attendance.attendanceLocation}
                    </span>
                  </div>
                </div>
              )}
              {attendance.season && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {t("season")}:
                  </span>
                  <Badge variant="outline" className="text-xs h-5">
                    {attendance.season.name}
                  </Badge>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {t("date")}:
                </span>
                <span className="text-xs">
                  {formatDate(attendance.createdAt, "DD MMM, YYYY", lang)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* QR Code Filter */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-base">
              <QrCode className="h-4 w-4" />
              <span>{t("qr-code-display")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 gap-2">
              <Button
                variant={qrDisplayMode === "checkin" ? "default" : "outline"}
                size="sm"
                onClick={() => setQrDisplayMode("checkin")}
                className="flex items-center gap-2 justify-start"
              >
                <LogIn className="h-4 w-4" />
                <span>{t("check-in")}</span>
              </Button>
              <Button
                variant={qrDisplayMode === "checkout" ? "default" : "outline"}
                size="sm"
                onClick={() => setQrDisplayMode("checkout")}
                className="flex items-center gap-2 justify-start"
              >
                <LogOut className="h-4 w-4" />
                <span>{t("check-out")}</span>
              </Button>
              <Button
                variant={qrDisplayMode === "both" ? "default" : "outline"}
                size="sm"
                onClick={() => setQrDisplayMode("both")}
                className="flex items-center gap-2 justify-start"
              >
                <QrCode className="h-4 w-4" />
                <span>{t("both")}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Results Info */}
      {(searchTerm || statusFilter !== "all") && (
        <div className="text-sm text-muted-foreground">
          {filteredUsers.length === 0 ? (
            <p>{t("no-members-found-with-filters")}</p>
          ) : (
            <div className="flex flex-wrap items-center gap-1">
              <span>
                {t("showing")} {filteredUsers.length} {t("members")}
              </span>
              {searchTerm && (
                <span>
                  {t("matching")} {searchTerm}
                </span>
              )}
              {searchTerm && statusFilter !== "all" && <span>{t("and")}</span>}
              {statusFilter !== "all" && (
                <span>
                  {t("with-status")}
                  <Badge variant="outline" className="ml-1 text-xs">
                    {t(statusFilter.toLowerCase())}
                  </Badge>
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* QR Codes Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.length === 0 && !searchTerm && statusFilter === "all" ? (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            <User className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <p>{t("no-team-members-found-attendance")}</p>
          </div>
        ) : filteredUsers.length === 0 &&
          (searchTerm || statusFilter !== "all") ? (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            <Search className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <div className="space-y-2">
              <p>{t("no-members-found-with-current-filters")}</p>
              <div className="text-sm">
                {searchTerm && (
                  <div>
                    {t("search")}: {searchTerm}
                  </div>
                )}
                {statusFilter !== "all" && (
                  <div>
                    {t("status")}:
                    <Badge variant="outline" className="ml-1 text-xs">
                      {t(statusFilter.toLowerCase())}
                    </Badge>
                  </div>
                )}
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
              }}
              className="mt-4"
            >
              {t("clear-all-filters")}
            </Button>
          </div>
        ) : (
          filteredUsers.map((attendanceUser: AttendanceOnUser) => {
            const userName =
              lang === "ar"
                ? attendanceUser.user.arabicName || attendanceUser.user.name
                : attendanceUser.user.name;

            return (
              <Card key={attendanceUser.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{userName}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {attendanceUser.user.email}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={getStatusColor(
                        attendanceUser.status || "ABSENT"
                      )}
                    >
                      {t(attendanceUser.status?.toLowerCase() || "absent")}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div
                    className={`grid gap-4 ${
                      qrDisplayMode === "both" ? "grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {(() => {
                      const qrCode = attendance.QRCodes?.find(
                        (qr) => qr.user.id === attendanceUser.user.id
                      );
                      return (
                        <>
                          {/* Check-in QR */}
                          {(qrDisplayMode === "checkin" ||
                            qrDisplayMode === "both") && (
                            <div className="text-center space-y-2">
                              <div className="bg-green-50 p-3 rounded-lg flex justify-center items-center relative">
                                <QRCodeSVG
                                  value={
                                    qrCode?.checkInQRCode ||
                                    `check-in:${attendance.id}:${attendanceUser.user.id}`
                                  }
                                  size={qrDisplayMode === "both" ? 100 : 150}
                                  level="M"
                                  includeMargin
                                />
                                {/* Used indicator */}
                                {qrCode?.checkInUsed && (
                                  <div className="absolute top-1 right-1">
                                    <div className="bg-green-600 text-white rounded-full p-1 shadow-lg">
                                      <CheckCircle2 className="h-4 w-4" />
                                    </div>
                                  </div>
                                )}
                              </div>
                              <div className="flex justify-center items-center gap-1">
                                <Badge className="bg-green-100 text-green-800 text-xs">
                                  {t("check-in").toUpperCase()}
                                </Badge>
                                {qrCode?.checkInUsed && (
                                  <span className="text-xs text-green-600 font-medium">
                                    ✓ {t("used")}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Check-out QR */}
                          {(qrDisplayMode === "checkout" ||
                            qrDisplayMode === "both") && (
                            <div className="text-center space-y-2">
                              <div className="bg-red-50 p-3 rounded-lg flex justify-center items-center relative">
                                <QRCodeSVG
                                  value={
                                    qrCode?.checkOutQRCode ||
                                    `check-out:${attendance.id}:${attendanceUser.user.id}`
                                  }
                                  size={qrDisplayMode === "both" ? 100 : 150}
                                  level="M"
                                  includeMargin
                                />
                                {/* Used indicator */}
                                {qrCode?.checkOutUsed && (
                                  <div className="absolute top-1 right-1">
                                    <div className="bg-red-600 text-white rounded-full p-1 shadow-lg">
                                      <CheckCircle2 className="h-4 w-4" />
                                    </div>
                                  </div>
                                )}
                              </div>
                              <div className="flex justify-center items-center gap-1">
                                <Badge className="bg-red-100 text-red-800 text-xs">
                                  {t("check-out").toUpperCase()}
                                </Badge>
                                {qrCode?.checkOutUsed && (
                                  <span className="text-xs text-red-600 font-medium">
                                    ✓ {t("used")}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  {/* Time Information */}
                  {(attendanceUser.checkInTime ||
                    attendanceUser.checkOutTime) && (
                    <div className="mt-4 p-3 bg-muted rounded-lg">
                      <div className="space-y-1 text-sm">
                        {attendanceUser.checkInTime && (
                          <div className="flex items-center gap-2">
                            <LogIn className="h-4 w-4 text-green-600" />
                            <span className="text-green-700">
                              {t("in")}:{" "}
                              {formatDate(
                                attendanceUser.checkInTime,
                                "DD MMM, YYYY hh:mm A",
                                lang
                              )}
                            </span>
                          </div>
                        )}
                        {attendanceUser.checkOutTime && (
                          <div className="flex items-center gap-2">
                            <LogOut className="h-4 w-4 text-red-600" />
                            <span className="text-red-700">
                              {t("out")}:{" "}
                              {formatDate(
                                attendanceUser.checkOutTime,
                                "DD MMM, YYYY hh:mm A",
                                lang
                              )}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <Separator className="my-4" />

                  {/* Status Management */}
                  <div className="flex justify-center">
                    <StatusUpdateDialog
                      attendanceUser={attendanceUser}
                      attendanceId={attendance.id}
                      onStatusUpdate={handleStatusUpdate}
                      lang={lang}
                    />
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Hidden printable component */}
      <div style={{ display: "none" }}>
        <div ref={printRef}>
          <PrintableQRCodes
            attendance={attendance}
            filteredUsers={filteredUsers}
            lang={lang}
            qrDisplayMode={qrDisplayMode}
          />
        </div>
      </div>
    </div>
  );
}
