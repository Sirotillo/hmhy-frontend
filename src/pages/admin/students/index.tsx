import { useState, useMemo } from "react";
import {
  Search,
  MoreHorizontal,
  UserX,
  UserCheck,
  Trash2,
  Edit,
  Eye,
  Users,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import { useQueryHandler } from "../../../hooks/useQuery";
import { useMutationHandler } from "../../../hooks/useMutation";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../../components/ui/alert-dialog";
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
import StudentDetailModal from "./components/StudentDetailModal";
import StudentEditModal from "./components/StudentEditModal";
import { StatCard } from "./components/StatCard";
import { BlockStudentModal } from "./components/BlockModal";

const Students = () => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    null
  );
  const [currentPage] = useState(1);
  const itemsPerPage = 10;

  const {
    data: apiResponse,
    isLoading,
    refetch,
  } = useQueryHandler({
    pathname: "students-list",
    url: "students?includeBlocked=true", 
  });

  const { mutate } = useMutationHandler();

  const rawStudents = useMemo(() => {
    return apiResponse?.data?.data || apiResponse?.data || [];
  }, [apiResponse]);

  const stats = useMemo(() => {
    return {
      total: rawStudents.length,
      active: rawStudents.filter((s: any) => !s.isBlocked).length,
      blocked: rawStudents.filter((s: any) => s.isBlocked).length,
    };
  }, [rawStudents]);

  const filteredStudents = useMemo(() => {
    let result = [...rawStudents];

    if (search.trim()) {
      const s = search.toLowerCase();
      result = result.filter(
        (st) =>
          st.firstName?.toLowerCase().includes(s) ||
          st.lastName?.toLowerCase().includes(s) ||
          st.phoneNumber?.includes(s) ||
          st.tgUsername?.toLowerCase().includes(s)
      );
    }

    if (filterStatus !== "all") {
      const target = filterStatus === "blocked";
      result = result.filter((st) => st.isBlocked === target);
    }

    return result.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [rawStudents, search, filterStatus]);

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleUnblock = (id: string) => {
    mutate({
      url: `students/unblock/${id}`,
      method: "POST",
      onSuccess: () => {
        toast.success("Talaba blokdan chiqarildi");
        refetch();
      },
    });
  };

  const confirmDelete = () => {
    if (!selectedStudentId) return;
    mutate({
      url: `students/${selectedStudentId}`,
      method: "DELETE",
      onSuccess: () => {
        toast.success("Talaba muvaffaqiyatli o'chirildi");
        setIsDeleteModalOpen(false);
        refetch();
      },
      onError: (err: any) => {
        toast.error(err?.response?.data?.message || "O'chirishda xatolik");
      },
    });
  };

  return (
    <div className="p-8 space-y-6 bg-[#f8f9fa] min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Jami Studentlar"
          value={stats.total}
          icon={<Users className="text-blue-600" />}
          color="bg-blue-50"
        />
        <StatCard
          title="Active"
          value={stats.active}
          icon={<ShieldCheck className="text-green-600" />}
          color="bg-green-50"
        />
        <StatCard
          title="Bloklangan"
          value={stats.blocked}
          icon={<ShieldAlert className="text-red-600" />}
          color="bg-red-50"
        />
      </div>

      <div className="bg-white p-5 rounded-2xl border shadow-sm flex flex-wrap gap-4 items-center">
        <div className="relative flex-1 min-w-75">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            size={18}
          />
          <Input
            placeholder="Qidirish..."
            className="pl-10 rounded-xl border-zinc-200"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select onValueChange={setFilterStatus} value={filterStatus}>
          <SelectTrigger className="w-44 rounded-xl">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Barcha Statuslar</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="blocked">Blocked</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-zinc-50/50">
              <TableHead>Talaba</TableHead>
              <TableHead>Aloqa</TableHead>
              <TableHead>Telegram</TableHead>
              <TableHead>Sana</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amallar</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-20">
                  Yuklanmoqda...
                </TableCell>
              </TableRow>
            ) : (
              paginatedStudents.map((st: any) => (
                <TableRow key={st.id} className="hover:bg-zinc-50/30">
                  <TableCell className="font-semibold">
                    {st.firstName} {st.lastName}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{st.phoneNumber}</div>
                    <div className="text-xs text-zinc-400">{st.email}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">@{st.tgUsername}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-zinc-500">
                    {new Date(st.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        !st.isBlocked
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }
                    >
                      {!st.isBlocked ? "ACTIVE" : "BLOCKED"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal size={18} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-44 rounded-xl"
                      >
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedStudentId(st.id);
                            setIsDetailOpen(true);
                          }}
                        >
                          <Eye size={16} className="mr-2" /> Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedStudentId(st.id);
                            setIsEditOpen(true);
                          }}
                        >
                          <Edit size={16} className="mr-2" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedStudentId(st.id);
                            st.isBlocked
                              ? handleUnblock(st.id)
                              : setIsBlockModalOpen(true);
                          }}
                          className={
                            st.isBlocked ? "text-green-600" : "text-orange-600"
                          }
                        >
                          {st.isBlocked ? (
                            <>
                              <UserCheck size={16} className="mr-2" /> Unblock
                            </>
                          ) : (
                            <>
                              <UserX size={16} className="mr-2" /> Block
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600 focus:bg-red-50"
                          onClick={() => {
                            setSelectedStudentId(st.id);
                            setIsDeleteModalOpen(true);
                          }}
                        >
                          <Trash2 size={16} className="mr-2" /> Delete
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

      <StudentDetailModal
        open={isDetailOpen}
        setOpen={setIsDetailOpen}
        studentId={selectedStudentId}
      />

      {isEditOpen && (
        <StudentEditModal
          open={isEditOpen}
          setOpen={setIsEditOpen}
          studentId={selectedStudentId}
          refetch={refetch}
        />
      )}

      <BlockStudentModal
        open={isBlockModalOpen}
        setOpen={setIsBlockModalOpen}
        studentId={selectedStudentId}
        refetch={refetch}
      />

      <AlertDialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <AlertDialogContent className="rounded-2xl max-w-100">
          <AlertDialogHeader className="items-center text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-2">
              <Trash2 className="text-red-600" size={24} />
            </div>
            <AlertDialogTitle>O'chirishni tasdiqlaysizmi?</AlertDialogTitle>
            <AlertDialogDescription>
              Ushbu talaba tizimdan butunlay o'chiriladi.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center gap-2">
            <AlertDialogCancel className="flex-1 rounded-xl">
              Bekor qilish
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="flex-1 rounded-xl bg-red-600 hover:bg-red-700"
            >
              O'chirish
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Students;
