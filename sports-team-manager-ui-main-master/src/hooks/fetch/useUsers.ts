"use client";

import { getUsers } from "@/actions/user/get_users";
import { useQuery } from "@tanstack/react-query";

const useUsers = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getUsers();
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useUsers;
