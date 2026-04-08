import { Link } from "react-router";
import { Phone, Home, ArrowLeft, Heart, MapPin, BookOpen, Activity, AlertCircle, Clock, User } from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";
import { GlowButton, GlowCard } from "../components/GlowButton";
import { AuroraBackground } from "../components/AuroraBackground";
import { ShimmerCard } from "../components/ShimmerCard";

export function ElderlyMode() {
  const handleEmergencyCall = () => {
    if (window.confirm("确认拨打120急救电话吗？")) {
      window.location.href = 'tel:120';
    }
  };

  const quickActions = [
    { to: "/home", icon: Home, label: "返回首页", color: "from-blue-500 to-indigo-600", glowColor: "rgba(59, 130, 246, 0.3)" },
    { to: "/elderly/map", icon: MapPin, label: "查找医院", color: "from-green-500 to-emerald-600", glowColor: "rgba(34, 197, 94, 0.3)" },
    { to: "/elderly/first-aid", icon: BookOpen, label: "急救指南", color: "from-purple-500 to-pink-600", glowColor: "rgba(168, 85, 247, 0.3)" },
    { to: "/elderly/health", icon: Activity, label: "健康检测", color: "from-teal-500 to-cyan-600", glowColor: "rgba(20, 184, 166, 0.3)" },
  ];

  const emergencyContacts = [
    { number: "120", label: "急救电话", color: "from-red-500 to-rose-600", bgColor: "bg-red-50" },
    { number: "110", label: "报警电话", color: "from-blue-500 to-indigo-600", bgColor: "bg-blue-50" },
    { number: "119", label: "火警电话", color: "from-orange-500 to-amber-600", bgColor: "bg-orange-50" },
    { number: "400-800-1234", label: "社区服务", color: "from-green-500 to-emerald-600", bgColor: "bg-green-50" },
  ];

  const tips = [
    "如果感到不适，请立即按紧急呼救按钮",
    "说话时请慢慢说清楚您的位置和情况",
    "保持电话畅通，等待救护人员到达",
    "如有需要，可以请邻居或家人帮助",
  ];

  return (
    <AuroraBackground>
      <div className="min-h-screen">
        {/* Header */}
        <header className="backdrop-blur-xl bg-white/40 border-b border-white/20 shadow-lg sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link to="/role-select">
                <GlowButton variant="secondary" size="md">
                  <ArrowLeft className="size-5" />
                  <span className="text-lg">返回</span>
                </GlowButton>
              </Link>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                老人关怀模式
              </h1>
              <div className="w-32"></div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8 max-w-6xl">
          <div className="space-y-6">
            {/* Emergency Call Button */}
            <AnimatedSection animation="blur">
              <GlowCard 
                className="backdrop-blur-xl bg-gradient-to-br from-red-500/20 to-rose-600/20 border-2 border-red-300/50 p-8 cursor-pointer"
                glowColor="rgba(239, 68, 68, 0.5)"
                onClick={handleEmergencyCall}
              >
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
                  <div className="size-24 bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl flex items-center justify-center animate-pulse shadow-2xl">
                    <Phone className="size-14 text-white" />
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-red-700 mb-2">紧急呼救</div>
                    <div className="text-2xl text-gray-700">点击拨打 120 急救电话</div>
                  </div>
                </div>
              </GlowCard>
            </AnimatedSection>

            {/* Quick Actions */}
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <StaggerItem key={index} animation="scale">
                    <Link to={action.to}>
                      <GlowCard 
                        className="backdrop-blur-xl bg-white/40 border border-white/20 p-6 text-center"
                        glowColor={action.glowColor}
                      >
                        <div className={`size-16 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                          <Icon className="size-9 text-white" />
                        </div>
                        <div className="text-xl font-bold text-gray-900">{action.label}</div>
                      </GlowCard>
                    </Link>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Two Column Layout */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Emergency Contacts */}
              <div className="md:col-span-2">
                <AnimatedSection animation="slideRight" delay={0.1}>
                  <GlowCard className="backdrop-blur-xl bg-white/40 border border-white/20 p-6" glowColor="rgba(20, 184, 166, 0.3)">
                    <h2 className="text-2xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                      <Phone className="size-7 text-teal-600" />
                      常用电话
                    </h2>
                    <StaggerContainer className="space-y-3">
                      {emergencyContacts.map((contact, index) => (
                        <StaggerItem key={index} animation="slideUp">
                          <a href={`tel:${contact.number.replace(/[^0-9]/g, '')}`}>
                            <GlowCard className={`${contact.bgColor} p-5 group`} glowColor="rgba(20, 184, 166, 0.3)">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                  <div className={`size-14 bg-gradient-to-br ${contact.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                                    <Phone className="size-7 text-white" />
                                  </div>
                                  <div>
                                    <div className="text-lg font-medium text-gray-700">{contact.label}</div>
                                    <div className={`text-2xl font-bold bg-gradient-to-r ${contact.color} bg-clip-text text-transparent`}>
                                      {contact.number}
                                    </div>
                                  </div>
                                </div>
                                <div className="text-3xl text-gray-400 group-hover:translate-x-1 transition-transform">→</div>
                              </div>
                            </GlowCard>
                          </a>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </GlowCard>
                </AnimatedSection>
              </div>

              {/* Tips */}
              <div>
                <AnimatedSection animation="slideLeft" delay={0.1}>
                  <GlowCard className="backdrop-blur-xl bg-white/40 border border-white/20 p-6 h-full" glowColor="rgba(59, 130, 246, 0.3)">
                    <h3 className="text-2xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                      <Heart className="size-7 text-blue-600" />
                      温馨提示
                    </h3>
                    <StaggerContainer className="space-y-3">
                      {tips.map((tip, index) => (
                        <StaggerItem key={index} animation="fade">
                          <div className="flex items-start gap-3">
                            <div className="size-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs font-bold">{index + 1}</span>
                            </div>
                            <p className="text-base text-gray-700 leading-relaxed">{tip}</p>
                          </div>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </GlowCard>
                </AnimatedSection>
              </div>
            </div>

            {/* Additional Info Cards */}
            <StaggerContainer className="grid md:grid-cols-3 gap-4">
              <StaggerItem animation="slideUp">
                <GlowCard className="backdrop-blur-xl bg-blue-500/10 border border-blue-200/50 p-5" glowColor="rgba(59, 130, 246, 0.3)">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="size-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Clock className="size-6 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900">24小时服务</h4>
                  </div>
                  <p className="text-sm text-gray-600">全天候为您提供紧急救援服务</p>
                </GlowCard>
              </StaggerItem>

              <StaggerItem animation="slideUp">
                <GlowCard className="backdrop-blur-xl bg-green-500/10 border border-green-200/50 p-5" glowColor="rgba(34, 197, 94, 0.3)">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="size-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                      <MapPin className="size-6 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900">快速定位</h4>
                  </div>
                  <p className="text-sm text-gray-600">自动获取您的位置信息</p>
                </GlowCard>
              </StaggerItem>

              <StaggerItem animation="slideUp">
                <GlowCard className="backdrop-blur-xl bg-purple-500/10 border border-purple-200/50 p-5" glowColor="rgba(168, 85, 247, 0.3)">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="size-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                      <User className="size-6 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900">专业团队</h4>
                  </div>
                  <p className="text-sm text-gray-600">经验丰富的医疗救援人员</p>
                </GlowCard>
              </StaggerItem>
            </StaggerContainer>

            {/* Bottom Notice */}
            <AnimatedSection animation="fade" delay={0.3}>
              <GlowCard className="backdrop-blur-xl bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-teal-200/50 p-6 text-center" glowColor="rgba(20, 184, 166, 0.3)">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <AlertCircle className="size-8 text-teal-600" />
                  <h3 className="text-xl font-bold text-gray-900">重要提醒</h3>
                </div>
                <p className="text-base text-gray-700 max-w-3xl mx-auto leading-relaxed">
                  遇到紧急情况请保持冷静，点击上方"紧急呼救"按钮即可快速拨打120。救护人员会尽快赶到，请保持电话畅通并说明您的详细位置。
                </p>
              </GlowCard>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </AuroraBackground>
  );
}