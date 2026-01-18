import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../../../components/ui/dialog";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";
import { Label } from "../../../../components/ui/label";
import { useMutationHandler } from "../../../../hooks/useMutation";
import { useQueryHandler } from "../../../../hooks/useQuery";
import { toast } from "sonner";

interface Props {
  open: boolean;
  setOpen: (open: boolean) => void;
  studentId: string | null;
  refetch: () => void;
}

const StudentEditModal = ({ open, setOpen, studentId, refetch }: Props) => {
  const { register, handleSubmit, reset } = useForm();
  const { mutate, isPending } = useMutationHandler();

  const { data: apiResponse, isLoading } = useQueryHandler({
    pathname: `student-data-${studentId}`,
    url: `students/${studentId}`,
    enabled: !!studentId && studentId !== "null" && open,
  });
  console.log(apiResponse);

  useEffect(() => {
    const studentData = apiResponse?.data?.data || apiResponse?.data;

    if (studentData) {
      reset({
        firstName: studentData.firstName || "",
        lastName: studentData.lastName || "",
        phoneNumber: studentData.phoneNumber || "",
        tgId: studentData.tgId || "",
        tgUsername: studentData.tgUsername || "",
        email: studentData.email || "",
      });
    }
  }, [apiResponse, reset]);

  const onSubmit = (values: any) => {
    if (!studentId || studentId === "null") return;

    mutate({
      url: `students/${studentId}`,
      method: "PATCH",
      values,
      onSuccess: () => {
        toast.success("Talaba ma'lumotlari yangilandi");
        setOpen(false);
        refetch();
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="text-2xl font-bold text-zinc-800">
            Edit Student
          </DialogTitle>
          <p className="text-zinc-400 text-sm">
            Update student personal information
          </p>
        </DialogHeader>

        {isLoading ? (
          <div className="p-20 text-center font-medium text-zinc-400">
            Loading...
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="p-6 pt-2 space-y-5"
          >
            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-zinc-500 uppercase ml-1">
                  First Name
                </Label>
                <Input
                  {...register("firstName")}
                  className="rounded-xl border-zinc-200 h-11"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-zinc-500 uppercase ml-1">
                  Last Name
                </Label>
                <Input
                  {...register("lastName")}
                  className="rounded-xl border-zinc-200 h-11"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-zinc-500 uppercase ml-1">
                  Phone Number
                </Label>
                <Input
                  {...register("phoneNumber")}
                  className="rounded-xl border-zinc-200 h-11"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-zinc-500 uppercase ml-1">
                  Email
                </Label>
                <Input
                  {...register("email")}
                  type="email"
                  className="rounded-xl border-zinc-200 h-11"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-zinc-500 uppercase ml-1">
                  Telegram ID
                </Label>
                <Input
                  {...register("tgId")}
                  className="rounded-xl border-zinc-200 h-11"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-zinc-500 uppercase ml-1">
                  Username (@)
                </Label>
                <Input
                  {...register("tgUsername")}
                  className="rounded-xl border-zinc-200 h-11"
                />
              </div>
            </div>

            <DialogFooter className="pt-4 border-t border-zinc-100 gap-3">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpen(false)}
                className="rounded-xl px-6"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="rounded-xl px-10 bg-zinc-900 hover:bg-zinc-800 text-white"
              >
                {isPending ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default StudentEditModal;
