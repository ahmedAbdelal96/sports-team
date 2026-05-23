"use server";

import { routes } from "@/config/routes";
import { Penalty } from "@/types/penalty";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deletePenaltyDocument = async (
  id: string,
  documentUrl: string
): Promise<Result<Penalty>> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/penalty/${id}/document`,
      { data: { documentUrl } }
    );
    revalidatePath("/user", "layout");

    revalidatePath(routes.penalty.edit(id));
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response.data.message || "Failed to delete penalty document",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
