import { useState, useMemo } from "react";
import {
  Search,
  MoreHorizontal,
  Star,
  Trash2,
  Edit,
  Power,
  PowerOff,
  Eye,
  RotateCcw,
  ArrowUpDown,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { toast } from "sonner";
import { useMutationHandler } from "../../../hooks/useMutation";
import TeacherDetailModal from "./components/TeacherDetailModal";
import TeacherEditModal from "./components/TeacherEditModal";
import DeleteReasonModal from "./components/DeleteReasonModal";
import type { TeacherType } from "../../../@types/teacher.type";
import { useQueryHandler } from "../../../hooks/useQuery";

type SortKey =
  | "fullName"
  | "email"
  | "rating"
  | "hourPrice"
  | "createdAt"
  | "isActive";

const TeachersPage = () => {
  const [search, setSearch] = useState("");
  const [showDeleted, setShowDeleted] = useState(false);

  const [filterLevel, setFilterLevel] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSpec, setFilterSpec] = useState("all");

  const [sortConfig, setSortConfig] = useState<{
    key: SortKey;
    direction: "asc" | "desc";
  }>({
    key: "fullName",
    direction: "asc",
  });

  const [selectedTeacher, setSelectedTeacher] = useState<TeacherType | null>(
    null
  );
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const {
    data: apiResponse,
    isLoading,
    refetch,
  } = useQueryHandler({
    pathname: `teachers-${showDeleted ? "deleted" : "active"}`,
    url: showDeleted ? "teacher/deleted" : "teacher",
  });

  const { mutate, isPending } = useMutationHandler();

  const rawTeachers = useMemo(() => {
    const result =
      apiResponse?.data?.data?.data || apiResponse?.data?.data || [];
    return Array.isArray(result) ? result : [];
  }, [apiResponse]);

  const handleSort = (key: SortKey) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const filteredAndSorted = useMemo(() => {
    let result = [...rawTeachers];

    if (search.trim()) {
      const s = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.fullName?.toLowerCase().includes(s) ||
          t.email?.toLowerCase().includes(s)
      );
    }

    if (filterStatus !== "all") {
      result = result.filter((t) => t.isActive === (filterStatus === "active"));
    }

    if (filterLevel !== "all") {
      result = result.filter(
        (t) => t.level?.toUpperCase() === filterLevel.toUpperCase()
      );
    }

    if (filterSpec !== "all") {
      result = result.filter((t) => t.specification === filterSpec);
    }

    return result.sort((a: any, b: any) => {
      let aVal = a[sortConfig.key] ?? "";
      let bVal = b[sortConfig.key] ?? "";

      if (typeof aVal === "boolean") {
        aVal = aVal ? 1 : 0;
        bVal = bVal ? 1 : 0;
      }

      if (sortConfig.direction === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
  }, [rawTeachers, search, filterLevel, filterStatus, filterSpec, sortConfig]);

  const handleToggleStatus = (id: string) => {
    mutate({
      url: `teacher/${id}/activate`,
      method: "PATCH",
      onSuccess: () => {
        toast.success("Muvaffaqiyatli yangilandi");
        refetch();
      },
    });
  };

  const handleRestore = (id: string) => {
    mutate({
      url: `teacher/${id}/restore`,
      method: "POST",
      onSuccess: () => {
        toast.success("Muvaffaqiyatli tiklandi");
        refetch();
      },
    });
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-extrabold">
          {showDeleted ? "Arxiv" : "Ustozlar"}
        </h1>
        <Button
          variant="outline"
          onClick={() => setShowDeleted(!showDeleted)}
          className="rounded-xl border-zinc-300"
        >
          {showDeleted ? "Ro'yxatga qaytish" : "Arxivlanganlar"}
        </Button>
      </div>

      <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-6">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold">Status:</span>
            <Select onValueChange={setFilterStatus} value={filterStatus}>
              <SelectTrigger className="w-32 rounded-xl">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Barchasi</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-bold">Level:</span>
            <Select onValueChange={setFilterLevel} value={filterLevel}>
              <SelectTrigger className="w-28 rounded-xl">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Barchasi</SelectItem>
                <SelectItem value="B1">B1</SelectItem>
                <SelectItem value="B2">B2</SelectItem>
                <SelectItem value="C1">C1</SelectItem>
                <SelectItem value="C2">C2</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-bold">Spec:</span>
            <Select onValueChange={setFilterSpec} value={filterSpec}>
              <SelectTrigger className="w-40 rounded-xl">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Barcha Tillar</SelectItem>
                <SelectItem value="ENGLISH">English</SelectItem>
                <SelectItem value="RUSSIAN">Russian</SelectItem>
                <SelectItem value="DEUTSCH">Deutsch</SelectItem>
                <SelectItem value="ARABIC">Arabic</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="relative flex-1 min-w-50">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              size={18}
            />
            <Input
              placeholder="F.I.SH yoki Email..."
              className="pl-10 rounded-xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-4 border-t text-sm">
          <span className="font-bold text-zinc-800">Saralash:</span>
          {[
            { label: "Ism", key: "fullName" },
            { label: "Email", key: "email" },
            { label: "Reyting", key: "rating" },
            { label: "Narx", key: "hourPrice" },
            { label: "Sana", key: "createdAt" },
            { label: "Holat", key: "isActive" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => handleSort(item.key as SortKey)}
              className={`flex items-center gap-1 transition-colors ${
                sortConfig.key === item.key
                  ? "text-blue-600 font-bold"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              {item.label}
              <ArrowUpDown
                size={14}
                className={
                  sortConfig.key === item.key ? "opacity-100" : "opacity-30"
                }
              />
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-100 bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-zinc-50/50">
            <TableRow>
              <TableHead>Teacher</TableHead>
              <TableHead>Level / Spec</TableHead>
              <TableHead className="text-center">Rating</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right px-6 font-bold text-zinc-800">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  Yuklanmoqda...
                </TableCell>
              </TableRow>
            ) : (
              filteredAndSorted.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-bold text-sm">
                        {teacher.fullName}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {teacher.email}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-blue-600">
                        {teacher.specification}
                      </span>
                      <Badge variant="secondary" className="w-fit text-[10px]">
                        {teacher.level || "N/A"}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-center font-bold text-orange-500">
                    <div className="flex items-center justify-center gap-1">
                      <Star size={14} className="fill-orange-500" />{" "}
                      {teacher.rating}
                    </div>
                  </TableCell>
                  <TableCell className="font-bold">
                    ${teacher.hourPrice}/h
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        teacher.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }
                    >
                      {teacher.isActive ? "ACTIVE" : "INACTIVE"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right px-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal size={18} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="rounded-xl w-48"
                      >
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedTeacher(teacher);
                            setIsDetailOpen(true);
                          }}
                        >
                          <Eye size={14} className="mr-2" /> Ko'rish
                        </DropdownMenuItem>
                        {!showDeleted ? (
                          <>
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedTeacher(teacher);
                                setIsEditOpen(true);
                              }}
                            >
                              <Edit size={14} className="mr-2" /> Tahrirlash
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleToggleStatus(teacher.id)}
                            >
                              {teacher.isActive ? (
                                <PowerOff size={14} className="mr-2" />
                              ) : (
                                <Power size={14} className="mr-2" />
                              )}{" "}
                              {teacher.isActive
                                ? "Nofaol qilish"
                                : "Faollashtirish"}
                            </DropdownMenuItem>
                          </>
                        ) : (
                          <DropdownMenuItem
                            onClick={() => handleRestore(teacher.id)}
                            className="text-green-600"
                          >
                            <RotateCcw size={14} className="mr-2" /> Tiklash
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => {
                            if (showDeleted) {
                              mutate({
                                url: `teacher/${teacher.id}/hard`,
                                method: "DELETE",
                                onSuccess: () => {
                                  toast.success("O'chirildi");
                                  refetch();
                                },
                              });
                            } else {
                              setDeleteTargetId(teacher.id);
                              setIsDeleteModalOpen(true);
                            }
                          }}
                        >
                          <Trash2 size={14} className="mr-2" />{" "}
                          {showDeleted ? "Butunlay o'chirish" : "Arxivlash"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <TeacherDetailModal
        open={isDetailOpen}
        setOpen={setIsDetailOpen}
        teacher={selectedTeacher}
      />
      <TeacherEditModal
        open={isEditOpen}
        setOpen={setIsEditOpen}
        teacher={selectedTeacher}
        refetch={refetch}
      />
      <DeleteReasonModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={(reason: any) => {
          mutate({
            url: `teacher/${deleteTargetId}`,
            method: "DELETE",
            values: { reason },
            onSuccess: () => {
              toast.success("Arxivlandi");
              setIsDeleteModalOpen(false);
              refetch();
            },
          });
        }}
        isLoading={isPending}
      />
    </div>
  );
};

export default TeachersPage;
