import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../../components/ui/dialog";
import {
  User,
  Phone,
  ShieldCheck,
  Calendar,
  Hash,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { AdminDetailsProps } from "../../../../@types/admin.type";

export const AdminDetailsModal = ({
  admin,
  open,
  onOpenChange,
}: AdminDetailsProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!admin) return null;

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success("Nusxa olindi");
    setTimeout(() => setCopiedField(null), 2000);
  };

  const DetailItem = ({
    icon: Icon,
    label,
    value,
    copyable = false,
    colorClass = "text-blue-500 bg-blue-50",
  }: any) => (
    <div className="flex items-center justify-between p-3 border border-zinc-100 rounded-2xl hover:bg-zinc-50 transition-colors group">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-xl ${colorClass}`}>
          <Icon size={18} />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">
            {label}
          </p>
          <p className="text-sm font-semibold text-zinc-700">
            {value || "Kiritilmagan"}
          </p>
        </div>
      </div>
      {copyable && value && (
        <button
          onClick={() => handleCopy(value, label)}
          className="p-2 hover:bg-white rounded-lg border border-transparent hover:border-zinc-200 transition-all text-zinc-400 hover:text-blue-600"
        >
          {copiedField === label ? (
            <Check size={14} className="text-green-500" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      )}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-112.5 p-8 rounded-[32px] border-none shadow-2xl">
        <DialogHeader className="mb-2">
          <DialogTitle className="text-xl font-bold text-zinc-900">
            Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <DetailItem
            icon={Hash}
            label="ID"
            value={admin.id}
            copyable
            colorClass="text-zinc-500 bg-zinc-100"
          />

          <DetailItem
            icon={User}
            label="Username"
            value={admin.username}
            colorClass="text-indigo-500 bg-indigo-50"
          />

          <DetailItem
            icon={Phone}
            label="Phone"
            value={admin.phoneNumber}
            copyable
            colorClass="text-emerald-500 bg-emerald-50"
          />

          <DetailItem
            icon={ShieldCheck}
            label="Role"
            value={admin.role}
            colorClass="text-orange-500 bg-orange-50"
          />

          <div className="grid grid-cols-1 gap-3 pt-2">
            <DetailItem
              icon={Calendar}
              label="Created At"
              value={new Date(admin.createdAt).toLocaleString("uz-UZ", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
              colorClass="text-blue-500 bg-blue-50"
            />
            <DetailItem
              icon={Calendar}
              label="Updated At"
              value={new Date(admin.updatedAt).toLocaleString("uz-UZ", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
              colorClass="text-purple-500 bg-purple-50"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
