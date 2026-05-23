"use server";

import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const sendResetEmail = async (
  email: string
): Promise<Result<string>> => {
  try {
    const response = await axiosInterceptorInstance.post(
      "/auth/forgot-password",
      { email }
    );
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: null,
      message: error.response.data.message || "Failed to send reset email",
      fieldErrors: error.response.data.fieldErrors || null,
    };
  }
};
