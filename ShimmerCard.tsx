import { Link, useLocation } from "react-router";
import { Phone, User, Bell, Settings, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";

export function Header() {
  const location = useLocation();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // 老人模式和专业模式有独立的界面，不显示导航
  if (location.pathname === "/elderly" || location.pathname === "/professional") {
    return null;
  }

  return (
    <header className="backdrop-blur-xl bg-white/70 border-b border-white/30 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo - 靠左 */}
          <Link to="/home" className="flex items-center gap-3 group">
            <div className="size-11 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105">
              <Phone className="size-6" />
            </div>
            <div>
              <div className="font-bold text-xl text-gray-900 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                社区健康急救
              </div>
              <div className="text-xs text-gray-500">守护生命 健康同行</div>
            </div>
          </Link>

          {/* 用户信息 - 靠右 */}
          <div className="flex items-center gap-4">
            {/* 通知图标 */}
            <button className="relative p-2 hover:bg-white/50 rounded-xl transition-all group">
              <Bell className="size-5 text-gray-600 group-hover:text-teal-600" />
              <span className="absolute top-1 right-1 size-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>

            {/* 用户菜单 */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-3 px-4 py-2 hover:bg-white/50 rounded-xl transition-all group"
              >
                <div className="size-9 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                  张
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-sm font-medium text-gray-900">张三</div>
                  <div className="text-xs text-gray-500">普通居民</div>
                </div>
                <ChevronDown className={`size-4 text-gray-400 transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
              </button>

              {/* 下拉菜单 */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 backdrop-blur-xl bg-white/90 border border-white/30 rounded-2xl shadow-2xl overflow-hidden">
                  <Link
                    to="/profile"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-teal-50 transition-colors group"
                  >
                    <div className="size-8 bg-teal-100 rounded-lg flex items-center justify-center">
                      <User className="size-4 text-teal-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">个人中心</div>
                      <div className="text-xs text-gray-500">查看个人信息</div>
                    </div>
                  </Link>

                  <Link
                    to="/profile"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-teal-50 transition-colors group"
                  >
                    <div className="size-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Settings className="size-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">设置</div>
                      <div className="text-xs text-gray-500">账户与偏好设置</div>
                    </div>
                  </Link>

                  <div className="border-t border-gray-200"></div>

                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      window.location.href = '/';
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors group"
                  >
                    <div className="size-8 bg-red-100 rounded-lg flex items-center justify-center">
                      <LogOut className="size-4 text-red-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">退出登录</div>
                      <div className="text-xs text-gray-500">安全退出账户</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
