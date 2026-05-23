"use client";

import { getFitnessSchedules } from "@/actions/fitness-schedule/get-fitness-schedules";
import { useQuery } from "@tanstack/react-query";

const useFitnessSchedules = (
  queryKey: string,
  enabled: boolean = true,
  params?: any
) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getFitnessSchedules(params);
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useFitnessSchedules;
