"use server";

import { Match } from "@/types/match";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getOneMatch = async (id: string): Promise<Result<Match>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/match/${id}`);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to get match",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
