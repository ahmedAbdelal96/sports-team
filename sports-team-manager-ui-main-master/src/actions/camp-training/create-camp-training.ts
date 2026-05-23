"use server";

import { routes } from "@/config/routes";
import { CampTraining } from "@/types/camp-training";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createCampTraining = async (
  data: any
): Promise<Result<CampTraining>> => {
  try {
    const response = await axiosInterceptorInstance.post(
      `/camp/training`,
      data
    );

    revalidatePath(routes.camp.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response?.data?.message || "Failed to create camp training",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
