"use server";

import { Penalty } from "@/types/penalty";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getOnePenalty = async (id: string): Promise<Result<Penalty>> => {
  if (!id) {
    return {
      status: false,
      message: "Penalty id is required",
      data: null,
      fieldErrors: null,
    };
  }
  try {
    const response = await axiosInterceptorInstance.get(`/penalty/${id}`);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to get penalty",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
