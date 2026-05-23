export interface AnalyticsPageProps {
  teamId: string;
  lang: string;
}

export interface DashboardMetrics {
  totalUsers: number;
  activeUsers: number;
  newUsersThisMonth: number;
  userRetentionRate: number;

  totalMatches: number;
  wins: number;
  draws: number;
  losses: number;
  winPercentage: number;
  goalsScored: number;
  goalsConceded: number;
  goalDifference: number;

  totalContracts: number;
  totalDues: number;
  totalReceived: number;
  totalOutstanding: number;
  monthlyCollections: number;
  collectionRate: number;

  attendanceRate: number;
  averageAttendance: number;
  totalSessions: number;

  activeInjuries: number;
  recoveredThisMonth: number;
  averageRecoveryDays: number;
  minorInjuries: number;
  moderateInjuries: number;
  severeInjuries: number;

  totalPenalties: number;
  suspensions: number;
  warnings: number;
  fines: number;

  totalTrainingSessions: number;
  totalCamps: number;
  totalLeagues: number;

  performanceTrend: Array<{
    month: string;
    wins: number;
    losses: number;
    attendance: number;
    collections: number;
  }>;

  recentActivity: Array<{
    id: string;
    type: string;
    description: string;
    timestamp: Date;
    status: "success" | "warning" | "error";
  }>;

  injuryTrends: Array<{
    month: string;
    injuries: number;
    recovered: number;
    severity: string;
  }>;

  penaltyTrends: Array<{
    month: string;
    suspensions: number;
    warnings: number;
    fines: number;
    totalFineAmount: number;
    penaltyType: string;
  }>;

  trainingData: Array<{
    month: string;
    sessions: number;
    attendance: number;
    duration: number;
  }>;

  campData: Array<{
    name: string;
    duration: number;
    participants: number;
    location: string;
  }>;

  leagueData: Array<{
    name: string;
    matches: number;
    wins: number;
    losses: number;
  }>;
}

export interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export interface ChartProps {
  data: any[];
  height?: number;
}
