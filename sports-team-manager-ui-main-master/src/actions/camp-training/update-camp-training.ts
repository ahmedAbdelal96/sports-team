"use server";

import { routes } from "@/config/routes";
import { CampTraining } from "@/types/camp-training";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateCampTraining = async (
  id: string,
  data: any
): Promise<Result<CampTraining>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/camp/training/${id}`,
      data
    );

    revalidatePath(routes.camp.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response?.data?.message || "Failed to update camp training",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
