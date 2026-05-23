"use client";

import { getHalls } from "@/actions/hall/get-halls";
import { useQuery } from "@tanstack/react-query";

const useHalls = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getHalls();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useHalls;
