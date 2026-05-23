"use server";

import { FitnessSchedule } from "@/types/fitness-schedule";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getFitnessSchedules = async (
  searchParams?: any
): Promise<Result<{ data: FitnessSchedule[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/fitness-schedule`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message,
      data: {
        data: [],
        pageCount: 0,
      },
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
