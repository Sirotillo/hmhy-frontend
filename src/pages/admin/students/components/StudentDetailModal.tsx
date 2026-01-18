import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../../components/ui/dialog";
import { Badge } from "../../../../components/ui/badge";
import { Copy, Check, CalendarDays, Clock } from "lucide-react";
import { useQueryHandler } from "../../../../hooks/useQuery";
import { toast } from "sonner";
import type { Props } from "../../../../@types/student.type";


const StudentDetailModal = ({ open, setOpen, studentId }: Props) => {
  const [copiedId, setCopiedId] = useState(false);

  const { data: apiResponse, isLoading } = useQueryHandler({
    pathname: `student-detail-${studentId}`,
    url: `students/${studentId}`,
    enabled: !!studentId && open,
  } as any);

  const student = apiResponse?.data?.data || apiResponse?.data;

  const copyToClipboard = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(true);
    toast.success("Nusxalandi");
    setTimeout(() => setCopiedId(false), 2000);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString("uz-UZ", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-6 pb-4 sticky top-0 bg-white z-10 border-b border-zinc-100">
          <DialogTitle className="text-2xl font-bold text-zinc-800">
            Student Details
          </DialogTitle>
          <p className="text-zinc-400 text-sm">
            Complete information about the student
          </p>
        </DialogHeader>

        <div
          className="
            p-6 space-y-8 
            overflow-y-auto 
            max-h-[70vh]          /* yoki 80vh / 500px - header balandligi */
            scrollbar-thin 
            scrollbar-thumb-zinc-300 
            scrollbar-track-zinc-50 
            scrollbar-thumb-rounded-full
          "
        >
          {isLoading ? (
            <div className="py-20 text-center font-medium text-zinc-400">
              Yuklanmoqda...
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    ID
                  </p>
                  <div className="flex items-center gap-2 group">
                    <code className="text-sm font-medium text-zinc-600 bg-zinc-50 px-2 py-1 rounded">
                      {student?.id}
                    </code>
                    <button
                      onClick={() => copyToClipboard(student?.id)}
                      className="text-zinc-400 hover:text-blue-600 transition-colors"
                    >
                      {copiedId ? (
                        <Check size={16} className="text-green-600" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Status
                  </p>
                  <Badge
                    className={
                      !student?.isBlocked
                        ? "bg-green-100 text-green-600 hover:bg-green-100 border-none px-3"
                        : "bg-red-100 text-red-600 hover:bg-red-100 border-none px-3"
                    }
                  >
                    ● {!student?.isBlocked ? "Active" : "Blocked"}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <DetailItem label="First Name" value={student?.firstName} />
                <DetailItem label="Last Name" value={student?.lastName} />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Telegram ID
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-zinc-700">
                      {student?.tgId || "N/A"}
                    </span>
                    {student?.tgId && (
                      <button
                        onClick={() => copyToClipboard(student?.tgId)}
                        className="text-zinc-400 hover:text-blue-600 transition-colors"
                      >
                        {copiedId ? (
                          <Check size={14} className="text-green-600" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    )}
                  </div>
                </div>
                <DetailItem
                  label="Username"
                  value={student?.tgUsername ? `@${student.tgUsername}` : "N/A"}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <DetailItem label="Phone" value={student?.phoneNumber} />
                <DetailItem label="Email" value={student?.email || "N/A"} />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <DetailItem label="Language" value={student?.step || "uz"} />
                <DetailItem label="Timezone" value="N/A" />
              </div>

              <div className="grid grid-cols-2 gap-6 p-4 bg-zinc-50/50 rounded-2xl border border-zinc-100">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase flex items-center gap-1 tracking-widest">
                    <CalendarDays size={12} /> Created At
                  </p>
                  <p className="text-sm font-semibold text-zinc-700">
                    {formatDate(student?.createdAt)}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase flex items-center gap-1 tracking-widest">
                    <Clock size={12} /> Updated At
                  </p>
                  <p className="text-sm font-semibold text-zinc-700">
                    {formatDate(student?.updatedAt)}
                  </p>
                </div>
              </div>

              <DetailItem label="Bio" value={student?.blockedReason || "N/A"} />
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

const DetailItem = ({
  label,
  value,
  color = "text-zinc-700",
}: {
  label: string;
  value: any;
  color?: string;
}) => (
  <div className="space-y-1">
    <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
      {label}
    </p>
    <p className={`font-semibold ${color}`}>{value || "N/A"}</p>
  </div>
);

export default StudentDetailModal;
