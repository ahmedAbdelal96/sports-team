"use server";

import { League } from "@/types/league";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getOneLeague = async (id: string): Promise<Result<League>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/league/${id}`);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to get league",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
