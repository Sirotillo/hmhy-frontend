import { useForm } from "react-hook-form";
import { X, User, Phone } from "lucide-react";
import { toast } from "sonner";
import { useMutationHandler } from "../../../../hooks/useMutation";
import { Input } from "../../../../components/ui/input";
import { Label } from "@radix-ui/react-label";
import { Button } from "../../../../components/ui/button";

export default function EditAdminForm({ admin, onClose, onSuccess }: any) {
  const { mutate, isPending } = useMutationHandler();

  const { register, handleSubmit } = useForm({
    defaultValues: {
      username: admin?.username || "",
      phoneNumber: admin?.phoneNumber || "",
    },
  });

  const onSubmit = (values: any) => {
    mutate({
      url: "admin/me",
      method: "PATCH", 
      values,
      onSuccess: () => {
        toast.success("Profil muvaffaqiyatli yangilandi");
        onSuccess();
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in duration-200">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50/50">
          <h3 className="font-bold text-slate-800 text-lg">Edit Profile</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded-full transition-all"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase text-slate-500 tracking-tight">
              Username
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                {...register("username")}
                className="pl-10 h-11 border-slate-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase text-slate-500 tracking-tight">
              Phone Number
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                {...register("phoneNumber")}
                className="pl-10 h-11 border-slate-200"
              />
            </div>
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
              className="flex-1 h-11 bg-slate-900 hover:bg-slate-800 text-white font-bold"
            >
              {isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
