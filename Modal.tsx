import { Link, useLocation } from "react-router";
import { Phone, Mail, MapPin, Heart } from "lucide-react";

export function Footer() {
  const location = useLocation();

  // 老人模式和专业模式不显示Footer
  if (location.pathname === "/elderly" || location.pathname === "/professional") {
    return null;
  }

  return (
    <footer className="backdrop-blur-xl bg-gradient-to-r from-teal-900 to-cyan-900 text-gray-300 border-t border-white/10">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Phone className="size-5 text-teal-400" />
              紧急联系
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 p-3 backdrop-blur-sm bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                <div className="size-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <Phone className="size-5 text-red-400" />
                </div>
                <div>
                  <div className="font-medium text-white">急救热线：120</div>
                  <div className="text-xs">24小时紧急救援</div>
                </div>
              </li>
              <li className="flex items-center gap-3 p-3 backdrop-blur-sm bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                <div className="size-10 bg-teal-500/20 rounded-lg flex items-center justify-center">
                  <Phone className="size-5 text-teal-400" />
                </div>
                <div>
                  <div className="font-medium text-white">社区服务：400-800-1234</div>
                  <div className="text-xs">工作日 8:00-18:00</div>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Heart className="size-5 text-teal-400" />
              快速链接
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link 
                  to="/emergency" 
                  className="block p-2 hover:bg-white/10 rounded-lg hover:text-teal-400 transition-all"
                >
                  紧急呼救
                </Link>
              </li>
              <li>
                <Link 
                  to="/education" 
                  className="block p-2 hover:bg-white/10 rounded-lg hover:text-teal-400 transition-all"
                >
                  健康科普
                </Link>
              </li>
              <li>
                <Link 
                  to="/volunteer" 
                  className="block p-2 hover:bg-white/10 rounded-lg hover:text-teal-400 transition-all"
                >
                  志愿服务
                </Link>
              </li>
              <li>
                <Link 
                  to="/health-monitor" 
                  className="block p-2 hover:bg-white/10 rounded-lg hover:text-teal-400 transition-all"
                >
                  健康监测
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <MapPin className="size-5 text-teal-400" />
              关于我们
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 p-3 backdrop-blur-sm bg-white/5 rounded-xl">
                <MapPin className="size-4 mt-0.5 flex-shrink-0 text-teal-400" />
                <span>北京市朝阳区社区健康服务中心</span>
              </li>
              <li className="flex items-start gap-3 p-3 backdrop-blur-sm bg-white/5 rounded-xl">
                <Mail className="size-4 mt-0.5 flex-shrink-0 text-teal-400" />
                <span>health@community.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center text-sm">
          <p className="flex items-center justify-center gap-2">
            © 2026 社区健康急救服务系统 
            <span className="text-teal-400">|</span> 
            <span className="flex items-center gap-1">
              守护生命 <Heart className="size-4 text-red-400 animate-pulse" /> 健康同行
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
