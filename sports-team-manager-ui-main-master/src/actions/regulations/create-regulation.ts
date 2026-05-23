"use server";

import { routes } from "@/config/routes";
import { Regulation } from "@/types/regulation";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createRegulation = async (
  data: FormData
): Promise<Result<Regulation>> => {
  try {
    const response = await axiosInterceptorInstance.post(
      `/regulations-and-laws`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    revalidatePath(routes.regulations.home);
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
