import React, { useState } from "react";
import { useAxios } from "../../../../hooks/useAxios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../components/ui/dialog";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Plus, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export const AdminAddModal = () => {
  const [open, setOpen] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const axios = useAxios();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newAdmin: any) =>
      axios({ url: "admin", method: "POST", body: newAdmin }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-list-all"] });
      toast.success("Muvaffaqiyatli qo'shildi");
      setOpen(false);
      setServerErrors({}); 
    },
    onError: (error: any) => {
      const responseErrors = error.response?.data?.message;
      const newErrors: Record<string, string> = {};

      if (Array.isArray(responseErrors)) {
        responseErrors.forEach((msg: string) => {
          if (msg.toLowerCase().includes("username")) newErrors.username = msg;
          if (msg.toLowerCase().includes("password")) newErrors.password = msg;
          if (msg.toLowerCase().includes("phone")) newErrors.phoneNumber = msg;
        });
      } else if (typeof responseErrors === "string") {
        toast.error(responseErrors);
      }
      
      setServerErrors(newErrors);
      toast.error("Ma'lumotlarni tekshiring");
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerErrors({});
    const formData = new FormData(e.currentTarget);
    mutation.mutate(Object.fromEntries(formData.entries()));
  };

  return (
    <Dialog open={open} onOpenChange={(val) => { setOpen(val); if(!val) setServerErrors({}); }}>
      <DialogTrigger asChild>
        <Button className="bg-black hover:bg-zinc-800 text-white rounded-lg px-4 py-2 flex items-center gap-2">
          <Plus size={18} />
          <span>Add Admin</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-112.5 p-8 rounded-[24px] border-none shadow-2xl">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-xl font-semibold text-zinc-900">
            Add New Admin
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-4">
            <div className="space-y-1">
              <Input
                name="username"
                placeholder="Username"
                className={`h-12 rounded-xl border-zinc-200 bg-zinc-50/50 focus:bg-white transition-all ${
                  serverErrors.username ? "border-red-500 bg-red-50/30" : ""
                }`}
                required
              />
              {serverErrors.username && (
                <p className="text-red-500 text-xs flex items-center gap-1 ml-1 animate-in fade-in slide-in-from-top-1">
                  <AlertCircle size={12} /> {serverErrors.username}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Input
                name="phoneNumber"
                placeholder="Phone (+998901234567)"
                className={`h-12 rounded-xl border-zinc-200 bg-zinc-50/50 focus:bg-white transition-all ${
                  serverErrors.phoneNumber ? "border-red-500 bg-red-50/30" : ""
                }`}
              />
              {serverErrors.phoneNumber && (
                <p className="text-red-500 text-xs flex items-center gap-1 ml-1 animate-in fade-in slide-in-from-top-1">
                  <AlertCircle size={12} /> {serverErrors.phoneNumber}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Input
                name="password"
                type="password"
                placeholder="Password"
                className={`h-12 rounded-xl border-zinc-200 bg-zinc-50/50 focus:bg-white transition-all ${
                  serverErrors.password ? "border-red-500 bg-red-50/30" : ""
                }`}
                required
              />
              {serverErrors.password && (
                <p className="text-red-500 text-xs flex items-center gap-1 ml-1 animate-in fade-in slide-in-from-top-1">
                  <AlertCircle size={12} /> {serverErrors.password}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
              className="rounded-xl px-6 hover:bg-zinc-100 text-zinc-500"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="bg-[#71717a] hover:bg-zinc-700 text-white rounded-xl px-8 shadow-sm font-medium"
            >
              {mutation.isPending ? "Adding..." : "Add Admin"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};