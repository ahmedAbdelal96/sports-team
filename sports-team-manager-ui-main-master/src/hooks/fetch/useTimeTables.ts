"use client";

import { getTimeTables } from "@/actions/time-table/get-time-tables";
import { useQuery } from "@tanstack/react-query";

const useTimeTables = (
  queryKey: string,
  enabled: boolean = true,
  params?: any
) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getTimeTables(params);
      return response?.data;
    },
    enabled: enabled,
  });
};

export default useTimeTables;
