import { Users, CheckCircle, Star } from "lucide-react";
import { useQueryHandler } from "../../../../hooks/useQuery";
import { DetailStatCard } from "./DetailStatCard";

export const TeacherDetailCard = () => {
  const { data, isLoading } = useQueryHandler({
    pathname: "admin-teachers-list", 
    url: "teacher",
  });

  const teachersList = data?.data?.data?.data || [];

  const totalTeachers = teachersList.length;

  const averageRating =
    teachersList.length > 0
      ? (
          teachersList.reduce(
            (acc: number, curr: any) => acc + (curr.rating || 0),
            0
          ) / teachersList.length
        ).toFixed(1)
      : 0;

  const rows = [
    {
      label: "Jami",
      value: totalTeachers,
      icon: CheckCircle,
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      label: "O‘rtacha reyting",
      value: averageRating,
      icon: Star,
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    },
  ];

  return (
    <DetailStatCard
      title="Ustozlar"
      mainIcon={Users}
      mainIconColor="text-blue-600"
      rows={rows}
      isLoading={isLoading}
    />
  );
};
