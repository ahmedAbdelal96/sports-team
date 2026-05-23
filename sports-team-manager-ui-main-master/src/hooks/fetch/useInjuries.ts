"use client";

import { getInjuries } from "@/actions/injury/get-injuries";
import { useQuery } from "@tanstack/react-query";

const useInjuries = (
  queryKey: string,
  enabled: boolean = true,
  params?: any
) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getInjuries(params);
      return response?.data;
    },
    enabled: enabled,
  });
};

export default useInjuries;
