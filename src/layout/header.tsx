import { SidebarTrigger } from "../components/ui/sidebar";
import { User, LogOut } from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import axios from "axios";

const Header = () => {
  const navigate = useNavigate();

  const role = localStorage.getItem("role")?.toUpperCase();
  const userName = localStorage.getItem("fullName") || "Foydalanuvchi";
  const isAdmin = role === "ADMIN" || role === "SUPER_ADMIN";

  const handleLogout = useCallback(async () => {
    try {
      const logoutUrl = isAdmin ? "/auth/admin/logout" : "/auth/teacher/logout";
      await axios.post(logoutUrl);
    } catch (error) {
      console.error(error);
    } finally {
      localStorage.clear();
      navigate(isAdmin ? "/admin/login" : "/teacher/login", { replace: true });
    }
  }, [navigate, isAdmin]);

  const handleProfileClick = () => {
    navigate(isAdmin ? "/admin/profile" : "/teacher/profile");
  };

  return (
    <header className="flex w-full h-16 items-center justify-between border-b border-slate-800 bg-[#1a232e] px-6 text-white select-none">
      <div className="flex items-center gap-6">
        <SidebarTrigger className="text-slate-400 hover:text-slate-200 hover:bg-slate-800/50" />
        <h1 className="text-xl font-bold tracking-tight">
          {isAdmin ? "Admin Panel" : "O'qituvchi Paneli"}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div
          onClick={handleProfileClick}
          className="flex items-center gap-3 px-4 py-2.5 h-12 rounded-xl cursor-pointer group transition-all hover:bg-[#2d3a4b]"
        >
          <User className="h-6 w-6 text-slate-400" />

          <div className="flex flex-col items-start leading-tight">
            <span className="text-[14px] font-semibold text-slate-200">
              {userName}
            </span>
          </div>

          <div className="bg-[#00d1b2] text-[10px] font-bold px-2 py-0.5 rounded text-white uppercase shadow-sm">
            {role || "USER"}
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          className="text-slate-400 hover:text-red-400 hover:bg-red-400/10"
        >
          <LogOut className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
};

export default Header;