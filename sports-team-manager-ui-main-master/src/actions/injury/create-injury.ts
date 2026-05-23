"use server";

import { routes } from "@/config/routes";
import { Injury } from "@/types/injury";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createInjury = async (data: FormData): Promise<Result<Injury>> => {
  try {
    const response = await axiosInterceptorInstance.post(`/injury`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath(routes.injury.home);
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
