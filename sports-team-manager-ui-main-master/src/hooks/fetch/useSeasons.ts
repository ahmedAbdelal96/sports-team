"use client";

import { getSeasons } from "@/actions/season/get-seasons";
import { useQuery } from "@tanstack/react-query";

const useSeasons = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getSeasons();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useSeasons;
