"use client";

import axiosInterceptorInstance from "@/utils/axiosConfig";
import { useQuery } from "@tanstack/react-query";

interface NotificationHistory {
  id: string;
  title: string;
  message: string;
  targetType: string;
  targetId?: string;
  sentBy: {
    id: string;
    name: string;
    email: string;
  };
  sentAt: string;
  status: "sent" | "delivered" | "failed";
}

const useNotifications = (queryKey: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async (): Promise<NotificationHistory[]> => {
      try {
        const response = await axiosInterceptorInstance.get(
          "/notification/history"
        );
        return response.data?.data || [];
      } catch (error) {
        console.error("Error fetching notifications:", error);
        return [];
      }
    },
    enabled: enabled,
  });
};

export default useNotifications;
