"use client";

import { getCamps } from "@/actions/camp/get-camps";
import { useQuery } from "@tanstack/react-query";

const useCamps = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getCamps();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useCamps;
