"use server";

import { routes } from "@/config/routes";
import { Regulation } from "@/types/regulation";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateRegulation = async (
  id: string,
  data: FormData
): Promise<Result<Regulation>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/regulations-and-laws/${id}`,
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
