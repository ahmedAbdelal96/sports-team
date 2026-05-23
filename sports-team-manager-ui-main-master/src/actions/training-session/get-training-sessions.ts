"use server";

import { Result } from "@/types/response";
import { TrainingSession } from "@/types/training-session";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getTrainingSessions = async (
  searchParams?: any
): Promise<Result<{ data: TrainingSession[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/training-session`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response?.data?.message || "Failed to get training sessions",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
