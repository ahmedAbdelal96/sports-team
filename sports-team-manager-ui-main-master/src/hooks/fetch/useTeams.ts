"use client";

import { getTeams } from "@/actions/team/get-teams";
import { useQuery } from "@tanstack/react-query";

const useTeams = (queryKey: string, enabled: boolean = true, params?: any) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getTeams(params);
      return response?.data?.data ?? [];
    },
    enabled: enabled,
  });
};

export default useTeams;
