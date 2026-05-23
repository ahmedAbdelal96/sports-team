"use client";

import { getLeagues } from "@/actions/league/get-leagues";
import { useQuery } from "@tanstack/react-query";

const useLeagues = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getLeagues();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useLeagues;
