import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "../../../components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../components/ui/avatar";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Badge } from "../../../components/ui/badge";
import { toast } from "sonner";
import {
  Mail,
  Phone,
  Star,
  DollarSign,
  Briefcase,
  GraduationCap,
  User,
} from "lucide-react";
import { useMutationHandler } from "../../../hooks/useMutation";
import { useQueryHandler } from "../../../hooks/useQuery";

export const TeacherProfile = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, refetch } = useQueryHandler({
    pathname: "teacher-profile",
    url: "teacher/me",
  });

  const mutation = useMutationHandler();
  const profile = data?.data?.data?.data || data?.data?.data || {};

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    hourPrice: 0,
    bio: "",
    experience: "",
    teachingLanguage: "",
  });

  useEffect(() => {
    if (profile && Object.keys(profile).length > 0) {
      setFormData({
        name: profile.fullName || "",
        phone: profile.phoneNumber || "",
        hourPrice: profile.hourPrice || 0,
        bio: profile.description || "",
        experience: profile.expirence || "",
        teachingLanguage: profile.specification || "",
      });
    }
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "hourPrice" ? (value === "" ? 0 : Number(value)) : value,
    }));
  };

  const onUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({
      url: "teacher/me",
      method: "PATCH",
      values: formData,
      onSuccess: () => {
        toast.success("Muvaffaqiyatli saqlandi");
        queryClient.invalidateQueries({ queryKey: ["teacher-profile"] });
        refetch();
      },
      onError: (err: any) => {
        toast.error(err?.response?.data?.message?.uz || "Xatolik yuz berdi");
      },
    });
  };

  if (isLoading)
    return (
      <div className="flex h-screen items-center justify-center text-slate-400 animate-pulse">
        Yuklanmoqda...
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 selection:bg-slate-100">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-72 shrink-0 space-y-4">
          <Card className="border-none shadow-none bg-slate-50/50">
            <CardContent className="pt-8 flex flex-col items-center">
              <Avatar className="w-24 h-24 ring-4 ring-white shadow-sm">
                <AvatarImage src={profile?.image} />
                <AvatarFallback className="bg-slate-200 text-slate-500 font-medium text-xl">
                  {profile?.fullName?.charAt(0)}
                </AvatarFallback>
              </Avatar>

              <div className="mt-4 text-center">
                <h2 className="font-semibold text-slate-900">
                  {profile?.fullName}
                </h2>
                <p className="text-xs text-slate-500 mt-1 uppercase tracking-tighter italic">
                  {profile?.role}
                </p>
              </div>

              <div className="w-full mt-8 space-y-3 pt-6 border-t border-slate-200/60">
                <div className="flex items-center gap-3 text-[13px] text-slate-600">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{profile?.email}</span>
                </div>
                <div className="flex items-center gap-3 text-[13px] text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{profile?.phoneNumber || "—"}</span>
                </div>
                <div className="flex items-center gap-3 text-[13px] text-slate-600">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="font-medium text-slate-700">
                    {profile?.rating || 0} ball
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="px-4 py-3 bg-emerald-50/50 rounded-xl flex items-center justify-between">
            <span className="text-[11px] font-medium text-emerald-700 uppercase">
              Status
            </span>
            <Badge className="bg-emerald-500 hover:bg-emerald-500 text-[10px] h-5">
              Active
            </Badge>
          </div>
        </div>

        <div className="flex-1 w-full">
          <form onSubmit={onUpdateProfile} className="space-y-10">
            <section className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <User className="w-4 h-4 text-slate-400" />
                <h3 className="text-sm font-medium text-slate-800">
                  Asosiy ma'lumotlar
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[12px] font-medium text-slate-500 ml-1">
                    To'liq ism
                  </Label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-white border-slate-200 h-10 focus:ring-0 focus:border-slate-400 transition-all shadow-none"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[12px] font-medium text-slate-500 ml-1">
                    Telefon
                  </Label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-white border-slate-200 h-10 shadow-none"
                  />
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <Briefcase className="w-4 h-4 text-slate-400" />
                <h3 className="text-sm font-medium text-slate-800">
                  Professional ma'lumotlar
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[12px] font-medium text-slate-500 ml-1">
                    Soatlik to'lov (UZS)
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-300" />
                    <Input
                      name="hourPrice"
                      type="number"
                      value={formData.hourPrice}
                      onChange={handleChange}
                      className="pl-10 shadow-none"
                    />
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-[12px] font-medium text-slate-500 ml-1">
                    Tajriba
                  </Label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-3 h-4 w-4 text-slate-300" />
                    <Input
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="pl-10 shadow-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[12px] font-medium text-slate-500 ml-1">
                  Men haqimda
                </Label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full p-4 bg-white border border-slate-200 rounded-md min-h-30 outline-none text-[13px] text-slate-700 focus:border-slate-400 transition-all"
                  placeholder="O'zingiz haqingizda qisqacha ma'lumot kiriting..."
                />
              </div>
            </section>

            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                disabled={mutation.isPending}
                className="bg-slate-900 hover:bg-slate-800 text-white px-8 h-10 rounded-full text-[13px] font-medium transition-all"
              >
                {mutation.isPending
                  ? "Saqlanmoqda..."
                  : "O'zgarishlarni saqlash"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
