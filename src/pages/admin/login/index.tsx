import { useForm } from "react-hook-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "../../../components/ui/form";
import { EyeIcon } from "lucide-react";
import { useState } from "react";
import { useLogin } from "../../../hooks/useQuery/useQueryAction";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate, isPending } = useLogin("auth/admin/sign-in");

  const form = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (data: any) => {
    mutate(data);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-112.5 shadow-lg border-none p-6">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-bold tracking-tight">
            Admin Panel
          </CardTitle>
          <CardDescription className="text-slate-500">
            Tizim boshqaruvi uchun kirish
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-semibold">Username</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Foydalanuvchi nomini kiriting..."
                        className="h-12 bg-white"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-semibold">Parol</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Parolingizni kiriting..."
                          className="h-12 bg-white pr-10"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                        >
                          <EyeIcon className="size-5" />
                        </button>
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full h-12 bg-[#121212] hover:bg-[#121212]/90 text-white font-semibold text-base"
                disabled={isPending}
              >
                {isPending ? "Yuklanmoqda..." : "Tizimga kirish"}
              </Button>
            </form>
          </Form>
          <p className="mt-8 text-center text-sm text-slate-400">
            Admin panel - Faqat ruxsat etilgan foydalanuvchilar uchun
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
