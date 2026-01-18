import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";

export const useMutationHandler = () => {
  return useMutation({
    mutationFn: async ({ url, method = "POST", values }: any) => {
      const token = localStorage.getItem("token");

      const response = await axios({
        url: `${import.meta.env.VITE_BASE_URL}/${url}`,
        method,
        data: values,
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      return response.data;
    },
    onSuccess: (data, variables: any) => {
      if (variables.onSuccess) variables.onSuccess(data);
    },
    onError: (error: any) => {
      const msg = error.response?.data?.message || "Xatolik yuz berdi";
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });
};
