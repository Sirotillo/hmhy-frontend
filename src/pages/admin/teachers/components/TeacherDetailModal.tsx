import {
  Copy,
  Phone,
  Shield,
  Star,
  Hash,
  X,
  Wallet,
  Banknote,
  Calendar,
  GraduationCap,
  Clock,
  Languages,
} from "lucide-react";
import { Dialog, DialogContent } from "../../../../components/ui/dialog";
import { toast } from "sonner";

const TeacherDetailModal = ({
  open,
  setOpen,
  teacher,
}: {
  open: boolean;
  setOpen: any;
  teacher: any;
}) => {
  if (!teacher) return null;

  const copyToClipboard = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    toast.success("Nusxa olindi");
  };

  const InfoRow = ({ icon: Icon, label, value, color, canCopy }: any) => (
    <div className="flex items-center justify-between p-4 bg-white rounded-[25px] mb-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-white">
      <div className="flex items-center gap-4">
        <div
          className={`w-11 h-11 rounded-[18px] flex items-center justify-center ${color}`}
        >
          <Icon size={20} />
        </div>
        <div>
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-0.5">
            {label}
          </p>
          <p className="text-[14px] font-semibold text-zinc-800">
            {value || "—"}
          </p>
        </div>
      </div>
      {canCopy && (
        <button
          onClick={() => copyToClipboard(value)}
          className="p-2 hover:bg-zinc-50 rounded-xl text-blue-500 transition-colors"
        >
          <Copy size={18} />
        </button>
      )}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl h-150 p-0 overflow-visible border-none rounded-[45px] bg-[#EFEFEF] [&>button]:hidden shadow-2xl">
        <div className="relative pt-20 pb-6 flex flex-col items-center">
          <button
            onClick={() => setOpen(false)}
            className="absolute right-8 top-8 w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-lg text-zinc-400 hover:text-zinc-600 transition-all z-50"
          >
            <X size={20} />
          </button>

          <div className="w-32 h-32 rounded-full overflow-hidden bg-white flex items-center justify-center">
            {teacher.imageUrl || teacher.image ? (
              <img
                src={teacher.imageUrl || teacher.image}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#7C5CFC] flex items-center justify-center text-4xl font-bold text-white">
                {teacher.fullName?.charAt(0)}
              </div>
            )}
          </div>

          <div className="text-center mt-4 px-6">
            <h2 className="text-2xl font-extrabold text-zinc-900 flex items-center justify-center gap-2 tracking-tight">
              {teacher.fullName}
            </h2>
            <p className="text-zinc-500 font-medium text-sm mt-1">
              {teacher.email}
            </p>
          </div>
        </div>

        <div className="px-8 pb-12 overflow-y-auto max-h-[65vh] hide-scrollbar">
          <div className="grid grid-cols-1 gap-1">
            <InfoRow
              icon={Hash}
              label="ID"
              value={teacher.id}
              color="bg-white text-zinc-400 shadow-sm"
              canCopy={true}
            />

            <div className="flex gap-4">
              <div className="flex-1">
                <InfoRow
                  icon={Wallet}
                  label="Balans"
                  value={`${teacher.balance || 0} so'm`}
                  color="bg-green-50 text-green-600"
                />
              </div>
              <div className="flex-1">
                <InfoRow
                  icon={Banknote}
                  label="Dars narxi"
                  value={`${teacher.hourPrice || 0} /soat`}
                  color="bg-amber-50 text-amber-600"
                />
              </div>
            </div>

            <InfoRow
              icon={Phone}
              label="Telefon"
              value={teacher.phoneNumber}
              color="bg-emerald-50 text-emerald-500"
              canCopy={true}
            />

            <InfoRow
              icon={Languages}
              label="O'qitiladigan til"
              value={teacher.language || "English"}
              color="bg-purple-50 text-purple-500"
            />

            <div className="flex gap-4">
              <div className="flex-1">
                <InfoRow
                  icon={Shield}
                  label="Darajasi"
                  value={teacher.level || "B1"}
                  color="bg-indigo-50 text-indigo-500"
                />
              </div>
              <div className="flex-1">
                <InfoRow
                  icon={Star}
                  label="Reyting"
                  value={teacher.rating?.toString() || "0.0"}
                  color="bg-orange-50 text-orange-400"
                />
              </div>
            </div>

            <InfoRow
              icon={Clock}
              label="Tajribasi"
              value={
                teacher.experience
                  ? `${teacher.experience} yil`
                  : "Ma'lumot yo'q"
              }
              color="bg-blue-50 text-blue-500"
            />

            <InfoRow
              icon={GraduationCap}
              label="Mutaxassisligi"
              value={teacher.specialty || "O'qituvchi"}
              color="bg-rose-50 text-rose-500"
            />

            <InfoRow
              icon={Calendar}
              label="Ro'yxatdan o'tgan"
              value={new Date(teacher.createdAt).toLocaleDateString() || "—"}
              color="bg-slate-100 text-slate-600"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TeacherDetailModal;
