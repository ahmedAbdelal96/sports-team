"use server";

import { Camp } from "@/types/camp";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getOneCamp = async (id: string): Promise<Result<Camp>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/camp/${id}`);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to get camp",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
