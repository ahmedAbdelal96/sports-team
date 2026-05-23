"use client";

import { getRoles } from "@/actions/roles/get-roles";
import { useQuery } from "@tanstack/react-query";

const useRoles = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getRoles();
      return response?.data;
    },
    enabled: enabled,
  });
};

export default useRoles;
