"use server";

import { routes } from "@/config/routes";
import { Penalty } from "@/types/penalty";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updatePenalty = async (
  id: string,
  data: FormData
): Promise<Result<Penalty>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/penalty/${id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    revalidatePath("/user", "layout");

    revalidatePath(routes.penalty.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to update penalty",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
