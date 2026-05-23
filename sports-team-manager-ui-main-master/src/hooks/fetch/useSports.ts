"use client";

import { getSports } from "@/actions/sport/get-sports";
import { useQuery } from "@tanstack/react-query";

const useSports = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getSports();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useSports;
