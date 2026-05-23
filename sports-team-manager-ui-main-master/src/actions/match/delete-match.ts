"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteMatch = async (ids: string[]): Promise<Result<string>> => {
  try {
    const queryString = ids.join(",");
    const response = await axiosInterceptorInstance.delete(
      `/match?ids=${queryString}`
    );
    revalidatePath(routes.match.home);
    revalidatePath("/user", "layout");

    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to delete match",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
