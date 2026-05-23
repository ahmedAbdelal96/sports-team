"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteSeason = async (ids: string[]): Promise<Result<string>> => {
  try {
    const queryString = ids.join(",");
    const response = await axiosInterceptorInstance.delete(
      `/season?ids=${queryString}`
    );
    revalidatePath(routes.seasons.home);
    return response.data;
  } catch (error) {
    return {
      status: false,
      data: null,
      message: "Failed to delete season",
    };
  }
};
