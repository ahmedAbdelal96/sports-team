"use server";

import { routes } from "@/config/routes";
import { League } from "@/types/league";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createLeague = async (data: any): Promise<Result<League>> => {
  try {
    const response = await axiosInterceptorInstance.post(`/league`, data);
    revalidatePath(routes.league.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to create league",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
