import { useNavigate } from "react-router";
import { Users, User, Stethoscope, ArrowRight, Check, Info } from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";
import { GlowButton, GlowCard } from "../components/GlowButton";

export function RoleSelection() {
  const navigate = useNavigate();

  const roles = [
    {
      id: "elderly",
      title: "老人模式",
      icon: Users,
      description: "超大字体、简化操作",
      features: ["一键呼救", "大号按钮", "语音提示", "简单界面"],
      color: "from-orange-500 to-amber-600",
      glowColor: "rgba(249, 115, 22, 0.3)",
      path: "/elderly",
    },
    {
      id: "resident",
      title: "普通居民",
      icon: User,
      description: "急救指南、设施定位",
      features: ["急救知识", "设施地图", "健康档案", "在线咨询"],
      color: "from-teal-500 to-cyan-600",
      glowColor: "rgba(20, 184, 166, 0.3)",
      path: "/home",
    },
    {
      id: "professional",
      title: "专业人员",
      icon: Stethoscope,
      description: "快速调度、信息管理",
      features: ["实时调度", "患者管理", "资源监控", "数据分析"],
      color: "from-purple-500 to-pink-600",
      glowColor: "rgba(168, 85, 247, 0.3)",
      path: "/professional",
    },
  ];

  const handleRoleSelect = (path: string) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-6xl space-y-8">
        {/* Header */}
        <AnimatedSection animation="blur">
          <GlowCard className="backdrop-blur-xl bg-white/40 border border-white/20 p-8 shadow-2xl text-center" glowColor="rgba(20, 184, 166, 0.3)">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
              选择您的身份
            </h1>
            <p className="text-xl text-gray-600">
              我们为不同人群提供专属优化的界面和功能
            </p>
          </GlowCard>
        </AnimatedSection>

        {/* Role Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <StaggerItem key={role.id} animation="scale">
                <GlowCard
                  className="backdrop-blur-xl bg-white/40 border border-white/20 p-8 cursor-pointer group"
                  glowColor={role.glowColor}
                  onClick={() => handleRoleSelect(role.path)}
                >
                  {/* Icon */}
                  <div className={`size-20 bg-gradient-to-br ${role.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="size-10 text-white" />
                  </div>

                  {/* Title */}
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">
                    {role.title}
                  </h2>
                  <p className="text-gray-600 mb-6">{role.description}</p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {role.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-gray-700"
                      >
                        <div className="size-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="size-3 text-green-600" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Button */}
                  <GlowButton
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    <span>进入系统</span>
                    <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                  </GlowButton>
                </GlowCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Tips */}
        <AnimatedSection animation="slideUp" delay={0.3}>
          <GlowCard className="backdrop-blur-xl bg-white/40 border border-white/20 p-6 shadow-xl" glowColor="rgba(59, 130, 246, 0.3)">
            <div className="flex items-start gap-4">
              <div className="size-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Info className="size-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 mb-3">温馨提示</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li className="flex items-start gap-2">
                    <Check className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>选择适合您的身份模式，以获得最佳使用体验</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>所有模式都可以访问紧急呼救功能</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>您可以随时在设置中切换不同的模式</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>专业人员模式需要经过身份验证</span>
                  </li>
                </ul>
              </div>
            </div>
          </GlowCard>
        </AnimatedSection>

        {/* Back Link */}
        <AnimatedSection animation="fade" delay={0.4}>
          <div className="text-center">
            <button
              onClick={() => navigate("/")}
              className="text-gray-600 hover:text-teal-600 text-sm font-medium transition-colors"
            >
              ← 返回登录
            </button>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
