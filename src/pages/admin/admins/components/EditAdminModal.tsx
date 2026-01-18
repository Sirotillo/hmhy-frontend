import React, { useState, useEffect } from "react";
import { useAxios } from "../../../../hooks/useAxios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../../components/ui/dialog";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { toast } from "sonner";
import { Eye, EyeOff, KeyRound, User, Phone, ShieldCheck } from "lucide-react";
import type { EditAdminProps } from "../../../../@types/admin.type";

export const EditAdminModal = ({
  admin,
  open,
  onOpenChange,
}: EditAdminProps) => {
  const axios = useAxios();
  const queryClient = useQueryClient();

  const [showPass, setShowPass] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (admin) {
      setFormData({
        username: admin.username || "",
        phoneNumber: admin.phoneNumber || "",
        password: "",
        confirmPassword: "",
      });
    }
  }, [admin, open]);

  const mutation = useMutation({
    mutationFn: (data: any) => {
      const payload: any = {};

      if (data.username !== admin.username) payload.username = data.username;
      if (data.phoneNumber !== admin.phoneNumber)
        payload.phoneNumber = data.phoneNumber;
      if (data.password) payload.password = data.password;

      return axios({
        url: `admin/${admin.id}`,
        method: "PATCH",
        body: payload,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-list-all"] });
      toast.success("Ma'lumotlar muvaffaqiyatli yangilandi");
      onOpenChange(false);
    },
    onError: () => toast.error("Xatolik yuz berdi"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      return toast.error("Parollar mos kelmadi!");
    }

    mutation.mutate(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-112.5 p-8 rounded-[32px] border-none shadow-2xl">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-bold text-zinc-900 flex items-center gap-2">
            <ShieldCheck className="text-blue-500" size={24} /> Admin tahrirlash
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-zinc-400 ml-1">
              Username
            </label>
            <div className="relative">
              <User
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                size={16}
              />
              <Input
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                className="pl-10 h-12 rounded-2xl border-zinc-100 bg-zinc-50 focus:bg-white"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-zinc-400 ml-1">
              Phone
            </label>
            <div className="relative">
              <Phone
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                size={16}
              />
              <Input
                value={formData.phoneNumber}
                onChange={(e) =>
                  setFormData({ ...formData, phoneNumber: e.target.value })
                }
                className="pl-10 h-12 rounded-2xl border-zinc-100 bg-zinc-50 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-400 ml-1">
                Yangi Parol
              </label>
              <div className="relative">
                <KeyRound
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  size={16}
                />
                <Input
                  type={showPass ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="pl-10 pr-10 h-12 rounded-2xl border-zinc-100 bg-zinc-50 focus:bg-white text-sm"
                  placeholder="••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-400 ml-1">
                Tasdiqlash
              </label>
              <div className="relative">
                <KeyRound
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  size={16}
                />
                <Input
                  type={showPass ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="pl-10 h-12 rounded-2xl border-zinc-100 bg-zinc-50 focus:bg-white text-sm"
                  placeholder="••••••"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="rounded-2xl px-6 text-zinc-400 hover:bg-zinc-100"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="bg-zinc-900 hover:bg-black text-white rounded-2xl px-8 shadow-xl shadow-zinc-200"
            >
              {mutation.isPending ? "Saqlanmoqda..." : "Yangilash"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
