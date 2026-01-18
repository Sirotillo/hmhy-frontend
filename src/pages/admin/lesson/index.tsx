import { useState, useMemo } from "react";
import {
  Search,
  Calendar,
  Clock,
  Video,
  ChevronRight,
  BookOpen,
  DollarSign,
} from "lucide-react";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardFooter } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { useQueryHandler } from "../../../hooks/useQuery";
import TeacherLessonsDetail from "./components/TeacherLessonDetail";

type ViewMode = "LIST" | "DETAILS";

export default function LessonsManagement() {
  const [viewMode, setViewMode] = useState<ViewMode>("LIST");
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading } = useQueryHandler({
    pathname: "teachers-management",
    url: "lessons",
  });

  const lessons = Array.isArray(data?.data?.data) ? data.data?.data : [];
  console.log(lessons);

  const futureLessons = useMemo(() => {
    if (!lessons || !Array.isArray(lessons)) return [];

    const now = new Date();
    const lowerSearch = searchTerm?.toLowerCase() || ""; // searchTerm qo'shish

    return lessons
      .filter((lesson: any) => {
        // 1. Vaqtni tekshirish
        const lessonDate = new Date(lesson.startTime);
        const isFuture = lessonDate > now;

        // 2. Qidiruv bo'yicha filtrlash (Search)
        const matchesSearch =
          (lesson?.name || "").toLowerCase().includes(lowerSearch) ||
          (lesson?.teacher?.fullName || "").toLowerCase().includes(lowerSearch);

        return isFuture && matchesSearch;
      })
      .sort(
        (a: any, b: any) =>
          new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
      );
  }, [lessons, searchTerm]);
  console.log(futureLessons);

  const teacher = lessons.length > 0 ? lessons[0]?.teacher : null;

  if (viewMode === "DETAILS" && selectedLesson) {
    return (
      <TeacherLessonsDetail
        teacher={selectedLesson.teacher || teacher}
        onBack={() => setViewMode("LIST")}
      />
    );
  }

  return (
    <div className="p-6 bg-slate-50/50 min-h-screen space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold flex items-center gap-3 text-slate-900">
          <BookOpen className="h-8 w-8 text-primary" /> Mavjud darslar
        </h1>
        <p className="text-slate-500 text-sm font-medium ml-11">
          {teacher?.fullName || "O‘qituvchi"} ning bo‘sh vaqtlar va dars jadvali
        </p>
      </div>

      <Card className="p-6 shadow-sm border-slate-200/60 bg-white">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Dars nomi yoki o‘qituvchi bo‘yicha qidirish..."
                className="pl-10 bg-slate-50 border-slate-200 focus:bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </Card>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-56 bg-slate-200 animate-pulse rounded-xl"
            />
          ))}
        </div>
      ) : futureLessons.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          Hozircha mavjud darslar yo‘q yoki barchasi qidiruvga mos kelmadi
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {futureLessons.map((lesson: any) => {
            const start = new Date(lesson.startTime);
            const end = new Date(lesson.endTime);
            const duration = Math.round(
              (end.getTime() - start.getTime()) / (1000 * 60),
            );

            return (
              <Card
                key={lesson.id}
                className="group shadow-sm hover:shadow-lg transition-all duration-200 border-slate-200/60 bg-white overflow-hidden"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-slate-900 group-hover:text-primary transition-colors">
                        {lesson.name || "Dars nomi kiritilmagan"}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">
                          <Clock className="h-3 w-3 mr-1" />
                          {duration} daqiqa
                        </Badge>
                        <Badge
                          variant={lesson.price > 0 ? "secondary" : "outline"}
                          className="text-xs"
                        >
                          <DollarSign className="h-3 w-3 mr-1" />
                          {(lesson.price || 0).toLocaleString("uz-UZ")} so‘m
                        </Badge>
                      </div>
                    </div>

                    {lesson.teacher && (
                      <div className="h-12 w-12 rounded-full border-2 border-white shadow-sm overflow-hidden bg-slate-100 flex items-center justify-center">
                        {lesson.teacher.image ? (
                          <img
                            src={lesson.teacher.image}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="text-primary font-bold">
                            {lesson.teacher.fullName?.[0]}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span>
                        {start.toLocaleDateString("uz-UZ", {
                          weekday: "short",
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-slate-400" />
                      <span>
                        {start.toLocaleTimeString("uz-UZ", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}{" "}
                        —{" "}
                        {end.toLocaleTimeString("uz-UZ", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>

                  {lesson.googleMeetsUrl && (
                    <a
                      href={lesson.googleMeetsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      <Video className="h-4 w-4" /> Google Meet ga o‘tish
                    </a>
                  )}
                </CardContent>

                <CardFooter className="p-0 border-t border-slate-100">
                  <Button
                    variant="ghost"
                    className="w-full h-12 rounded-none bg-slate-50/60 hover:bg-primary/10 hover:text-primary transition-colors font-medium"
                    onClick={() => {
                      setSelectedLesson(lesson);
                      setViewMode("DETAILS");
                    }}
                  >
                    Batafsil ko‘rish <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
