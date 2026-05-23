"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { TrainingSession } from "@/types/training-session";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateTrainingSession = async (
  id: string,
  data: any
): Promise<Result<TrainingSession>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/training-session/${id}`,
      data
    );
    revalidatePath(routes.training_session.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response?.data?.message || "Failed to update training session",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
