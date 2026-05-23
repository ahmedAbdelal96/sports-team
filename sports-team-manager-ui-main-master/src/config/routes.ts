export const routes = {
  analytics: {
    home: "/analytics",
    create: "/analytics/create",
  },
  seasons: {
    home: "/seasons",
    create: "/seasons/create",
    edit: (id: string) => `/seasons/${id}/edit`,
  },
  sport: {
    home: "/sport",
    create: "/sport/create",
    edit: (id: string) => `/sport/${id}/edit`,
  },
  club: {
    home: "/club",
    create: "/club/create",
    details: (id: string) => `/club/${id}`,
  },
  team: {
    home: "/team",
    create: "/team/create",
    details: (id: string) => `/team/${id}`,
  },
  user: {
    home: "/user",
    create: "/user/create",
    details: (id: string) => `/user/${id}`,
  },
  role: {
    home: "/role",
    create: "/role/create",
    details: (id: string) => `/role/${id}`,
  },
  hall: {
    home: "/hall",
    create: "/hall/create",
    details: (id: string) => `/hall/${id}`,
    edit: (id: string) => `/hall/${id}/edit`,
  },
  training_session: {
    home: "/training-session",
    create: "/training-session/create",
    edit: (id: string) => `/training-session/${id}/edit`,
  },
  fitness_schedule: {
    home: "/fitness-schedule",
    create: "/fitness-schedule/create",
    edit: (id: string) => `/fitness-schedule/${id}/edit`,
  },
  penalty: {
    home: "/penalty",
    create: "/penalty/create",
    edit: (id: string) => `/penalty/${id}/edit`,
  },
  injury: {
    home: "/injury",
    create: "/injury/create",
    edit: (id: string) => `/injury/${id}/edit`,
  },
  camp: {
    home: "/camp",
    create: "/camp/create",
    details: (id: string) => `/camp/${id}`,
    edit: (id: string) => `/camp/${id}/edit`,
  },
  regulations: {
    home: "/regulations",
    create: "/regulations/create",
    edit: (id: string) => `/regulations/${id}/edit`,
  },
  time_table: {
    home: "/time-table",
    create: "/time-table/create",
    edit: (id: string) => `/time-table/${id}/edit`,
  },
  league: {
    home: "/league",
    create: "/league/create",
    details: (id: string) => `/league/${id}`,
    edit: (id: string) => `/league/${id}/edit`,
  },
  match: {
    home: "/match",
    create: "/match/create",
    details: (id: string) => `/match/${id}`,
    edit: (id: string) => `/match/${id}/edit`,
  },
  attendance: {
    home: "/attendance",
    create: "/attendance/create",
    details: (id: string) => `/attendance/${id}`,
    qrCodes: (id: string) => `/attendance/${id}/qr-codes`,
    edit: (id: string) => `/attendance/${id}/edit`,
  },
  auth: {
    login: "/auth/login",
    forgotPassword: "/auth/forgot-password",
  },
  transfers: {
    home: "/transfers",
  },
};
