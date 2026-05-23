"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteFitnessScheduleDocument = async (
  id: string,
  documentUrl: string
): Promise<Result<string>> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/fitness-schedule/${id}/document`,
      {
        data: {
          documentUrl,
        },
      }
    );
    revalidatePath(routes.fitness_schedule.home);

    // revalidatePath(routes.injury.edit(id));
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
