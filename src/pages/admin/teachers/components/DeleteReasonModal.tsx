import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../../components/ui/dialog";
import { Button } from "../../../../components/ui/button";
import { Textarea } from "../../../../components/ui/textarea";
import type { DeleteReasonModalProps } from "../../../../@types/teacher.type";

const DeleteReasonModal = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
}: DeleteReasonModalProps) => {
  const [reason, setReason] = useState("");

  const handleConfirm = () => {
    if (reason.trim()) {
      onConfirm(reason);
      setReason(""); 
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-106.25 rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-zinc-900">
            Arxivlash sababi
          </DialogTitle>
          <DialogDescription className="text-zinc-500 pt-2 text-sm leading-relaxed">
            Nima uchun bu ustozni arxivga yubormoqchisiz? Sababini qisqacha
            izohlang.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Textarea
            placeholder="Masalan: Kurs yakunlandi yoki dars qoldirdi..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="min-h-30 rounded-xl border-zinc-200 focus:ring-blue-500 resize-none"
          />
        </div>

        <DialogFooter className="flex gap-2 sm:gap-0">
          <Button
            variant="ghost"
            onClick={onClose}
            className="rounded-xl flex-1 sm:flex-none"
            disabled={isLoading}
          >
            Bekor qilish
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            className="rounded-xl px-6 bg-red-600 hover:bg-red-700 flex-1 sm:flex-none shadow-sm"
            disabled={!reason.trim() || isLoading}
          >
            {isLoading ? "Yuborilmoqda..." : "Arxivga yuborish"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteReasonModal;
