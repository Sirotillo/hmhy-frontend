import { useState } from "react";
import {
  User,
  Phone,
  Shield,
  Calendar,
  Clock,
  Edit3,
  Lock,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import EditAdminForm from "./components/EditAdminForm";
import ChangePasswordForm from "./components/ChangePassword";
import { useQueryHandler } from "../../../hooks/useQuery";

export default function AdminProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const { data, isLoading, refetch } = useQueryHandler({
    pathname: "admin-me",
    url: "admin/me",
  });

  const admin = data?.data?.data;

  if (isLoading)
    return <div className="p-10 text-center text-gray-500">Yuklanmoqda...</div>;

  return (
    <div className="p-6 bg-[#f8f9fa] min-h-screen space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setIsEditing(true);
              setIsChangingPassword(false);
            }}
            className="bg-white"
          >
            <Edit3 className="h-4 w-4 mr-2" /> Edit Profile
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setIsChangingPassword(true);
              setIsEditing(false);
            }}
            className="bg-white"
          >
            <Lock className="h-4 w-4 mr-2" /> Change Password
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden bg-white">
        <div className="p-4 border-b bg-gray-50/50 flex items-center gap-2">
          <User className="h-5 w-5 text-gray-500" />
          <h2 className="font-semibold text-gray-700">Profile Information</h2>
        </div>

        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <User className="h-4 w-4" /> Username
            </label>
            <div className="p-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-800">
              {admin?.username || "superadmin"}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <Phone className="h-4 w-4" /> Phone
            </label>
            <div className="p-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-800 font-mono">
              {admin?.phoneNumber || "+998991234567"}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <Shield className="h-4 w-4" /> Role
            </label>
            <div className="pt-1">
              <Badge className="bg-red-50 text-red-600 hover:bg-red-50 border-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                {admin?.role || "SUPERADMIN"}
              </Badge>
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <Calendar className="h-4 w-4" /> Member Since
            </label>
            <div className="p-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-800">
              {admin?.createdAt
                ? new Date(admin.createdAt).toLocaleString("uz-UZ", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "18 Dekabr 2025, 16:26"}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <Clock className="h-4 w-4" /> Last Updated
            </label>
            <div className="p-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-800 text-sm">
              {admin?.updatedAt
                ? new Date(admin.updatedAt).toLocaleString("uz-UZ", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "07 Yanvar 2026, 14:27"}
            </div>
          </div>
        </CardContent>
      </Card>

      {isEditing && (
        <EditAdminForm
          admin={admin}
          onClose={() => setIsEditing(false)}
          onSuccess={() => {
            refetch();
            setIsEditing(false);
          }}
        />
      )}

      {isChangingPassword && (
        <ChangePasswordForm onClose={() => setIsChangingPassword(false)} />
      )}
    </div>
  );
}
