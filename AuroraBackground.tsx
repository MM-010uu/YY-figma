import { Outlet, useLocation } from "react-router";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function Layout() {
  const location = useLocation();
  
  // 老人模式和专业模式有独立的界面
  const isSpecialMode = location.pathname === "/elderly" || location.pathname === "/professional";
  // 首页、身份选择、登录页面使用上下布局
  const isAuthPage = location.pathname === "/" || location.pathname === "/role-select";
  
  if (isSpecialMode) {
    // 特殊模式：全屏无导航
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <Outlet />
      </div>
    );
  }
  
  if (isAuthPage) {
    // 认证页面：上下布局
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
        <Outlet />
      </div>
    );
  }

  // 普通页面：侧边栏+上下布局
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-64">
          <Outlet />
        </main>
      </div>
    </div>
  );
}