"use client";

import { createAttendance } from "@/actions/attendance/create-attendance";
import { useTranslation } from "@/app/i18n/client";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormSelect } from "@/components/shared/fields/form-select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Attendance } from "@/types/attendance";
import { Camp } from "@/types/camp";
import { Match } from "@/types/match";
import { Team } from "@/types/team";
import { TrainingSession } from "@/types/training-session";
import { formatDate } from "@/utils/format-date";
import {
  AttendanceFormInput,
  AttendanceFormSchema,
} from "@/utils/validators/attendance.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";

interface AttendanceFormProps {
  teams: Team[];
  matches: Match[];
  trainingSessions: TrainingSession[];
  camps: Camp[];
  lang: string;
  record?: Attendance;
  onOpenChange: (open: boolean) => void;
}

export function AttendanceForm({
  teams,
  matches,
  trainingSessions,
  camps,
  lang,
  record,
  onOpenChange,
}: AttendanceFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [eventType, setEventType] = useState<
    "match" | "training" | "camp" | "location" | null
  >(null);
  const { t } = useTranslation(lang, "common");

  const form = useForm<AttendanceFormInput>({
    resolver: zodResolver(AttendanceFormSchema),
    defaultValues: {
      teamId: record?.team.id || "",
      matchId: record?.match?.id || null,
      trainingSessionId: record?.trainingSession?.id || null,
      campId: record?.camp?.id || null,
      attendanceLocation: record?.attendanceLocation || null,
      date: record?.date ? new Date(record.date) : undefined,
    },
  });

  const watchedTeamId = form.watch("teamId");
  const watchedMatch = form.watch("matchId");
  const watchedTraining = form.watch("trainingSessionId");
  const watchedCamp = form.watch("campId");
  const watchedLocation = form.watch("attendanceLocation");

  // Update selected team when teamId changes
  useEffect(() => {
    if (watchedTeamId) {
      const team = teams.find((t) => t.id === watchedTeamId);
      setSelectedTeam(team || null);
    } else {
      setSelectedTeam(null);
    }
  }, [watchedTeamId, teams]);

  // Handle event type selection - make them mutually exclusive
  useEffect(() => {
    const activeFields = [
      { field: watchedMatch, type: "match" as const },
      { field: watchedTraining, type: "training" as const },
      { field: watchedCamp, type: "camp" as const },
      { field: watchedLocation, type: "location" as const },
    ].filter((item) => item.field && item.field.trim() !== "");

    if (activeFields.length > 0) {
      setEventType(activeFields[0].type);
    } else {
      setEventType(null);
    }
  }, [watchedMatch, watchedTraining, watchedCamp, watchedLocation]);

  const onSubmit = async (data: AttendanceFormInput) => {
    setIsLoading(true);
    try {
      const result = await createAttendance(data);

      if (result.status) {
        toast.success("Attendance created successfully");
        onOpenChange(false);
        form.reset();
      } else {
        toast.error(result.message || "Failed to create attendance");
        if (result.fieldErrors) {
          Object.entries(result.fieldErrors).forEach(([field, message]) => {
            form.setError(field as keyof AttendanceFormInput, {
              message: Array.isArray(message) ? message.join(", ") : message,
            });
          });
        }
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  // Clear other fields when one is selected
  const handleEventFieldChange = (
    fieldName: keyof AttendanceFormInput,
    value: string | null
  ) => {
    // Clear other event fields when one is selected
    if (value && value.trim() !== "") {
      if (fieldName !== "matchId") form.setValue("matchId", null);
      if (fieldName !== "trainingSessionId")
        form.setValue("trainingSessionId", null);
      if (fieldName !== "campId") form.setValue("campId", null);
      if (fieldName !== "attendanceLocation") {
        form.setValue("attendanceLocation", null);
        form.setValue("date", undefined);
      }
    }
    form.setValue(fieldName, value);
  };

  // Filter options based on selected team
  const filteredMatches = matches.filter(
    (match) => match.team?.id === watchedTeamId
  );

  const filteredTrainingSessions = trainingSessions.filter(
    (session) => session.team?.id === watchedTeamId
  );

  const filteredCamps = camps.filter((camp) => camp.team?.id === watchedTeamId);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>{t("create-attendance")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1  gap-6">
                <FormSelect
                  fieldName="teamId"
                  label="form-team"
                  placeholder="form-team-placeholder"
                  lang={lang}
                  options={teams.map((team) => ({
                    label:
                      lang === "ar" ? team.arabicName || team.name : team.name,
                    value: team.id,
                  }))}
                  required
                />

                {selectedTeam && (
                  <>
                    <Separator />

                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-medium">
                          {t("event-type")}
                        </h3>
                        <span className="text-sm text-muted-foreground">
                          {t("choose-one-option")}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormSelect
                          fieldName="matchId"
                          label={t("match")}
                          placeholder={t("select-a-match")}
                          lang={lang}
                          disabled={eventType !== null && eventType !== "match"}
                          options={filteredMatches.map((match) => ({
                            label: `${
                              lang === "ar"
                                ? match.team?.arabicName ||
                                  match.team?.name ||
                                  t("tbd")
                                : match.team?.name || t("tbd")
                            } vs ${match.opponent}`,
                            value: match.id,
                          }))}
                        />

                        <FormSelect
                          fieldName="trainingSessionId"
                          label={t("training-session")}
                          placeholder={t("select-training")}
                          lang={lang}
                          disabled={
                            eventType !== null && eventType !== "training"
                          }
                          options={filteredTrainingSessions.map((session) => ({
                            label: `${session.name} - ${formatDate(
                              session.startDate,
                              "DD MMM, YYYY hh:mm a",
                              lang
                            )}`,
                            value: session.id,
                          }))}
                        />

                        <FormSelect
                          fieldName="campId"
                          label={t("camp")}
                          placeholder={t("select-a-camp")}
                          lang={lang}
                          disabled={eventType !== null && eventType !== "camp"}
                          options={filteredCamps.map((camp) => ({
                            label: camp.name,
                            value: camp.id,
                          }))}
                        />

                        <div className="space-y-4">
                          <FormInput
                            fieldName="attendanceLocation"
                            label="form-custom-location"
                            placeholder="form-custom-location-placeholder"
                            type="text"
                            lang={lang}
                            disabled={
                              eventType !== null && eventType !== "location"
                            }
                          />

                          {/* Date/Time field for custom location */}
                          {(eventType === "location" || watchedLocation) && (
                            <div className="space-y-2">
                              <Alert>
                                <AlertCircle className="h-4 w-4" />
                                <AlertDescription>
                                  {t("date-and-time-required")}
                                </AlertDescription>
                              </Alert>
                              <FormInput
                                fieldName="date"
                                label="form-date-time"
                                placeholder="form-date-time-placeholder"
                                type="datetime-local"
                                lang={lang}
                                required
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="flex items-center justify-end space-x-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onOpenChange(false)}
                    disabled={isLoading}
                  >
                    {t("cancel")}
                  </Button>
                  <Button type="submit" disabled={isLoading || !selectedTeam}>
                    {isLoading && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    {record ? t("update") : t("create")} {t("attendance")}
                  </Button>
                </div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
