"use server";

import { Result } from "@/types/response";
import { TrainingSession } from "@/types/training-session";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getOneTrainingSession = async (
  id: string
): Promise<Result<TrainingSession>> => {
  try {
    const response = await axiosInterceptorInstance.get(
      `/training-session/${id}`
    );
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response?.data?.message || "Failed to get training session",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
