"use server";

import { ActivateUser } from "@/types";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const activateUser = async (
  data: ActivateUser
): Promise<
  Result<{
    message: string;
  }>
> => {
  try {
    const response = await axiosInterceptorInstance.put(
      "/auth/change-password",
      data
    );
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: null,
      message: error.response.data.message || "Failed to activate user",
      fieldErrors: error.response.data.fieldErrors || null,
    };
  }
};
