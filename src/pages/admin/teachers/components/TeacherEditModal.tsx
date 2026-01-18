import { useEffect } from "react";
import { useForm } from "react-hook-form";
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
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import type { TeacherEditModalProps } from "../../../../@types/teacher.type";

const TeacherEditModal = ({
  open,
  setOpen,
  teacher,
}: TeacherEditModalProps) => {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm();
  const { mutate, isPending } = useMutationHandler();

  useEffect(() => {
    if (teacher) {
      reset({
        fullName: teacher.fullName,
        hourPrice: teacher.hourPrice,
        level: teacher.level,
        language: teacher.language,
      });
    }
  }, [teacher, reset]);

  const onSubmit = (values: any) => {
    const payload = {
      name: values.fullName,
      image: teacher.image,
      hourPrice: Number(values.hourPrice),
      phone: values.phoneNumber,
      level: values.level,
      experience: values.experience || "10 years",
      bio: values.description || values.bio,
      portfolioVideoLink: values.portfolioLink,
      cardNumber: values.cardNumber || "8600123456789012",
      teachingLanguage: values.language || "English",
      isActive: teacher.isActive,
    };

    console.log("Yuborilayotgan to'g'ri payload:", payload);

    mutate({
      url: `teacher/${teacher.id}`,
      method: "PATCH",
      values: payload,
      onSuccess: (res: any) => {
        if (res?.statusCode === 200 || res?.data?.statusCode === 200) {
          toast.success("Muvaffaqiyatli yangilandi");
          queryClient.invalidateQueries({ queryKey: ["teacher-list-all"] });
          setOpen(false);
        }
      },
      onError: (error: any) => {
        toast.error("Xatolik: Maydon nomlarini tekshiring", error);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-106.25 rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Profilni tahrirlash
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">To'liq ism</Label>
            <Input
              id="fullName"
              {...register("fullName")}
              placeholder="Ismni kiriting"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="level">Daraja (Level)</Label>
              <Input
                id="level"
                {...register("level")}
                placeholder="B2, C1..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hourPrice">Dars narxi ($)</Label>
              <Input
                id="hourPrice"
                type="number"
                {...register("hourPrice", {
                  required: "Narx kiritish shart",
                  valueAsNumber: true,
                  min: {
                    value: 0,
                    message: "Narx 0 dan kam bo'lmasligi kerak",
                  },
                })}
                placeholder="Masalan: 15"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="language">Asosiy tili</Label>
            <Input id="language" {...register("language")} />
          </div>
          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Bekor qilish
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Saqlanmoqda..." : "Saqlash"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TeacherEditModal;
