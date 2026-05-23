"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteRegulationsDocument = async (
  id: string,
  documentUrl: string
): Promise<Result<string>> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/regulations-and-laws/${id}/document`,
      {
        data: {
          documentUrl,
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
    };
  }
};
