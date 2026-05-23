"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { TimeTable } from "@/types/time-table";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createTimeTable = async (
  data: FormData
): Promise<Result<TimeTable>> => {
  try {
    const response = await axiosInterceptorInstance.post(`/time-table`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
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
