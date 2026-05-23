"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { TrainingSession } from "@/types/training-session";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createTrainingSession = async (
  data: any
): Promise<Result<TrainingSession>> => {
  try {
    const response = await axiosInterceptorInstance.post(
      `/training-session`,
      data
    );
    revalidatePath(routes.training_session.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response?.data?.message || "Failed to create training session",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
