"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteLeague = async (ids: string[]): Promise<Result<string>> => {
  try {
    const queryString = ids.join(",");
    const response = await axiosInterceptorInstance.delete(
      `/league?ids=${queryString}`
    );
    revalidatePath(routes.league.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to delete league",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
