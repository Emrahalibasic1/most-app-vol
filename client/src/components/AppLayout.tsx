import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import ToastProvider from "./toast/ToastProvider";
import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <ToastProvider>
      <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Sidebar />
        <main className="flex min-w-0 flex-1 flex-col">
          <TopBar />
          <Outlet />
        </main>
      </div>
    </ToastProvider>
  );
}

export default AppLayout;