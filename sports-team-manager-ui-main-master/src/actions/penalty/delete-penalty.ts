"use server";

import { routes } from "@/config/routes";
import { Penalty } from "@/types/penalty";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deletePenalty = async (
  ids: string[]
): Promise<Result<Penalty>> => {
  try {
    const queryString = ids.join(",");
    const response = await axiosInterceptorInstance.delete(
      `/penalty?ids=${queryString}`
    );
    revalidatePath("/user", "layout");

    revalidatePath(routes.penalty.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to delete penalty",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
