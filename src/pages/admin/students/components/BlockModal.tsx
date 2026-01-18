import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "../../../../components/ui/dialog";
import { Button } from "../../../../components/ui/button";
import { Textarea } from "../../../../components/ui/textarea";
import { useMutationHandler } from "../../../../hooks/useMutation";
import { toast } from "sonner";

export const BlockStudentModal = ({
  studentId,
  open,
  setOpen,
  refetch,
}: any) => {
  const { register, handleSubmit, reset } = useForm();
  const { mutate, isPending } = useMutationHandler();

  const onSubmit = (values: any) => {
    mutate({
      url: `students/block/${studentId}`,
      method: "POST",
      values: { reason: values.reason }, 
      onSuccess: () => {
        toast.success("Talaba bloklandi");
        setOpen(false);
        reset();
        refetch();
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-106.25 rounded-2xl">
        <DialogHeader>
          <DialogTitle>Talabani bloklash</DialogTitle>
          <DialogDescription>
            Talabani bloklash sababini kiriting. Bu xabar tizimda saqlanadi.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
          <Textarea
            placeholder="Masalan: To'lov qilinmagan yoki qoidabuzarlik..."
            {...register("reason", { required: true })}
            className="min-h-25 rounded-xl"
          />
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
            >
              Bekor qilish
            </Button>
            <Button
              type="submit"
              variant="destructive"
              disabled={isPending}
              className="rounded-lg"
            >
              {isPending ? "Bloklanmoqda..." : "Bloklash"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
