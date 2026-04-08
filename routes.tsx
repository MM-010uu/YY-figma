import { Link, useLocation } from "react-router";
import { 
  Phone, 
  Home, 
  GraduationCap, 
  Users, 
  Activity, 
  MapPin, 
  User,
  AlertTriangle,
  LogOut
} from "lucide-react";
import { GlowButton } from "./GlowButton";

export function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: "/home", label: "首页", icon: Home },
    { path: "/education", label: "健康科普", icon: GraduationCap },
    { path: "/volunteer", label: "志愿服务", icon: Users },
    { path: "/health-monitor", label: "健康监测", icon: Activity },
    { path: "/map", label: "设施地图", icon: MapPin },
    { path: "/profile", label: "个人中心", icon: User },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 backdrop-blur-xl bg-white/70 border-r border-white/30 shadow-2xl z-40">
      <div className="flex flex-col h-full p-4">
        {/* Emergency Button */}
        <div className="mb-4">
          <GlowButton
            variant="danger"
            fullWidth
            onClick={() => window.location.href = '/emergency'}
            className="group"
          >
            <AlertTriangle className="size-5 animate-pulse" />
            <span className="font-bold">一键呼救</span>
          </GlowButton>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  relative flex items-center gap-3 px-4 py-3.5 rounded-xl 
                  transition-all duration-300 group overflow-hidden
                  ${active
                    ? "bg-gradient-to-r from-teal-500 to-cyan-600 text-white shadow-lg"
                    : "text-gray-700 hover:bg-white/50"
                  }
                `}
              >
                {/* 光束边框效果 */}
                {!active && (
                  <span 
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      boxShadow: "inset 0 0 0 1px rgba(20, 184, 166, 0.4)"
                    }}
                  ></span>
                )}
                
                <Icon className={`size-5 relative z-10 ${active ? "animate-pulse" : ""}`} />
                <span className="font-medium relative z-10">{item.label}</span>
                
                {/* 悬停光晕 */}
                {!active && (
                  <span 
                    className="absolute inset-0 -z-10 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 bg-teal-400"
                  ></span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="pt-4 border-t border-white/20">
          <button
            onClick={() => window.location.href = '/'}
            className="
              relative flex items-center gap-3 px-4 py-3 w-full 
              text-gray-700 hover:bg-white/50 rounded-xl 
              transition-all duration-300 group overflow-hidden
            "
          >
            {/* 光束边框效果 */}
            <span 
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                boxShadow: "inset 0 0 0 1px rgba(239, 68, 68, 0.4)"
              }}
            ></span>
            
            <LogOut className="size-5 relative z-10" />
            <span className="font-medium relative z-10">退出登录</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
