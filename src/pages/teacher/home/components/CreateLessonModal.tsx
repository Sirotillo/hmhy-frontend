import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../../../components/ui/dialog";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useMutationHandler } from "../../../../hooks/useMutation";
import { useQueryHandler } from "../../../../hooks/useQuery";

interface CreateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateLessonModal = ({ isOpen, onClose }: CreateModalProps) => {
  const queryClient = useQueryClient();
  const mutation = useMutationHandler();

  const { data: profileData } = useQueryHandler({
    pathname: "teacher-profile",
    url: "teacher/me",
  });

  const teacherId = profileData?.data?.data?.data?.id;

  const [form, setForm] = useState({
    name: "",
    startTime: "",
    endTime: "",
    price: 0,
    googleMeetsUrl: "",
  });

  const handleCreate = () => {
    if (!teacherId) {
      toast.error("O'qituvchi ID topilmadi");
      return;
    }

    if (!form.name || !form.startTime || !form.endTime) {
      toast.error("Majburiy maydonlarni to'ldiring");
      return;
    }

    const payload = {
      name: form.name,
      startTime: new Date(form.startTime).toISOString(),
      endTime: new Date(form.endTime).toISOString(),
      teacherId: teacherId,
      price: Number(form.price),
      googleMeetsUrl: form.googleMeetsUrl,
      isPaid: false,
      studentId: null,
    };

    mutation.mutate({
      url: "lessons",
      method: "POST",
      values: payload,
      onSuccess: () => {
        toast.success("Dars yaratildi");
        queryClient.invalidateQueries({ queryKey: ["my-lessons"] });
        setForm({
          name: "",
          startTime: "",
          endTime: "",
          price: 0,
          googleMeetsUrl: "",
        });
        onClose();
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message;
        toast.error(Array.isArray(msg) ? msg[0] : "Xatolik yuz berdi");
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-105">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Yangi dars</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-1.5">
            <Label className="text-xs font-bold text-slate-500 uppercase">
              Dars nomi *
            </Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label className="text-xs font-bold text-slate-500 uppercase">
                Boshlanish *
              </Label>
              <Input
                type="datetime-local"
                value={form.startTime}
                onChange={(e) =>
                  setForm({ ...form, startTime: e.target.value })
                }
              />
            </div>
            <div className="grid gap-1.5">
              <Label className="text-xs font-bold text-slate-500 uppercase">
                Tugash *
              </Label>
              <Input
                type="datetime-local"
                value={form.endTime}
                onChange={(e) => setForm({ ...form, endTime: e.target.value })}
              />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label className="text-xs font-bold text-slate-500 uppercase">
              Narxi (UZS)
            </Label>
            <Input
              type="number"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: Number(e.target.value) })
              }
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-xs font-bold text-slate-500 uppercase">
              Google Meet URL
            </Label>
            <Input
              value={form.googleMeetsUrl}
              onChange={(e) =>
                setForm({ ...form, googleMeetsUrl: e.target.value })
              }
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Bekor qilish
          </Button>
          <Button
            onClick={handleCreate}
            disabled={mutation.isPending || !teacherId}
            className="bg-slate-900 text-white px-8"
          >
            {mutation.isPending ? "Saqlanmoqda..." : "Yaratish"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
