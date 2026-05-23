"use server";

import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const sendReminderTopic = async (
  data: any
): Promise<Result<{ message: string }>> => {
  try {
    const response = await axiosInterceptorInstance.post(
      `/notification/topic`,
      data
    );
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message,
      data: { message: "" },
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
