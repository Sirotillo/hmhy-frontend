import { SidebarProvider } from "../components/ui/sidebar";
import { SidebarLayout } from "./sidebar-layout";
import Header from "./header";
import { Outlet } from "react-router-dom";
import { SidebarAdminLayout } from "./sidebar-admin-layout";

const MainLayout = ({ role }: any) => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        {role === "admin" ? <SidebarLayout /> : <SidebarAdminLayout />}

        <div className="flex flex-1 flex-col overflow-hidden">
          <Header />

          <main className="flex-1 overflow-y-auto p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default MainLayout;
