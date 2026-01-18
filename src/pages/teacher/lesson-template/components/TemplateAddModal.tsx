import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../components/ui/dialog";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { useMutationHandler } from "../../../../hooks/useMutation";

export function TemplateAddModal({
  teacherId,
  onSuccess,
}: {
  teacherId: string | undefined;
  onSuccess: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [timeSlots, setTimeSlots] = useState<string[]>([""]);
  const { mutate, isPending } = useMutationHandler();
  const { register, handleSubmit, reset } = useForm();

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
      url: "lesson-template",
      method: "POST",
      values: {
        name: values.name,
        teacher: teacherId,
        timeSlot: timeSlots.filter((slot) => slot.trim() !== ""),
      },
      onSuccess: () => {
        onSuccess();
        setOpen(false);
        reset();
        setTimeSlots([""]);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
          disabled={!teacherId}
        >
          <Plus className="w-4 h-4 mr-2" /> Yangi shablon
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-106.25">
        <DialogHeader>
          <DialogTitle>Yangi dars shabloni</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>Shablon nomi</Label>
            <Input
              {...register("name", { required: true })}
              placeholder="Matematika darsi"
            />
          </div>
          <div className="space-y-2">
            <Label>Vaqt oraliqlari (timeSlot)</Label>
            {timeSlots.map((slot, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <Input
                  value={slot}
                  onChange={(e) => updateTimeSlot(index, e.target.value)}
                  placeholder="09:00-10:30"
                  required
                />
                {timeSlots.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeTimeSlot(index)}
                  >
                    <X className="w-4 h-4 text-red-500" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full mt-2"
              onClick={addTimeSlot}
            >
              Vaqt qo'shish
            </Button>
          </div>
          <Button
            type="submit"
            className="w-full bg-indigo-600"
            disabled={isPending || !teacherId}
          >
            {isPending ? "Saqlanmoqda..." : "Saqlash"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
