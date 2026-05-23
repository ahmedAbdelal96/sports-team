import { InjuryTypes } from "@/data/injury-types";
import { MatchResultTypes } from "@/data/match-result-type";
import { Attendance } from "@/types/attendance";
import { Camp } from "@/types/camp";
import { Contract } from "@/types/contract";
import { Injury } from "@/types/injury";
import { League } from "@/types/league";
import { Match } from "@/types/match";
import { Penalty } from "@/types/penalty";
import { TrainingSession } from "@/types/training-session";
import { User } from "@/types/user";

export const calculateMatchMetrics = (matches: Match[]) => {
  const totalMatches = matches.length;
  const wins = matches.filter(
    (m) => m.resultType === MatchResultTypes.WIN,
  ).length;
  const draws = matches.filter(
    (m) => m.resultType === MatchResultTypes.DRAW,
  ).length;
  const losses = matches.filter(
    (m) => m.resultType === MatchResultTypes.LOSE,
  ).length;
  const winPercentage =
    totalMatches > 0 ? Math.round((wins / totalMatches) * 100) : 0;

  let goalsScored = 0;
  let goalsConceded = 0;

  matches.forEach((match) => {
    if (match.score) {
      const [home, away] = match.score.split("-").map(Number);
      if (!isNaN(home) && !isNaN(away)) {
        goalsScored += home;
        goalsConceded += away;
      }
    }
  });

  return {
    totalMatches,
    wins,
    draws,
    losses,
    winPercentage,
    goalsScored,
    goalsConceded,
    goalDifference: goalsScored - goalsConceded,
  };
};

export const calculateAttendanceMetrics = (attendances: Attendance[]) => {
  const totalAttendance = attendances.reduce(
    (sum, att) => sum + (att.users?.length || 0),
    0,
  );
  const averageAttendance =
    attendances.length > 0
      ? Math.round(totalAttendance / attendances.length)
      : 0;
  const attendanceRate =
    averageAttendance > 0 ? Math.round((averageAttendance / 30) * 100) : 0;

  return {
    totalAttendance,
    averageAttendance,
    attendanceRate,
    totalSessions: attendances.length,
  };
};

export const calculateInjuryMetrics = (injuries: Injury[]) => {
  const now = new Date();

  const activeInjuries = injuries.filter((injury) => {
    const fromDate = new Date(injury.fromDate);
    const toDate = new Date(injury.toDate);
    return now >= fromDate && now <= toDate;
  }).length;

  const currentMonth = new Date().getMonth();
  const recoveredThisMonth = injuries.filter((injury) => {
    const toDate = new Date(injury.toDate);
    return toDate.getMonth() === currentMonth && toDate < new Date();
  }).length;

  const completedInjuries = injuries.filter(
    (injury) => new Date(injury.toDate) < new Date(),
  );

  const averageRecoveryDays =
    completedInjuries.length > 0
      ? Math.round(
          completedInjuries.reduce((sum, injury) => {
            const days = Math.ceil(
              (new Date(injury.toDate).getTime() -
                new Date(injury.fromDate).getTime()) /
                (1000 * 60 * 60 * 24),
            );
            return sum + days;
          }, 0) / completedInjuries.length,
        )
      : 0;

  // Count injuries by severity
  const minorInjuries = injuries.filter(
    (injury) => injury.severity.toUpperCase() === InjuryTypes.MINOR,
  ).length;

  const moderateInjuries = injuries.filter(
    (injury) => injury.severity.toUpperCase() === InjuryTypes.MODERATE,
  ).length;

  const severeInjuries = injuries.filter(
    (injury) => injury.severity.toUpperCase() === InjuryTypes.SEVERE,
  ).length;

  return {
    activeInjuries,
    recoveredThisMonth,
    averageRecoveryDays,
    minorInjuries,
    moderateInjuries,
    severeInjuries,
  };
};

export const generatePerformanceTrend = (
  matches: Match[],
  contracts: Contract[],
) => {
  return Array.from({ length: 6 }, (_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (5 - i));
    const monthName = month.toLocaleDateString("en", { month: "short" });

    const monthMatches = matches.filter((match) => {
      const matchDate = new Date(match.date);
      return (
        matchDate.getMonth() === month.getMonth() &&
        matchDate.getFullYear() === month.getFullYear()
      );
    });

    // Calculate collections for this month
    const monthCollections = contracts.reduce((sum, contract) => {
      const monthlyPayments =
        contract.contractPayments?.filter((payment) => {
          const paymentDate = new Date(payment.paymentDate);
          return (
            paymentDate.getMonth() === month.getMonth() &&
            paymentDate.getFullYear() === month.getFullYear()
          );
        }) || [];

      return (
        sum +
        monthlyPayments.reduce(
          (paymentSum, payment) => paymentSum + payment.amount,
          0,
        )
      );
    }, 0);

    return {
      month: monthName,
      wins: monthMatches.filter((m) => m.resultType === "WIN").length,
      losses: monthMatches.filter((m) => m.resultType === "LOSS").length,
      attendance: Math.floor(Math.random() * 20) + 80, // Mock attendance %
      collections: monthCollections,
    };
  });
};

export const generateInjuryTrends = (injuries: Injury[]) => {
  return Array.from({ length: 6 }, (_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (5 - i));
    const monthName = month.toLocaleDateString("en", { month: "short" });

    const monthInjuries = injuries.filter((injury) => {
      const injuryDate = new Date(injury.fromDate);
      return (
        injuryDate.getMonth() === month.getMonth() &&
        injuryDate.getFullYear() === month.getFullYear()
      );
    });

    const monthRecovered = injuries.filter((injury) => {
      const recoveryDate = new Date(injury.toDate);
      return (
        recoveryDate.getMonth() === month.getMonth() &&
        recoveryDate.getFullYear() === month.getFullYear() &&
        recoveryDate < new Date()
      );
    });

    return {
      month: monthName,
      injuries: monthInjuries.length,
      recovered: monthRecovered.length,
      severity: monthInjuries.length > 0 ? monthInjuries[0].severity : "None",
    };
  });
};

export const generateTrainingData = (trainingSessions: TrainingSession[]) => {
  return Array.from({ length: 6 }, (_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (5 - i));
    const monthName = month.toLocaleDateString("en", { month: "short" });

    const monthSessions = trainingSessions.filter((session) => {
      const sessionDate = new Date(session.startDate);
      return (
        sessionDate.getMonth() === month.getMonth() &&
        sessionDate.getFullYear() === month.getFullYear()
      );
    });

    const avgDuration =
      monthSessions.length > 0
        ? Math.round(
            monthSessions.reduce((sum, s) => sum + s.duration, 0) /
              monthSessions.length,
          )
        : 0;

    return {
      month: monthName,
      sessions: monthSessions.length,
      attendance: Math.floor(Math.random() * 20) + 80, // Mock attendance %
      duration: avgDuration || 90,
    };
  });
};

export const generateCampData = (camps: Camp[]) => {
  return camps.slice(0, 3).map((camp) => {
    const duration = Math.ceil(
      (new Date(camp.endDate).getTime() - new Date(camp.startDate).getTime()) /
        (1000 * 60 * 60 * 24),
    );
    return {
      name: camp.name,
      duration: duration,
      participants:
        camp.attendances?.length || Math.floor(Math.random() * 20) + 15,
      location: camp.location,
    };
  });
};

export const generateLeagueData = (leagues: League[]) => {
  return leagues.slice(0, 3).map((league) => {
    const leagueMatches = league.matches || [];
    const wins = leagueMatches.filter((m) => m.resultType === "WIN").length;
    const losses = leagueMatches.filter((m) => m.resultType === "LOSS").length;

    return {
      name: league.name,
      matches: leagueMatches.length,
      wins: wins,
      losses: losses,
    };
  });
};

export const generateRecentActivity = (
  matches?: Match[],
  trainingSessions?: TrainingSession[],
  injuries?: Injury[],
  camps?: Camp[],
) => {
  const activities: Array<{
    id: string;
    type: string;
    description: string;
    timestamp: Date;
    status: "success" | "warning" | "error";
  }> = [];

  // Add recent matches
  if (matches) {
    const recentMatches = matches
      .filter((match) => new Date(match.date) <= new Date())
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 2);

    recentMatches.forEach((match) => {
      activities.push({
        id: `match-${match.id}`,
        type: "match",
        description: `${
          match.resultType === "WIN"
            ? "Victory"
            : match.resultType === "LOSS"
              ? "Defeat"
              : "Draw"
        } against ${match.opponent}`,
        timestamp: new Date(match.date),
        status:
          match.resultType === "WIN"
            ? "success"
            : match.resultType === "LOSS"
              ? "error"
              : "warning",
      });
    });
  }

  // Add recent training sessions
  if (trainingSessions) {
    const recentSessions = trainingSessions
      .filter((session) => new Date(session.startDate) <= new Date())
      .sort(
        (a, b) =>
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
      )
      .slice(0, 1);

    recentSessions.forEach((session) => {
      activities.push({
        id: `training-${session.id}`,
        type: "training",
        description: `Training session: ${session.name}`,
        timestamp: new Date(session.startDate),
        status: "success",
      });
    });
  }

  // Add recent injuries
  if (injuries) {
    const recentInjuries = injuries
      .sort(
        (a, b) =>
          new Date(b.fromDate).getTime() - new Date(a.fromDate).getTime(),
      )
      .slice(0, 1);

    recentInjuries.forEach((injury) => {
      activities.push({
        id: `injury-${injury.id}`,
        type: "injury",
        description: `${injury.severity} injury reported for ${injury.user.name}`,
        timestamp: new Date(injury.fromDate),
        status: "warning",
      });
    });
  }

  // Add recent camps
  if (camps) {
    const recentCamps = camps
      .filter((camp) => new Date(camp.startDate) <= new Date())
      .sort(
        (a, b) =>
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
      )
      .slice(0, 1);

    recentCamps.forEach((camp) => {
      activities.push({
        id: `camp-${camp.id}`,
        type: "camp",
        description: `Camp started: ${camp.name}`,
        timestamp: new Date(camp.startDate),
        status: "success",
      });
    });
  }

  // Sort by timestamp and return the most recent 4 activities
  return activities
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 4);
};

export const calculateUserMetrics = (users: User[]) => {
  const totalUsers = users.length;
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  // Calculate active users (users with recent activity - e.g., created in last 3 months)
  const threeMonthsAgo = new Date();
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

  const activeUsers = users.filter((user) => {
    const createdAt = new Date(user.createdAt);
    return createdAt >= threeMonthsAgo;
  }).length;

  // Calculate new users this month
  const newUsersThisMonth = users.filter((user) => {
    const createdAt = new Date(user.createdAt);
    return (
      createdAt.getMonth() === currentMonth &&
      createdAt.getFullYear() === currentYear
    );
  }).length;

  // Calculate user retention rate (simplified: active users / total users * 100)
  const userRetentionRate =
    totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0;

  return {
    totalUsers,
    activeUsers,
    newUsersThisMonth,
    userRetentionRate,
  };
};

export const calculateContractMetrics = (contracts: Contract[]) => {
  const totalContracts = contracts.length;
  const totalDues = contracts.reduce(
    (sum, contract) => sum + contract.totalDues,
    0,
  );
  const totalReceived = contracts.reduce(
    (sum, contract) => sum + contract.amountRecieved,
    0,
  );
  const totalOutstanding = totalDues - totalReceived;

  // Calculate monthly collections (current month)
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyCollections = contracts.reduce((sum, contract) => {
    const monthlyPayments =
      contract.contractPayments?.filter((payment) => {
        const paymentDate = new Date(payment.paymentDate);
        return (
          paymentDate.getMonth() === currentMonth &&
          paymentDate.getFullYear() === currentYear
        );
      }) || [];

    return (
      sum +
      monthlyPayments.reduce(
        (paymentSum, payment) => paymentSum + payment.amount,
        0,
      )
    );
  }, 0);

  return {
    totalContracts,
    totalDues,
    totalReceived,
    totalOutstanding,
    monthlyCollections,
    collectionRate:
      totalDues > 0 ? Math.round((totalReceived / totalDues) * 100) : 0,
  };
};

export const calculatePenaltyMetrics = (penalties: Penalty[]) => {
  if (!Array.isArray(penalties)) {
    return {
      totalPenalties: 0,
      suspensions: 0,
      warnings: 0,
      fines: 0,
    };
  }

  const totalPenalties = penalties.length;

  // Count different penalty types
  const suspensions = penalties.filter((penalty) =>
    penalty.penaltyType.toUpperCase().includes("SUSPENSION"),
  ).length;

  const warnings = penalties.filter((penalty) =>
    penalty.penaltyType.toUpperCase().includes("WARNING"),
  ).length;

  const fines = penalties.filter(
    (penalty) =>
      penalty.fineAmount > 0 ||
      penalty.penaltyType.toUpperCase().includes("FINE"),
  ).length;

  return {
    totalPenalties,
    suspensions,
    warnings,
    fines,
  };
};
