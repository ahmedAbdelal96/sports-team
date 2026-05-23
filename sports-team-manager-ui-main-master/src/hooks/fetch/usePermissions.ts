"use client";

import { getPermissions } from "@/actions/roles/get-permissions";
import { useQuery } from "@tanstack/react-query";

const usePermissions = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getPermissions();
      return response?.data;
    },
    enabled: enabled,
  });
};

export default usePermissions;
