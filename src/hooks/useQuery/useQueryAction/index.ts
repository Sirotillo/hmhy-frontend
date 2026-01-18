import { useMutation } from "@tanstack/react-query";
import { useAxios } from "../../useAxios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export const useLogin = (loginUrl: string) => {
  const axios = useAxios();
  const navigate = useNavigate();

  return useMutation({
    mutationKey: ["login", loginUrl],
    mutationFn: (body: object) =>
      axios({
        url: loginUrl,
        method: "POST",
        body: body,
      }),
    onSuccess(res: any) {
      const responseData = res?.data?.data;

      if (loginUrl.includes("teacher")) {
        localStorage.setItem("user_type", "teacher");
        localStorage.setItem("role", "TEACHER"); 
        localStorage.setItem(
          "username",
          responseData?.fullName || "O'qituvchi",
        );

        toast.success("Xush kelibsiz!");
        setTimeout(() => navigate("/teacher/lessons"), 100);
      } else {
        const token = responseData?.accessToken;
        if (token) {
          localStorage.setItem("token", token);
          localStorage.setItem("user_type", "admin");
          localStorage.setItem("fullName", responseData.fullName);
          localStorage.setItem(
            "role",
            responseData?.role?.toUpperCase() || "ADMIN",
          );
          navigate("/admin/dashboard");
        }
      }
    },
    onError(error: any) {
      toast.error("Xatolik!", {
        description: error.response?.data?.message || "Login yoki parol xato",
      });
    },
  });
};
