"use client";

import { getRegulations } from "@/actions/regulations/get-regulations";
import { useQuery } from "@tanstack/react-query";

const useRegulations = (
  queryKey: string,
  enabled: boolean = true,
  params?: any
) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getRegulations(params);
      return response?.data;
    },
    enabled: enabled,
  });
};

export default useRegulations;
