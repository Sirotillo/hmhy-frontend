import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../../components/ui/dialog";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { X } from "lucide-react";
import { useMutationHandler } from "../../../../hooks/useMutation";

export function EditTemplateModal({
  teacherId,
  template,
  open,
  onOpenChange,
  onSuccess,
}: any) {
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const { mutate, isPending } = useMutationHandler();
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (template) {
      reset({ name: template.name });
      setTimeSlots(template.timeSlot || [""]);
    }
  }, [template, reset]);

  const addTimeSlot = () => setTimeSlots([...timeSlots, ""]);
  const removeTimeSlot = (index: number) =>
    setTimeSlots(timeSlots.filter((_, i) => i !== index));
  const updateTimeSlot = (index: number, value: string) => {
    const newSlots = [...timeSlots];
    newSlots[index] = value;
    setTimeSlots(newSlots);
  };

  const onSubmit = (values: any) => {
    mutate({
      url: `lesson-template/${template.id}`,
      method: "PATCH",
      values: {
        name: values.name,
        teacher: teacherId,
        timeSlot: timeSlots.filter((slot) => slot.trim() !== ""),
      },
      onSuccess: () => {
        onSuccess();
        onOpenChange(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-106.25">
        <DialogHeader>
          <DialogTitle>Tahrirlash</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>Nomi</Label>
            <Input {...register("name", { required: true })} />
          </div>
          <div className="space-y-2">
            <Label>Vaqt oraliqlari</Label>
            {timeSlots.map((slot, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <Input
                  value={slot}
                  onChange={(e) => updateTimeSlot(index, e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeTimeSlot(index)}
                >
                  <X className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full"
              onClick={addTimeSlot}
            >
              Vaqt qo'shish
            </Button>
          </div>
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Saqlanmoqda..." : "Saqlash"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
