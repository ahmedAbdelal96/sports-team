"use server";

import axiosInterceptorInstance from "@/utils/axiosConfig";

export const deleteMatchDocument = async (
  matchId: string,
  documentUrl: string
): Promise<any> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/match/${matchId}/document`,
      {
        data: { documentUrl },
      }
    );
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error?.response?.data?.message || "Unexpected error",
      fieldErrors: error?.response?.data?.fieldErrors,
    };
  }
};
