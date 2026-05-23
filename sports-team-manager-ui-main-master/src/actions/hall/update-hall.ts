"use server";

import { routes } from "@/config/routes";
import { Hall } from "@/types/hall";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateHall = async (
  id: string,
  data: any
): Promise<Result<Hall>> => {
  try {
    const response = await axiosInterceptorInstance.put(`/hall/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath(routes.hall.home);
    revalidatePath(routes.hall.details(id));
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to update hall",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
