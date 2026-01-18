import { ChevronRight, Calendar, Video } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card } from "../../../../components/ui/card";
import { useQueryHandler } from "../../../../hooks/useQuery";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@radix-ui/react-select";
import { Badge } from "../../../../components/ui/badge";

export default function TeacherLessonsDetail({
  teacher,
  onBack,
}: {
  teacher: any;
  onBack: () => void;
}) {
  const { data: lessonsData, isLoading } = useQueryHandler({
    pathname: `lessons-${teacher?.id}`,
    url: `lessons/admin/teacher/${teacher?.id}`,
  });

  // Xatolikni oldini olish uchun massiv ekanligini tekshiramiz
  const lessons = Array.isArray(lessonsData?.data?.data) ? lessonsData.data?.data : [];

  const getStatusBadge = (lesson: any) => {
    const now = new Date();
    const start = new Date(lesson.startTime);

    if (lesson.status === "available" || lesson.studentId === null) {
      return (
        <Badge variant="outline" className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-blue-200">
          Band emas
        </Badge>
      );
    }

    if (lesson.studentId && start > now) {
      return (
        <Badge variant="secondary" className="bg-amber-50 text-amber-700 hover:bg-amber-50 border-amber-200">
          Band qilingan
        </Badge>
      );
    }

    if (lesson.studentId && start < now) {
      return (
        <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-none">
          O‘tgan
        </Badge>
      );
    }

    return (
      <Badge variant="outline" className="bg-gray-100 text-gray-700">
        {lesson.status || "Noma'lum"}
      </Badge>
    );
  };

  return (
    <div className="p-6 bg-[#f8f9fa] min-h-screen space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="bg-white shadow-sm"
        >
          <ChevronRight className="h-4 w-4 rotate-180 mr-1" /> Orqaga
        </Button>
        <div>
          <h1 className="text-2xl font-bold">{teacher?.fullName || "O‘qituvchi"} ning darslari</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Barcha mavjud va band qilingan darslar ro‘yxati
          </p>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <div className="p-4 border-b bg-white flex justify-between items-center">
          <h2 className="font-bold text-lg">Darslar jadvali</h2>
          <span className="text-sm text-gray-500">
            Jami: {lessons.length} ta
          </span>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-gray-400">Yuklanmoqda...</div>
        ) : lessons.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Hozircha darslar yo‘q</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-200">
              <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-semibold tracking-wider">
                <tr>
                  <th className="p-4">Sana va vaqt</th>
                  <th className="p-4">Dars nomi</th>
                  <th className="p-4">Talaba</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Narx</th>
                  <th className="p-4 text-center">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {lessons.map((lesson: any) => {
                  const start = new Date(lesson.startTime);
                  const end = new Date(lesson.endTime);

                  return (
                    <tr key={lesson.id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="p-4 text-sm font-medium">
                        <div className="flex flex-col">
                          <span>
                            {start.toLocaleDateString("uz-UZ", {
                              weekday: "short",
                              day: "numeric",
                              month: "short",
                            })}
                          </span>
                          <span className="text-xs text-gray-500 mt-0.5">
                            {start.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" })} —{" "}
                            {end.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" })}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-sm font-medium">{lesson.name || "—"}</td>
                      <td className="p-4 text-sm">
                        {lesson.student?.fullName || lesson.studentName || "—"}
                      </td>
                      <td className="p-4">{getStatusBadge(lesson)}</td>
                      <td className="p-4 text-sm font-semibold text-right">
                        {(lesson.price || 0).toLocaleString("uz-UZ")} so‘m
                      </td>
                      <td className="p-4 text-center">
                        {lesson.googleMeetsUrl?.includes("http") ? (
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" asChild>
                            <a href={lesson.googleMeetsUrl} target="_blank" rel="noopener noreferrer">
                              <Video className="h-4 w-4" />
                            </a>
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" disabled>
                            <Video className="h-4 w-4 opacity-40" />
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="p-4 bg-white border-t flex items-center justify-between text-sm text-gray-500">
          <div>
            Ko‘rsatilmoqda: 1 – {lessons.length} dan {lessons.length} ta
          </div>
          <div className="flex items-center gap-3">
            Sahifada:
            <Select defaultValue="20">
              <SelectTrigger className="w-20 h-8 border rounded-md px-2 text-sm flex items-center justify-between bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border rounded-md shadow-md z-50">
                <SelectItem value="10" className="p-2 hover:bg-slate-100 cursor-pointer">10</SelectItem>
                <SelectItem value="20" className="p-2 hover:bg-slate-100 cursor-pointer">20</SelectItem>
                <SelectItem value="50" className="p-2 hover:bg-slate-100 cursor-pointer">50</SelectItem>
              </SelectContent>
            </Select>
            ta
          </div>
        </div>
      </Card>
    </div>
  );
}