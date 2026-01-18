import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../../../components/ui/alert-dialog";
import { useMutationHandler } from "../../../../hooks/useMutation";

interface DeleteTemplateDialogProps {
  id: string;
  name: string;
  onSuccess: () => void;
}

export function DeleteTemplateDialog({
  id,
  name,
  onSuccess,
}: DeleteTemplateDialogProps) {
  const { mutate, isPending } = useMutationHandler();

  const handleDelete = () => {
    mutate({
      url: `lesson-template/${id}`,
      method: "DELETE",
      onSuccess: () => {
        onSuccess();
      },
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button className="relative flex w-full cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-red-50 hover:text-red-600 focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 text-red-500">
          O'chirish
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Ishonchingiz komilmi?</AlertDialogTitle>
          <AlertDialogDescription>
            Siz haqiqatan ham **"{name}"** shablonini o'chirib
            tashlamoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700"
            disabled={isPending}
          >
            {isPending ? "O'chirilmoqda..." : "Ha, o'chirilsin"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
