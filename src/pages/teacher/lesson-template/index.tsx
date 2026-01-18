import { useState, useMemo } from "react";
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
  Search,
  MoreHorizontal,
  Layers,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { TemplateAddModal } from "./components/TemplateAddModal";
import { DeleteTemplateDialog } from "./components/DeleteTemplateDialog";
import { EditTemplateModal } from "./components/EditTemplateModal";
import { useQueryHandler } from "../../../hooks/useQuery";
import { useMutationHandler } from "../../../hooks/useMutation";
import { toast } from "sonner";

export const LessonTemplate = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [templateToEdit, setTemplateToEdit] = useState<any | null>(null);
  const itemsPerPage = 10;

  const { data: userData } = useQueryHandler({
    pathname: "teacher-me",
    url: "teacher/me",
  });

  const { data, isLoading, refetch } = useQueryHandler({
    pathname: "lesson-templates-list",
    url: "lesson-template",
  });

  const { mutate: applyTemplate } = useMutationHandler();

  const teacherId = userData?.data?.data?.data?.id;
  const rawTemplates = data?.data?.data || [];
  console.log(teacherId);
  console.log(rawTemplates);

  const processedTemplates = useMemo(() => {
    let result = rawTemplates.filter((item: any) => !item.isDelete);
    if (search) {
      const query = search.toLowerCase();
      result = result.filter((item: any) =>
        item.name?.toLowerCase().includes(query),
      );
    }
    return result;
  }, [rawTemplates, search]);

  const totalPages = Math.ceil(processedTemplates.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTemplates = processedTemplates.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleApply = (item: any) => {
    applyTemplate({
      url: `lesson-template/templates/${item.id}/apply`,
      method: "POST",
      values: {
        name: item.name,
        teacher:
          typeof item.teacher === "object" ? item.teacher.id : item.teacher,
        timeSlot: item.timeSlot,
      },
      onSuccess: () => {
        refetch();
        toast.success("Shablon muvaffaqiyatli qo'llanildi!");
      },
      onError: (err: any) => {
        console.error("Xatolik:", err.response?.data);
        toast.error("Xatolik:", err.response?.data);
      },
    });
  };
  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Dars Shablonlari
          </h1>
          <p className="text-muted-foreground mt-1">
            O'qituvchi dars shablonlarini boshqarish.
          </p>
        </div>
        <TemplateAddModal teacherId={teacherId} onSuccess={refetch} />
      </div>

      <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex items-center px-4">
        <Search className="w-4 h-4 text-gray-400 mr-2" />
        <Input
          placeholder="Qidirish..."
          className="border-none bg-transparent focus-visible:ring-0 shadow-none w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="font-bold py-4">Shablon Nomi</TableHead>
              <TableHead className="font-bold">Holat</TableHead>
              <TableHead className="font-bold">Sana</TableHead>
              <TableHead className="text-right font-bold px-6">
                Amallar
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} className="h-40 text-center">
                  Yuklanmoqda...
                </TableCell>
              </TableRow>
            ) : paginatedTemplates.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-40 text-center">
                  Topilmadi.
                </TableCell>
              </TableRow>
            ) : (
              paginatedTemplates.map((item: any) => (
                <TableRow key={item.id} className="hover:bg-gray-50/50">
                  <TableCell className="font-medium py-4">
                    <div className="flex items-center gap-3">
                      <Layers className="w-5 h-5 text-green-500" />
                      {item.name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.isActive ? "default" : "secondary"}>
                      {item.isActive ? "Faol" : "Nofaol"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-500 text-sm">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right px-6">
                    <div className="flex justify-end gap-2">
                      <Button onClick={() => handleApply(item)}>
                        Qo'llash
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl">
                          <DropdownMenuItem
                            onClick={() => setTemplateToEdit(item)}
                          >
                            Tahrirlash
                          </DropdownMenuItem>
                          <DeleteTemplateDialog
                            id={item.id}
                            name={item.name}
                            onSuccess={refetch}
                          />
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Jami: {processedTemplates.length}
        </p>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={16} />
          </Button>
          <div className="text-sm font-bold">
            {currentPage} / {totalPages || 1}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>

      <EditTemplateModal
        teacherId={teacherId}
        template={templateToEdit}
        open={!!templateToEdit}
        onOpenChange={(open: boolean) => !open && setTemplateToEdit(null)}
        onSuccess={refetch}
      />
    </div>
  );
};
