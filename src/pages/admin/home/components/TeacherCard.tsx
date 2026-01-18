import { Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQueryHandler } from "../../../../hooks/useQuery";
import { StatCard } from "./StatCard";

export const TeacherCard = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useQueryHandler({
    pathname: "admin-teachers-list",
    url: "teacher",
  });

  const teachersList = data?.data?.data?.data;

  const isArray = Array.isArray(teachersList);

  const totalCount = isArray ? teachersList.length : 0;
  const activeCount = isArray
    ? teachersList.filter((t: any) => t.isActive).length
    : 0;

  return (
    <StatCard
      title="Ustozlar"
      count={totalCount}
      subText={`${activeCount} faol ustoz`}
      icon={Users}
      color="blue"
      isLoading={isLoading}
      onClick={() => navigate("/app/admin/teachers")}
    />
  );
};
