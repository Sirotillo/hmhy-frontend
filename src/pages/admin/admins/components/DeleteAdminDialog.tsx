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
import { DropdownMenuItem } from "../../../../components/ui/dropdown-menu";
import { useAxios } from "../../../../hooks/useAxios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const DeleteAdminDialog = ({
  adminId,
  username,
}: {
  adminId: string;
  username: string;
}) => {
  const axios = useAxios();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => axios({ url: `admin/${adminId}`, method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-list-all"] });
      toast.success("O'chirildi");
    },
  });

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(e) => e.preventDefault()} 
          className="rounded-lg cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
        >
          O'chirish
        </DropdownMenuItem>
      </AlertDialogTrigger>

      <AlertDialogContent className="rounded-[24px]">
        <AlertDialogHeader>
          <AlertDialogTitle>Haqiqatdan ham o'chirmoqchimisiz?</AlertDialogTitle>
          <AlertDialogDescription>
            @{username} tizimdan butunlay o'chiriladi.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded-xl">
            Bekor qilish
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => mutation.mutate()}
            className="bg-red-600 hover:bg-red-700 rounded-xl"
          >
            O'chirish
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
