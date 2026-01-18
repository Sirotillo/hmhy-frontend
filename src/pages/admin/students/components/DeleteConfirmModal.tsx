import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../../../components/ui/alert-dialog";
import { Trash2 } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
}

export const DeleteConfirmModal = ({
  open,
  onClose,
  onConfirm,
  loading,
}: Props) => {
  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent className="rounded-2xl max-w-100">
        <AlertDialogHeader className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-2">
            <Trash2 className="text-red-600" size={24} />
          </div>
          <AlertDialogTitle className="text-xl font-bold text-zinc-900">
            O'chirishni tasdiqlaysizmi?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-zinc-500">
            Ushbu talaba ma'lumotlari butunlay o'chiriladi. Bu amalni ortga
            qaytarib bo'lmaydi.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex gap-2 sm:justify-center mt-4">
          <AlertDialogCancel
            onClick={onClose}
            className="flex-1 rounded-xl border-zinc-200 hover:bg-zinc-50"
          >
            Bekor qilish
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              onConfirm();
            }}
            disabled={loading}
            className="flex-1 rounded-xl bg-red-600 hover:bg-red-700 text-white"
          >
            {loading ? "O'chirilmoqda..." : "Ha, o'chirilsin"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
