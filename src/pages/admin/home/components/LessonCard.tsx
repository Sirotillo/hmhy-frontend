import { BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQueryHandler } from "../../../../hooks/useQuery";
import { StatCard } from "./StatCard";

export const LessonCard = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useQueryHandler({
    pathname: "admin-all-lessons",
    url: "lessons/admin/all",
  });

  const lessonsList = data?.data?.data || [];
  const totalLessons = lessonsList.length;

  const availableLessons = lessonsList.filter(
    (l: any) => l.status === "available"
  ).length;

  return (
    <StatCard
      title="Darslar"
      count={totalLessons}
      subText={`${availableLessons} ta mavjud dars`}
      icon={BookOpen}
      color="purple"
      isLoading={isLoading}
      onClick={() => navigate("/app/admin/lessons")}
    />
  );
};
