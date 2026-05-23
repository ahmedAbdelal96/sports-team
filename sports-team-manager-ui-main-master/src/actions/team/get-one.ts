"use server";

import { Result } from "@/types/response";
import { Team } from "@/types/team";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getTeam = async (id: string): Promise<Result<Team>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/team/${id}`);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: null,
      message: error.response.data.message,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
