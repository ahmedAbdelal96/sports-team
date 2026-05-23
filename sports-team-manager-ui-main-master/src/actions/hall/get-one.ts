import { Hall } from "@/types/hall";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getOneHall = async (id: string): Promise<Result<Hall>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/hall/${id}`);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to get hall",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
