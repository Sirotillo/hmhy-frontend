import { useState, useEffect } from "react";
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
import { useMutationHandler } from "../../../../hooks/useMutation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface EditModalProps {
  lesson: any;
  isOpen: boolean;
  onClose: () => void;
}

export const EditLessonModal = ({
  lesson,
  isOpen,
  onClose,
}: EditModalProps) => {
  const queryClient = useQueryClient();
  const mutation = useMutationHandler();

  const [form, setForm] = useState({
    name: "",
    price: 0,
    googleMeetsUrl: "",
  });

  useEffect(() => {
    if (lesson) {
      setForm({
        name: lesson.name || "",
        price: lesson.price || 0,
        googleMeetsUrl: lesson.googleMeetsUrl || "",
      });
    }
  }, [lesson]);

  const handleSave = () => {
    if (!lesson?.id) return;

    mutation.mutate({
      url: `lessons/${lesson.id}`, 
      method: "PATCH",
      values: form,
      onSuccess: () => {
        toast.success("Muvaffaqiyatli yangilandi");
        queryClient.invalidateQueries({ queryKey: ["my-lessons"] });
        onClose();
      },
      onError: (err: any) => {
        toast.error(err?.response?.data?.message?.uz || "Xatolik yuz berdi");
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-100">
        <DialogHeader>
          <DialogTitle>Darsni tahrirlash</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label className="text-xs font-medium text-slate-500 uppercase">
              Dars nomi
            </Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label className="text-xs font-medium text-slate-500 uppercase">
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
          <div className="grid gap-2">
            <Label className="text-xs font-medium text-slate-500 uppercase">
              Google Meet URL
            </Label>
            <Input
              value={form.googleMeetsUrl}
              onChange={(e) =>
                setForm({ ...form, googleMeetsUrl: e.target.value })
              }
              placeholder="https://meet.google.com/..."
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Bekor qilish
          </Button>
          <Button
            onClick={handleSave}
            disabled={mutation.isPending || !lesson} 
            className="bg-slate-900 text-white"
          >
            {mutation.isPending ? "Saqlanmoqda..." : "Saqlash"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
