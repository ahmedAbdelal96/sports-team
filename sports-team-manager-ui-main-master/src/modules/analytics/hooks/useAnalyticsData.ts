"use client";

import { getAttendances } from "@/actions/attendance/get-attendances";
import { getCamps } from "@/actions/camp/get-camps";
import { getContracts } from "@/actions/contracts/get-contracts";
import { getInjuries } from "@/actions/injury/get-injuries";
import { getLeagues } from "@/actions/league/get-leagues";
import { getMatches } from "@/actions/match/get-matches";
import { getPenalties } from "@/actions/penalty/get-penalties";
import { getSeasons } from "@/actions/season/get-seasons";
import { getTrainingSessions } from "@/actions/training-session/get-training-sessions";
import { getUsers } from "@/actions/user/get_users";
import { Attendance } from "@/types/attendance";
import { Camp } from "@/types/camp";
import { Contract } from "@/types/contract";
import { Injury } from "@/types/injury";
import { League } from "@/types/league";
import { Match } from "@/types/match";
import { Penalty } from "@/types/penalty";
import { Season } from "@/types/season";
import { TrainingSession } from "@/types/training-session";
import { User } from "@/types/user";
import { useEffect, useState } from "react";
import { DashboardMetrics } from "../types/analytics.types";
import {
  calculateAttendanceMetrics,
  calculateContractMetrics,
  calculateInjuryMetrics,
  calculateMatchMetrics,
  calculatePenaltyMetrics,
  calculateUserMetrics,
  generateCampData,
  generateInjuryTrends,
  generateLeagueData,
  generatePerformanceTrend,
  generateRecentActivity,
  generateTrainingData,
} from "../utils/calculations";
import { METRIC_DEFAULTS } from "../utils/constants";

export const useAnalyticsData = (teamId: string, lang: string) => {
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [selectedSeason, setSelectedSeason] = useState<string>("all");
  const [matches, setMatches] = useState<Match[]>([]);
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [injuries, setInjuries] = useState<Injury[]>([]);
  const [penalties, setPenalties] = useState<Penalty[]>([]);
  const [trainingSessions, setTrainingSessions] = useState<TrainingSession[]>(
    [],
  );
  const [leagues, setLeagues] = useState<League[]>([]);
  const [camps, setCamps] = useState<Camp[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [metrics, setMetrics] = useState<DashboardMetrics>(METRIC_DEFAULTS);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          seasonsResult,
          matchesResult,
          attendancesResult,
          injuriesResult,
          trainingSessionsResult,
          leaguesResult,
          campsResult,
          usersResult,
          contractsResult,
          penaltiesResult,
        ] = await Promise.all([
          getSeasons(),
          getMatches(
            selectedSeason !== "all"
              ? { season: selectedSeason, team: teamId }
              : { team: teamId },
          ),
          getAttendances(
            selectedSeason !== "all"
              ? { season: selectedSeason, team: teamId }
              : { team: teamId },
          ),
          getInjuries(
            selectedSeason !== "all"
              ? { season: selectedSeason, team: teamId }
              : { team: teamId },
          ),
          getTrainingSessions(
            selectedSeason !== "all"
              ? { season: selectedSeason, team: teamId }
              : { team: teamId },
          ),
          getLeagues(
            selectedSeason !== "all"
              ? { season: selectedSeason, team: teamId }
              : { team: teamId },
          ),
          getCamps(
            selectedSeason !== "all"
              ? { season: selectedSeason, team: teamId }
              : { team: teamId },
          ),
          getUsers(
            selectedSeason !== "all"
              ? { season: selectedSeason, team: teamId }
              : { team: teamId },
          ),
          getContracts(
            selectedSeason !== "all"
              ? { season: selectedSeason, team: teamId }
              : { team: teamId },
          ),
          getPenalties(
            selectedSeason !== "all"
              ? { season: selectedSeason, team: teamId }
              : { team: teamId },
          ),
        ]);

        if (seasonsResult.status && seasonsResult.data?.data) {
          setSeasons(seasonsResult.data.data);
        } else {
          setSeasons([]);
        }

        if (matchesResult.status && matchesResult.data) {
          setMatches(matchesResult.data.data || []);
        }

        if (attendancesResult.status && attendancesResult.data) {
          setAttendances(attendancesResult.data.data || []);
        }

        if (injuriesResult.status && injuriesResult.data) {
          setInjuries(injuriesResult.data.data || []);
        }

        if (trainingSessionsResult.status && trainingSessionsResult.data) {
          setTrainingSessions(trainingSessionsResult.data.data || []);
        }

        if (leaguesResult.status && leaguesResult.data) {
          setLeagues(leaguesResult.data.data || []);
        }

        if (campsResult.status && campsResult.data) {
          setCamps(campsResult.data.data || []);
        }

        if (usersResult.status && usersResult.data) {
          setUsers(usersResult.data.data || []);
        }

        if (contractsResult.status && contractsResult.data) {
          setContracts(contractsResult.data.data || []);
        }

        if (penaltiesResult.status && penaltiesResult.data) {
          setPenalties(penaltiesResult.data.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

    fetchData();
  }, [selectedSeason, teamId, lang]);

  // Calculate metrics
  useEffect(() => {
    const calculateMetrics = () => {
      const matchMetrics = calculateMatchMetrics(matches);
      const attendanceMetrics = calculateAttendanceMetrics(attendances);
      const injuryMetrics = calculateInjuryMetrics(injuries);
      const contractMetrics = calculateContractMetrics(contracts);
      const userMetrics = calculateUserMetrics(users);
      const penaltyMetrics = calculatePenaltyMetrics(penalties);
      const performanceTrend = generatePerformanceTrend(matches, contracts);
      const injuryTrends = generateInjuryTrends(injuries);
      const trainingData = generateTrainingData(trainingSessions);
      const campData = generateCampData(camps);
      const leagueData = generateLeagueData(leagues);
      const recentActivity = generateRecentActivity(
        matches,
        trainingSessions,
        injuries,
        camps,
      );

      setMetrics({
        ...userMetrics,
        ...matchMetrics,
        ...attendanceMetrics,
        ...injuryMetrics,
        ...contractMetrics,
        ...penaltyMetrics,
        totalTrainingSessions: trainingSessions.length,
        totalCamps: camps.length,
        totalLeagues: leagues.length,
        performanceTrend,
        recentActivity,
        injuryTrends,
        trainingData,
        campData,
        leagueData,
        penaltyTrends: [],
      });
    };

    calculateMetrics();
  }, [
    matches,
    attendances,
    injuries,
    trainingSessions,
    camps,
    leagues,
    contracts,
    users,
    penalties,
    teamId,
    lang,
  ]);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Trigger data refetch
    setTimeout(() => setRefreshing(false), 2000);
  };

  return {
    seasons,
    selectedSeason,
    setSelectedSeason,
    matches,
    attendances,
    injuries,
    trainingSessions,
    leagues,
    camps,
    users,
    contracts,
    penalties,
    loading,
    refreshing,
    metrics,
    handleRefresh,
  };
};
