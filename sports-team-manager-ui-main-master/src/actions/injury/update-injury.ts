"use server";

import { routes } from "@/config/routes";
import { Injury } from "@/types/injury";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateInjury = async (
  id: string,
  data: FormData
): Promise<Result<Injury>> => {
  try {
    const response = await axiosInterceptorInstance.put(`/injury/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath("/user", "layout");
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
