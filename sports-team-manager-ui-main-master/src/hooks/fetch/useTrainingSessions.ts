"use client";

import { getTrainingSessions } from "@/actions/training-session/get-training-sessions";
import { useQuery } from "@tanstack/react-query";

const useTrainingSessions = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getTrainingSessions();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useTrainingSessions;
