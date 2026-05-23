"use server";

import { routes } from "@/config/routes";
import { Camp } from "@/types/camp";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateCamp = async (
  id: string,
  data: any
): Promise<Result<Camp>> => {
  try {
    const response = await axiosInterceptorInstance.put(`/camp/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath(routes.camp.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to update camp",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
