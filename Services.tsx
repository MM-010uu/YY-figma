import { useState } from "react";
import { useNavigate } from "react-router";
import { Mail, Lock, Phone, Eye, EyeOff, AlertCircle } from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";
import { GlowButton, GlowCard } from "../components/GlowButton";

export function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone");
  const [formData, setFormData] = useState({
    phone: "",
    email: "",
    password: "",
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // 模拟登录成功后跳转到身份选择页面
    navigate("/role-select");
  };

  const handleQuickAccess = () => {
    // 快速访问，跳过登录直接进入首页
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-md space-y-6">
        {/* 紧急快速访问 */}
        <AnimatedSection animation="blur">
          <GlowCard className="backdrop-blur-xl bg-gradient-to-r from-red-500/20 to-rose-600/20 border border-red-300/30 p-6" glowColor="rgba(239, 68, 68, 0.4)">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-full flex items-center justify-center animate-pulse">
                  <AlertCircle className="size-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">紧急求助？</div>
                  <div className="text-sm text-gray-600">无需登录直接访问</div>
                </div>
              </div>
              <GlowButton variant="danger" onClick={handleQuickAccess}>
                快速访问
              </GlowButton>
            </div>
          </GlowCard>
        </AnimatedSection>

        {/* 登录卡片 */}
        <AnimatedSection animation="slideUp" delay={0.1}>
          <GlowCard className="backdrop-blur-xl bg-white/40 border border-white/20 p-8 shadow-2xl" glowColor="rgba(20, 184, 166, 0.3)">
            {/* Logo and Title */}
            <div className="text-center mb-8">
              <div className="size-20 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Phone className="size-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                社区健康急救
              </h1>
              <p className="text-gray-600">登录您的账户以获取完整服务</p>
            </div>

            {/* Login Method Toggle */}
            <div className="flex gap-2 mb-6 p-1 backdrop-blur-md bg-white/50 rounded-xl">
              <button
                onClick={() => setLoginMethod("phone")}
                className={`flex-1 py-2.5 rounded-lg font-medium transition-all ${
                  loginMethod === "phone"
                    ? "bg-gradient-to-r from-teal-500 to-cyan-600 text-white shadow-lg"
                    : "text-gray-700 hover:bg-white/50"
                }`}
              >
                手机号登录
              </button>
              <button
                onClick={() => setLoginMethod("email")}
                className={`flex-1 py-2.5 rounded-lg font-medium transition-all ${
                  loginMethod === "email"
                    ? "bg-gradient-to-r from-teal-500 to-cyan-600 text-white shadow-lg"
                    : "text-gray-700 hover:bg-white/50"
                }`}
              >
                邮箱登录
              </button>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              {loginMethod === "phone" ? (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    手机号
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="请输入手机号"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full pl-11 pr-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/30 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    邮箱地址
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <input
                      type="email"
                      placeholder="请输入邮箱地址"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full pl-11 pr-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/30 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  密码
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="请输入密码"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className="w-full pl-11 pr-11 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/30 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="size-5" />
                    ) : (
                      <Eye className="size-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                  />
                  记住我
                </label>
                <a href="#" className="text-teal-600 hover:text-teal-700 font-medium">
                  忘记密码？
                </a>
              </div>

              <GlowButton variant="primary" type="submit" size="lg" className="w-full">
                登录
              </GlowButton>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white/40 backdrop-blur-sm text-gray-500">或</span>
              </div>
            </div>

            {/* Quick Login */}
            <StaggerContainer className="space-y-3">
              <StaggerItem animation="slideUp">
                <GlowButton variant="secondary" className="w-full">
                  验证码登录
                </GlowButton>
              </StaggerItem>
              <StaggerItem animation="slideUp">
                <GlowButton variant="secondary" className="w-full" onClick={handleQuickAccess}>
                  游客访问
                </GlowButton>
              </StaggerItem>
            </StaggerContainer>

            {/* Register Link */}
            <div className="mt-6 text-center text-gray-600 text-sm">
              还没有账户？
              <a href="#" className="text-teal-600 font-medium hover:text-teal-700 ml-1">
                立即注册
              </a>
            </div>
          </GlowCard>
        </AnimatedSection>

        {/* Footer */}
        <AnimatedSection animation="fade" delay={0.2}>
          <div className="text-center text-gray-600 text-sm space-y-1">
            <p>© 2026 社区健康急救服务系统</p>
            <p className="text-teal-600 font-medium">守护生命 健康同行</p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
