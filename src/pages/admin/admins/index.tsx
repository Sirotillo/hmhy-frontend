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
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import {
  Search,
  MoreHorizontal,
  ArrowUpDown,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useQueryHandler } from "../../../hooks/useQuery";
import { AdminAddModal } from "./components/AdminAddModal";
import { DeleteAdminDialog } from "./components/DeleteAdminDialog";
import { EditAdminModal } from "./components/EditAdminModal";
import { AdminDetailsModal } from "./components/AdminDetailModal";
import type { AdminType } from "../../../@types/admin.type";

const AdminsPage = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [adminDetails, setAdminDetails] = useState<any | null>(null);
  const [adminToEdit, setAdminToEdit] = useState<any | null>(null);
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "ASC" | "DESC";
  } | null>(null);
  const itemsPerPage = 10;

  const { data: meData } = useQueryHandler({
    pathname: "admin-me",
    url: "admin/me",
  });

  const { data, isLoading } = useQueryHandler({
    pathname: "admin-list-all",
    url: "admin",
  });

  const isSuperAdmin = meData?.data?.data?.role === "SUPER_ADMIN";
  const rawAdmins = data?.data?.data || [];

  const processedAdmins = useMemo(() => {
    let result = rawAdmins.filter((admin: any) => !admin.isDelete);

    if (search) {
      const query = search.toLowerCase();
      result = result.filter(
        (admin: AdminType) =>
          admin.username?.toLowerCase().includes(query) ||
          admin.phoneNumber?.includes(query) ||
          admin.role?.toLowerCase().includes(query)
      );
    }

    if (sortConfig) {
      result.sort((a: AdminType, b: AdminType) => {
        const key = sortConfig.key as keyof AdminType;
        const aValue = a[key];
        const bValue = b[key];

        if (aValue === undefined || bValue === undefined) return 0;
        if (aValue < bValue) return sortConfig.direction === "ASC" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "ASC" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [rawAdmins, search, sortConfig]);

  const totalPages = Math.ceil(processedAdmins.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAdmins = processedAdmins.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev?.key === key && prev.direction === "ASC" ? "DESC" : "ASC",
    }));
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Adminlar
          </h1>
          <p className="text-muted-foreground mt-1">
            Barcha adminlar ro'yxati va ularni boshqarish.
          </p>
        </div>
        {isSuperAdmin && <AdminAddModal />}
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Username, telefon yoki rol bo'yicha qidirish..."
            className="pl-10 border-none bg-transparent focus-visible:ring-0 shadow-none"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="flex gap-2">
          {[
            { label: "Username", key: "username" },
            { label: "Yaratilgan", key: "createdAt" },
          ].map((item) => (
            <Button
              key={item.key}
              variant="ghost"
              size="sm"
              onClick={() => handleSort(item.key)}
              className={`gap-2 rounded-lg ${
                sortConfig?.key === item.key ? "bg-gray-100 font-bold" : ""
              }`}
            >
              {item.label} <ArrowUpDown className="w-3 h-3" />
            </Button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="font-bold py-4">Username</TableHead>
              <TableHead className="font-bold">Rol</TableHead>
              <TableHead className="font-bold">Telefon</TableHead>
              <TableHead className="font-bold">Holat</TableHead>
              <TableHead className="text-right font-bold px-6">
                Amallar
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-40 text-center text-gray-400"
                >
                  Ma'lumotlar yuklanmoqda...
                </TableCell>
              </TableRow>
            ) : paginatedAdmins.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-40 text-center text-gray-400"
                >
                  Hech qanday admin topilmadi.
                </TableCell>
              </TableRow>
            ) : (
              paginatedAdmins.map((admin: any) => (
                <TableRow
                  key={admin.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <TableCell className="font-medium py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-600 flex items-center justify-center font-bold text-xs uppercase">
                        {admin.username?.charAt(0)}
                      </div>
                      {admin.username}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        admin.role === "SUPER_ADMIN" ? "default" : "secondary"
                      }
                      className="rounded-lg px-2"
                    >
                      <ShieldCheck className="w-3 h-3 mr-1" /> {admin.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-500 font-medium text-sm">
                    {admin.phoneNumber || "—"}
                  </TableCell>
                  <TableCell>
                    <div
                      className={`text-xs font-bold px-2 py-1 rounded-full w-fit ${
                        admin.isActive
                          ? "bg-green-50 text-green-600"
                          : "bg-zinc-50 text-zinc-400"
                      }`}
                    >
                      {admin.isActive ? "Faol" : "Nofaol"}
                    </div>
                  </TableCell>
                  <TableCell className="text-right px-6">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 rounded-lg text-zinc-500 hover:text-blue-600"
                        onClick={() => setAdminDetails(admin)}
                      >
                        More
                      </Button>

                      {isSuperAdmin && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              className="h-8 w-8 p-0 hover:bg-gray-100 rounded-full"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="rounded-xl p-1"
                          >
                            <DropdownMenuLabel className="text-xs text-gray-400">
                              Boshqarish
                            </DropdownMenuLabel>
                            <DropdownMenuItem
                              className="rounded-lg cursor-pointer"
                              onSelect={() => setAdminToEdit(admin)}
                            >
                              Tahrirlash
                            </DropdownMenuItem>
                            <DeleteAdminDialog
                              adminId={admin.id}
                              username={admin.username}
                            />
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between pt-2">
        <p className="text-sm text-gray-500 font-medium">
          Jami:{" "}
          <span className="text-gray-900">
            {processedAdmins.length} ta admin
          </span>
        </p>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            className="rounded-lg"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={16} />
          </Button>
          <div className="text-sm font-bold bg-gray-50 px-3 py-1 rounded-md border text-gray-700">
            {currentPage} / {totalPages || 1}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-lg"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>

      <EditAdminModal
        admin={adminToEdit}
        open={!!adminToEdit}
        onOpenChange={(open) => !open && setAdminToEdit(null)}
      />
      <AdminDetailsModal
        admin={adminDetails}
        open={!!adminDetails}
        onOpenChange={(open) => !open && setAdminDetails(null)}
      />
    </div>
  );
};

export default AdminsPage;