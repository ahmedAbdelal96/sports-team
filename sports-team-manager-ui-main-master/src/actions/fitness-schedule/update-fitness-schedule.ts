"use server";

import { routes } from "@/config/routes";
import { FitnessSchedule } from "@/types/fitness-schedule";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateFitnessSchedule = async (
  id: string,
  data: FormData
): Promise<Result<FitnessSchedule>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/fitness-schedule/${id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    revalidatePath(routes.fitness_schedule.home);

    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message,
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
