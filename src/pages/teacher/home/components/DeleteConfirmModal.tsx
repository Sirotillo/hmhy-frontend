import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../../../../components/ui/dialog";
import { Button } from "../../../../components/ui/button";
import { AlertTriangle } from "lucide-react";

interface DeleteProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}

export const DeleteConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
}: DeleteProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-95 p-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-red-500" />
          </div>
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900 text-center">
              Darsni o'chirish
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-500 pt-2">
              Haqiqatan ham ushbu darsni o'chirib tashlamoqchimisiz? Bu amalni
              ortga qaytarib bo'lmaydi.
            </DialogDescription>
          </DialogHeader>
        </div>
        <DialogFooter className="mt-6 flex flex-row gap-3 sm:justify-center">
          <Button
            variant="ghost"
            onClick={onClose}
            className="flex-1 rounded-lg"
          >
            Bekor qilish
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all"
          >
            {isLoading ? "O'chirilmoqda..." : "O'chirish"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
