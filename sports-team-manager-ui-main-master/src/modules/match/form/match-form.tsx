"use client";
import { createMatch } from "@/actions/match/create-match";
import { updateMatch } from "@/actions/match/update-match";
import { useTranslation } from "@/app/i18n/client";
import { FormDateTime } from "@/components/shared/fields/form-datetime";
import { FormFile } from "@/components/shared/fields/form-file";
import { FormInput } from "@/components/shared/fields/form-input";
import { FormMultiSelect } from "@/components/shared/fields/form-multi-select";
import { FormSelect } from "@/components/shared/fields/form-select";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { MatchStatus, MatchStatusLabels } from "@/data/MatchStatus.enum";
import { Hall } from "@/types/hall";
import { League } from "@/types/league";
import { Match } from "@/types/match";
import { Team } from "@/types/team";
import { User } from "@/types/user";
import {
  MatchFormInput,
  MatchFormSchema,
} from "@/utils/validators/match.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { InfoCircledIcon, ReloadIcon } from "@radix-ui/react-icons";
import { useEffect, useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const MatchForm = ({
  record,
  lang,
  onOpenChange,
  teams,
  halls,
  leagues,
  users,
}: {
  record?: Match;
  lang: string;
  onOpenChange: (open: boolean) => void;
  teams: Team[];
  halls: Hall[];
  leagues: League[];
  users: User[];
}) => {
  const [isSubmitting, startSubmitTransition] = useTransition();
  const { t } = useTranslation(lang, "form");
  const isEditing = !!record;

  const onSubmit = async (data: MatchFormInput) => {
    startSubmitTransition(async () => {
      const formData = new FormData();
      formData.append("teamId", data.teamId);
      formData.append("name", data.name || "");
      formData.append("arabicName", data.arabicName || "");
      formData.append("hallId", data.hallId || "");
      formData.append("leagueId", data.leagueId || "");
      formData.append("opponent", data.opponent);
      formData.append("score", data.score || "");
      formData.append("resultType", data.resultType || "");
      formData.append("date", data.date.toISOString());

      // Add player selections as JSON strings
      formData.append(
        "mainPlayersIds",
        JSON.stringify(data.mainPlayersIds || [])
      );
      formData.append(
        "subPlayersIds",
        JSON.stringify(data.subPlayersIds || [])
      );
      formData.append(
        "administrativesIds",
        JSON.stringify(data.administrativesIds || [])
      );

      if (data.documents && data.documents.length > 0) {
        for (let i = 0; i < data.documents.length; i++) {
          formData.append("documents", data.documents[i]);
        }
      }

      let res;
      if (record) {
        res = await updateMatch(record.id, formData);
      } else {
        res = await createMatch(formData);
      }

      if (!res.status) {
        toast.error(res.message);
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  const defaultValues = useMemo<MatchFormInput>(() => {
    return {
      teamId: undefined,
      name: undefined,
      arabicName: undefined,
      date: undefined,
      hallId: undefined,
      matchLocation: undefined,
      leagueId: undefined,
      opponent: undefined,
      score: undefined,
      resultType: undefined,
      mainPlayersIds: [],
      subPlayersIds: [],
      administrativesIds: [],
      ...(record
        ? {
            ...record,
            teamId: record.team?.id || undefined,
            hallId: record.hall?.id || undefined,
            leagueId: record.league?.id || undefined,
            date: record.date ? new Date(record.date) : undefined,
            mainPlayersIds: record.mainPlayers
              ? record.mainPlayers.map((player) => player.id)
              : [],
            subPlayersIds: record.subPlayers
              ? record.subPlayers.map((player) => player.id)
              : [],
            administrativesIds: record.administratives
              ? record.administratives.map((player) => player.id)
              : [],
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(MatchFormSchema),
    defaultValues,
  });

  // Watch form values for filtering
  const teamId = form.watch("teamId");
  const hallId = form.watch("hallId");
  const mainPlayersIds = form.watch("mainPlayersIds") || [];
  const subPlayersIds = form.watch("subPlayersIds") || [];
  const administrativesIds = form.watch("administrativesIds") || [];

  const showMatchLocation = !hallId;

  // Filter leagues and halls based on selected team
  const filteredLeagues = useMemo(() => {
    if (!teamId) return leagues;
    return leagues.filter(
      (league) =>
        league.team?.id === teamId ||
        (isEditing && league.id === record?.league?.id)
    );
  }, [teamId, leagues, isEditing, record]);

  const filteredHalls = useMemo(() => {
    if (!teamId) return halls;
    return halls;
  }, [teamId, halls]);

  // Filter users based on selected team only
  const teamUsers = useMemo(() => {
    if (!teamId) return [];

    return users.filter(
      (user) => user.teams && user.teams.some((team) => team.id === teamId)
    );
  }, [teamId, users]);

  // Get available users for each field with exclusion logic
  const availableMainPlayers = useMemo(() => {
    const excludedIds = [...subPlayersIds, ...administrativesIds];
    return teamUsers.filter((user) => !excludedIds.includes(user.id));
  }, [teamUsers, subPlayersIds, administrativesIds]);

  const availableSubPlayers = useMemo(() => {
    const excludedIds = [...mainPlayersIds, ...administrativesIds];
    return teamUsers.filter((user) => !excludedIds.includes(user.id));
  }, [teamUsers, mainPlayersIds, administrativesIds]);

  const availableAdministratives = useMemo(() => {
    const excludedIds = [...mainPlayersIds, ...subPlayersIds];
    return teamUsers.filter((user) => !excludedIds.includes(user.id));
  }, [teamUsers, mainPlayersIds, subPlayersIds]);

  // Reset dependent fields when team changes
  useEffect(() => {
    if (!isEditing || (isEditing && teamId !== record?.team?.id)) {
      form.setValue("leagueId", undefined);
      form.setValue("hallId", undefined);
      form.setValue("mainPlayersIds", []);
      form.setValue("subPlayersIds", []);
      form.setValue("administrativesIds", []);
    }
  }, [teamId, form, isEditing, record]);

  // Generate status options from enum
  const statusOptions = Object.values(MatchStatus).map((status) => ({
    value: status,
    label: MatchStatusLabels[status],
  }));

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="space-y-1">
          <FormSelect<MatchFormInput>
            fieldName="teamId"
            label="form-team"
            lang={lang}
            placeholder="form-team-placeholder"
            options={teams.map((team) => ({
              value: team.id,
              label: lang === "ar" ? team.arabicName || team.name : team.name,
            }))}
            required
          />
          {!teamId && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1 ml-1">
              <InfoCircledIcon className="h-3 w-3" />
              <span>{t("form-select-team-first-hint")}</span>
            </div>
          )}
        </div>
        <FormSelect<MatchFormInput>
          fieldName="leagueId"
          label="form-league"
          lang={lang}
          placeholder={
            !teamId ? "form-select-team-first" : "form-league-placeholder"
          }
          options={filteredLeagues.map((league) => ({
            value: league.id,
            label:
              lang === "ar" ? league.arabicName || league.name : league.name,
          }))}
          disabled={!teamId}
        />
        <FormInput<MatchFormInput>
          fieldName="name"
          label="form-name"
          type="text"
          lang={lang}
          placeholder="form-name-placeholder"
        />
        <FormInput<MatchFormInput>
          fieldName="arabicName"
          label="form-arabic-name"
          type="text"
          lang={lang}
          placeholder="form-arabic-name-placeholder"
        />
        <FormDateTime<MatchFormInput>
          fieldName="date"
          label="form-match-date"
          lang={lang}
          required
        />
        <FormInput<MatchFormInput>
          fieldName="opponent"
          label="form-opponent"
          type="text"
          lang={lang}
          placeholder="form-opponent-placeholder"
          required
        />
        <FormSelect<MatchFormInput>
          fieldName="hallId"
          label="form-hall"
          lang={lang}
          placeholder={
            !teamId ? "form-select-team-first" : "form-hall-placeholder"
          }
          options={filteredHalls.map((hall) => ({
            value: hall.id,
            label: hall.name,
          }))}
          disabled={!teamId}
        />
        {isEditing && (
          <>
            <FormInput<MatchFormInput>
              fieldName="score"
              label="form-score"
              type="text"
              lang={lang}
              placeholder="form-score-placeholder"
            />
            <FormSelect<MatchFormInput>
              fieldName="resultType"
              label="form-result-type"
              lang={lang}
              placeholder="form-result-type-placeholder"
              options={[
                { value: "WIN", label: t("result-type-win") },
                { value: "LOSE", label: t("result-type-loss") },
                { value: "DRAW", label: t("result-type-draw") },
              ]}
            />
          </>
        )}

        <div className="col-span-full">
          <h3 className="text-lg font-semibold mb-4">
            {t("form-team-selection")}
          </h3>
        </div>

        <div className="space-y-1">
          <FormMultiSelect<MatchFormInput>
            fieldName="mainPlayersIds"
            label="form-main-players"
            lang={lang}
            placeholder={
              !teamId
                ? "form-select-team-first"
                : "form-main-players-placeholder"
            }
            options={availableMainPlayers.map((user) => ({
              value: user.id,
              label: lang === "ar" ? user.arabicName || user.name : user.name,
            }))}
            disabled={!teamId}
          />
          {!teamId && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1 ml-1">
              <InfoCircledIcon className="h-3 w-3" />
              <span>{t("form-select-team-first-hint")}</span>
            </div>
          )}
        </div>

        <div className="space-y-1">
          <FormMultiSelect<MatchFormInput>
            fieldName="subPlayersIds"
            label="form-sub-players"
            lang={lang}
            placeholder={
              !teamId
                ? "form-select-team-first"
                : "form-sub-players-placeholder"
            }
            options={availableSubPlayers.map((user) => ({
              value: user.id,
              label: lang === "ar" ? user.arabicName || user.name : user.name,
            }))}
            disabled={!teamId}
          />
          {!teamId && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1 ml-1">
              <InfoCircledIcon className="h-3 w-3" />
              <span>{t("form-select-team-first-hint")}</span>
            </div>
          )}
        </div>

        <div className="space-y-1 col-span-full">
          <FormMultiSelect<MatchFormInput>
            fieldName="administrativesIds"
            label="form-administratives"
            lang={lang}
            placeholder={
              !teamId
                ? "form-select-team-first"
                : "form-administratives-placeholder"
            }
            options={availableAdministratives.map((user) => ({
              value: user.id,
              label: lang === "ar" ? user.arabicName || user.name : user.name,
            }))}
            disabled={!teamId}
          />
          {!teamId && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1 ml-1">
              <InfoCircledIcon className="h-3 w-3" />
              <span>{t("form-select-team-first-hint")}</span>
            </div>
          )}
        </div>

        <div className="col-span-full">
          <FormFile
            fieldName="documents"
            label={isEditing ? "form-add-documents" : "form-documents"}
            lang={lang}
            placeholder="form-documents-placeholder"
            maxFiles={5}
          />
        </div>
        <div className="flex justify-end gap-2 col-span-full">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <ReloadIcon className="mx-2 animate-spin" />}
            {t("form-submit")}
          </Button>
        </div>
      </form>
    </Form>
  );
};
