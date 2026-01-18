import { GraduationCap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQueryHandler } from "../../../../hooks/useQuery";
import { StatCard } from "./StatCard";

export const StudentCard = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useQueryHandler({
    pathname: "admin-students-stats",
    url: "students/stats",
  });

  const stats = data?.data?.data?.data;

  return (
    <StatCard
      title="Talabalar"
      count={stats?.total ?? 0}
      subText={`${stats?.active ?? 0} faol talaba`}
      icon={GraduationCap}
      color="green"
      isLoading={isLoading}
      onClick={() => navigate("/app/admin/students")}
    />
  );
};
