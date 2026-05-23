"use client";

import { getFitnessSchedules } from "@/actions/fitness-schedule/get-fitness-schedules";
import { useQuery } from "@tanstack/react-query";

const useFitnessSchedule = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getFitnessSchedules();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useFitnessSchedule;
