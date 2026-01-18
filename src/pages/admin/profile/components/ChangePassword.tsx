import { useForm } from "react-hook-form";
import { X, Lock } from "lucide-react";
import { toast } from "sonner";
import { useMutationHandler } from "../../../../hooks/useMutation";
import { Input } from "../../../../components/ui/input";
import { Label } from "@radix-ui/react-label";
import { Button } from "../../../../components/ui/button";

export default function ChangePasswordForm({
  onClose,
}: {
  onClose: () => void;
}) {
  const { mutate, isPending } = useMutationHandler();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = (values: any) => {
    mutate({
      url: "admin/me",
      method: "PATCH", 
      values: { password: values.password },
      onSuccess: () => {
        toast.success("Parol muvaffaqiyatli yangilandi");
        onClose();
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in duration-200">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-slate-900 rounded-lg text-white">
              <Lock className="h-4 w-4" />
            </div>
            <h3 className="font-bold text-slate-800">Change Password</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded-full"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase text-slate-500">
              New Password
            </Label>
            <Input
              type="password"
              {...register("password", {
                required: "Parol majburiy",
                minLength: 6,
              })}
              className="h-11 border-slate-200"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-[10px] text-red-500">
                Kamida 6 belgi kiriting
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase text-slate-500">
              Confirm Password
            </Label>
            <Input
              type="password"
              {...register("confirm", {
                validate: (v) => v === password || "Parollar mos emas",
              })}
              className="h-11 border-slate-200"
              placeholder="••••••••"
            />
            {errors.confirm && (
              <p className="text-[10px] text-red-500">Parollar mos kelmadi</p>
            )}
          </div>

          <div className="pt-4 flex gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="flex-1 h-11"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1 h-11 bg-slate-900 text-white font-bold"
            >
              {isPending ? "Updating..." : "Update Password"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
