"use server";

import { routes } from "@/config/routes";
import { Camp } from "@/types/camp";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createCamp = async (data: any): Promise<Result<Camp>> => {
  try {
    const response = await axiosInterceptorInstance.post(`/camp`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath(routes.camp.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to create camp",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
