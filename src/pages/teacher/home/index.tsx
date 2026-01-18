import { useState, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { Badge } from "../../../components/ui/badge";
import { Skeleton } from "../../../components/ui/skeleton";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import {
  Calendar,
  Video,
  BadgeDollarSign,
  Table as TableIcon,
  Pencil,
  Trash2,
  Plus,
  Search,
  FilterX,
} from "lucide-react";
import { useQueryHandler } from "../../../hooks/useQuery";
import { useMutationHandler } from "../../../hooks/useMutation";
import { toast } from "sonner";
import { CreateLessonModal } from "./components/CreateLessonModal";
import { EditLessonModal } from "./components/EditLessonModal";
import { DeleteConfirmModal } from "./components/DeleteConfirmModal";

export const TeacherLessons = () => {
  const queryClient = useQueryClient();
  const mutation = useMutationHandler();
  const { data, isLoading } = useQueryHandler({
    pathname: "my-lessons",
    url: "lessons/teacher/my",
  });

  const lessons = data?.data?.data || [];

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const weekDays = useMemo(() => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  }, []);

  const uzWeekDays: Record<number, string> = {
    0: "YAK",
    1: "DUSH",
    2: "SESH",
    3: "CHOR",
    4: "PAY",
    5: "JUM",
    6: "SHAN",
  };

  const uzMonths: Record<number, string> = {
    0: "Yan",
    1: "Fev",
    2: "Mar",
    3: "Apr",
    4: "May",
    5: "Iyun",
    6: "Iyul",
    7: "Avg",
    8: "Sen",
    9: "Okt",
    10: "Noy",
    11: "Dek",
  };

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson: any) => {
      const lessonDate = new Date(lesson.startTime);

      const matchesSearch = lesson.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || lesson.status === statusFilter;
      const matchesDate =
        lessonDate.toDateString() === selectedDate.toDateString();

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [lessons, searchTerm, statusFilter, selectedDate]);
  console.log(filteredLessons);

  const confirmDelete = () => {
    if (!selectedLesson?.id) return;
    mutation.mutate({
      url: `lessons/${selectedLesson.id}`,
      method: "DELETE",
      onSuccess: () => {
        toast.success("O'chirildi");
        queryClient.invalidateQueries({ queryKey: ["my-lessons"] });
        setIsDeleteOpen(false);
        setSelectedLesson(null);
      },
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("uz-UZ", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("uz-UZ", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (isLoading) return <TeacherLessonsSkeleton />;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Mening darslarim
          </h1>
          <p className="text-slate-500 text-sm">
            Jami {filteredLessons.length} ta dars topildi
          </p>
        </div>
        <Button
          onClick={() => setIsCreateOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-5 h-10 transition-all flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Dars qo'shish
        </Button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {weekDays.map((date, index) => {
          const isSelected =
            date.toDateString() === selectedDate.toDateString();
          return (
            <button
              key={index}
              onClick={() => setSelectedDate(date)}
              className={`flex flex-col items-center justify-center min-w-30 h-35 rounded-[24px] border-2 transition-all bg-white
                ${
                  isSelected
                    ? "border-emerald-500 shadow-md ring-1 ring-emerald-500"
                    : "border-slate-100 hover:border-slate-200"
                }`}
            >
              <span
                className={`text-xs font-bold mb-3 ${isSelected ? "text-emerald-600" : "text-slate-400"}`}
              >
                {uzWeekDays[date.getDay()]}
              </span>
              <span
                className={`text-3xl font-bold mb-1 ${isSelected ? "text-slate-900" : "text-slate-700"}`}
              >
                {date.getDate()}
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {uzMonths[date.getMonth()]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Dars nomini yozing..."
            className="pl-10 h-11 border-slate-200 rounded-xl focus:ring-emerald-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
          <Button
            variant={statusFilter === "all" ? "default" : "outline"}
            className={`rounded-full h-10 px-6 ${statusFilter === "all" ? "bg-slate-900" : ""}`}
            onClick={() => setStatusFilter("all")}
          >
            Barchasi
          </Button>
          <Button
            variant={statusFilter === "available" ? "default" : "outline"}
            className={`rounded-full h-10 px-6 ${statusFilter === "available" ? "bg-emerald-600" : ""}`}
            onClick={() => setStatusFilter("available")}
          >
            Ochiq
          </Button>
          <Button
            variant={statusFilter === "booked" ? "default" : "outline"}
            className={`rounded-full h-10 px-6 ${statusFilter === "booked" ? "bg-blue-600" : ""}`}
            onClick={() => setStatusFilter("booked")}
          >
            Band
          </Button>
          {(searchTerm || statusFilter !== "all") && (
            <Button
              variant="ghost"
              className="text-red-500"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
              }}
            >
              <FilterX className="w-4 h-4 mr-1" /> Tozalash
            </Button>
          )}
        </div>
      </div>

      <Card className="shadow-none border-slate-200 overflow-hidden rounded-xl">
        <CardHeader className="bg-slate-50/50 border-b py-3">
          <CardTitle className="text-[10px] font-bold flex items-center gap-2 uppercase tracking-widest text-slate-400">
            <TableIcon className="w-3.5 h-3.5" />
            Darslar jadvali
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-100">
                <TableHead className="py-4 pl-6 text-slate-500 font-medium text-xs">
                  DARS NOMI
                </TableHead>
                <TableHead className="text-slate-500 font-medium text-xs">
                  VAQTI
                </TableHead>
                <TableHead className="text-slate-500 font-medium text-xs">
                  NARXI
                </TableHead>
                <TableHead className="text-slate-500 font-medium text-xs">
                  HOLATI
                </TableHead>
                <TableHead className="pr-6 text-right text-slate-500 font-medium text-xs">
                  AMALLAR
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLessons.length > 0 ? (
                filteredLessons.map((lesson: any) => (
                  <TableRow
                    key={lesson.id}
                    className="hover:bg-slate-50/30 border-slate-100 transition-colors"
                  >
                    <TableCell className="py-4 pl-6 font-semibold text-slate-800">
                      {lesson.name}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium text-slate-700 flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-slate-300" />
                          {formatDate(lesson.startTime)}
                        </span>
                        <span className="text-[11px] text-slate-400 pl-5">
                          {formatTime(lesson.startTime)} —{" "}
                          {formatTime(lesson.endTime)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm font-bold text-slate-700">
                        <BadgeDollarSign className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                        {lesson.price?.toLocaleString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`text-[10px] font-bold px-2 py-0 h-5 rounded ${
                          lesson.status === "available"
                            ? "border-blue-200 text-blue-600 bg-blue-50"
                            : "border-emerald-200 text-emerald-600 bg-emerald-50"
                        }`}
                      >
                        {lesson.status === "available" ? "OCHIQ" : "BAND"}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {lesson.googleMeetsUrl && (
                          <Button
                            variant="ghost"
                            size="icon"
                            asChild
                            className="h-8 w-8 text-slate-400 hover:text-blue-600"
                          >
                            <a
                              href={lesson.googleMeetsUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <Video className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-slate-400 hover:text-slate-900"
                          onClick={() => {
                            setSelectedLesson(lesson);
                            setIsEditOpen(true);
                          }}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-slate-400 hover:text-red-600"
                          onClick={() => {
                            setSelectedLesson(lesson);
                            setIsDeleteOpen(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-40 text-center text-slate-400 text-sm italic"
                  >
                    Tanlangan sana yoki parametrlar bo'yicha darslar mavjud emas
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <CreateLessonModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />

      <EditLessonModal
        lesson={selectedLesson}
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedLesson(null);
        }}
      />

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        isLoading={mutation.isPending}
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedLesson(null);
        }}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

const TeacherLessonsSkeleton = () => (
  <div className="p-6 max-w-7xl mx-auto space-y-6">
    <div className="flex justify-between items-center">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-10 w-32 rounded-full" />
    </div>
    <div className="flex gap-4 overflow-x-auto pb-4">
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <Skeleton key={i} className="min-w-30 h-35 rounded-[24px]" />
      ))}
    </div>
    <Card className="border-slate-100 shadow-none">
      <div className="p-6 space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-14 w-full rounded-lg" />
        ))}
      </div>
    </Card>
  </div>
);
