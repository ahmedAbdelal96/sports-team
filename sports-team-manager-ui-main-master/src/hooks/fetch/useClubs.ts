"use client";

import { getClubs } from "@/actions/club/get-clubs";
import { useQuery } from "@tanstack/react-query";

const useClubs = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getClubs();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useClubs;
