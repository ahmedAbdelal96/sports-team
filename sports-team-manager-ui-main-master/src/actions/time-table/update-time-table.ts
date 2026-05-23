"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { TimeTable } from "@/types/time-table";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateTimeTable = async (
  id: string,
  data: FormData
): Promise<Result<TimeTable>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/time-table/${id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    revalidatePath(routes.time_table.home);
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
