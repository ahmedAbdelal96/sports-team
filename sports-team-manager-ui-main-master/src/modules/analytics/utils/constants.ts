import { DashboardMetrics } from "../types/analytics.types";

// Theme-aware chart colors
export const CHART_COLORS = {
  primary: "#3b82f6",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  purple: "#8b5cf6",
  emerald: "#059669",
  // Dark mode variants
  dark: {
    primary: "#60a5fa",
    success: "#34d399",
    warning: "#fbbf24",
    danger: "#f87171",
    purple: "#a78bfa",
    emerald: "#6ee7b7",
  },
};

// Theme-aware utility colors for components
export const THEME_COLORS = {
  // Status colors with light/dark variants
  success: {
    bg: "bg-green-50 dark:bg-green-900/20",
    border: "border-green-200 dark:border-green-800",
    text: "text-green-600 dark:text-green-400",
    icon: "text-green-500 dark:text-green-400",
  },
  warning: {
    bg: "bg-yellow-50 dark:bg-yellow-900/20",
    border: "border-yellow-200 dark:border-yellow-800",
    text: "text-yellow-600 dark:text-yellow-400",
    icon: "text-yellow-500 dark:text-yellow-400",
  },
  danger: {
    bg: "bg-red-50 dark:bg-red-900/20",
    border: "border-red-200 dark:border-red-800",
    text: "text-red-600 dark:text-red-400",
    icon: "text-red-500 dark:text-red-400",
  },
  info: {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-200 dark:border-blue-800",
    text: "text-blue-600 dark:text-blue-400",
    icon: "text-blue-500 dark:text-blue-400",
  },
  primary: {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-200 dark:border-blue-800",
    text: "text-blue-600 dark:text-blue-400",
    icon: "text-blue-500 dark:text-blue-400",
  },
};

// Card accent colors for dark mode
export const CARD_ACCENTS = {
  blue: "border-l-blue-500 dark:border-l-blue-400",
  green: "border-l-green-500 dark:border-l-green-400",
  yellow: "border-l-yellow-500 dark:border-l-yellow-400",
  red: "border-l-red-500 dark:border-l-red-400",
  purple: "border-l-purple-500 dark:border-l-purple-400",
};

// Progress bar colors
export const PROGRESS_COLORS = {
  excellent: "bg-green-500 dark:bg-green-400",
  good: "bg-yellow-500 dark:bg-yellow-400",
  poor: "bg-red-500 dark:bg-red-400",
};

export const DEFAULT_CHART_HEIGHT = 300;

// Helper function to get theme-aware chart colors
export const getChartColors = (isDark: boolean = false) => {
  return isDark ? CHART_COLORS.dark : CHART_COLORS;
};

export const METRIC_DEFAULTS: DashboardMetrics = {
  totalUsers: 0,
  activeUsers: 0,
  newUsersThisMonth: 0,
  userRetentionRate: 0,
  totalMatches: 0,
  wins: 0,
  draws: 0,
  losses: 0,
  winPercentage: 0,
  goalsScored: 0,
  goalsConceded: 0,
  goalDifference: 0,
  totalContracts: 0,
  totalDues: 0,
  totalReceived: 0,
  totalOutstanding: 0,
  monthlyCollections: 0,
  collectionRate: 0,
  attendanceRate: 0,
  averageAttendance: 0,
  totalSessions: 0,
  activeInjuries: 0,
  recoveredThisMonth: 0,
  averageRecoveryDays: 0,
  minorInjuries: 0,
  moderateInjuries: 0,
  severeInjuries: 0,
  totalPenalties: 0,
  suspensions: 0,
  warnings: 0,
  fines: 0,
  totalTrainingSessions: 0,
  totalCamps: 0,
  totalLeagues: 0,
  performanceTrend: [],
  recentActivity: [],
  injuryTrends: [],
  penaltyTrends: [],
  trainingData: [],
  campData: [],
  leagueData: [],
};
