"use client";

import { getMatches } from "@/actions/match/get-matches";
import { useQuery } from "@tanstack/react-query";

const useMatches = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getMatches();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useMatches;
