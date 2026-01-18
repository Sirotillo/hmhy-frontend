import { GraduationCap, CheckCircle, XCircle } from "lucide-react";
import { useQueryHandler } from "../../../../hooks/useQuery";
import { DetailStatCard } from "./DetailStatCard";

export const StudentDetailCard = () => {
  const { data, isLoading } = useQueryHandler({
    pathname: "admin-students-stats", 
    url: "student/stats",
  });

  const stats = data?.data?.data?.data;

  const rows = [
    {
      label: "Faol",
      value: stats?.active ?? 0,
      icon: CheckCircle,
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    },
    {
      label: "Bloklangan",
      value: stats?.blocked ?? 0,
      icon: XCircle,
      bgColor: "bg-red-50",
      textColor: "text-red-600",
    },
  ];

  return (
    <DetailStatCard
      title="Talabalar"
      mainIcon={GraduationCap}
      mainIconColor="text-green-600"
      rows={rows}
      isLoading={isLoading}
    />
  );
};
