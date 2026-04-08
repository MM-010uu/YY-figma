import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  AlertCircle,
  Users,
  MapPin,
  Clock,
  Phone,
  Activity,
  FileText,
  CheckCircle,
  Navigation,
  Ambulance,
} from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";
import { GlowButton, GlowCard } from "../components/GlowButton";
import { AuroraBackground } from "../components/AuroraBackground";
import { ShimmerCard } from "../components/ShimmerCard";
import { Modal } from "../components/Modal";

export function ProfessionalMode() {
  const [selectedEmergency, setSelectedEmergency] = useState<any>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isDispatchModalOpen, setIsDispatchModalOpen] = useState(false);
  const [dispatchProgress, setDispatchProgress] = useState(0);

  const openDetailModal = (emergency: any) => {
    setSelectedEmergency(emergency);
    setIsDetailModalOpen(true);
  };

  const openDispatchModal = (emergency: any) => {
    setSelectedEmergency(emergency);
    setIsDispatchModalOpen(true);
    simulateDispatch();
  };

  const simulateDispatch = () => {
    setDispatchProgress(0);
    const interval = setInterval(() => {
      setDispatchProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 20;
      });
    }, 500);
  };

  const [activeEmergencies] = useState([
    {
      id: "E2026040101",
      time: "14:23",
      location: "朝阳区建国路123号",
      type: "心脏骤停",
      priority: "critical",
      status: "dispatched",
      distance: "1.2km",
      eta: "3分钟",
      patient: {
        name: "张**",
        age: 68,
        gender: "男",
        condition: "意识丧失，无呼吸",
      },
      responder: "救护车02号",
    },
    {
      id: "E2026040102",
      time: "14:35",
      location: "朝阳区大望路88号",
      type: "交通事故",
      priority: "high",
      status: "pending",
      distance: "2.5km",
      eta: "6分钟",
      patient: {
        name: "李**",
        age: 35,
        gender: "女",
        condition: "腿部骨折，意识清醒",
      },
      responder: "待分配",
    },
    {
      id: "E2026040103",
      time: "14:48",
      location: "朝阳区工体北路50号",
      type: "中风",
      priority: "high",
      status: "pending",
      distance: "1.8km",
      eta: "5分钟",
      patient: {
        name: "王**",
        age: 72,
        gender: "男",
        condition: "口齿不清，右侧肢体无力",
      },
      responder: "待分配",
    },
  ]);

  const [resources] = useState([
    {
      id: "AMB01",
      type: "救护车",
      status: "available",
      location: "朝阳医院",
      crew: "A组-3人",
    },
    {
      id: "AMB02",
      type: "救护车",
      status: "busy",
      location: "出诊中",
      crew: "B组-3人",
    },
    {
      id: "AMB03",
      type: "救护车",
      status: "available",
      location: "社区中心",
      crew: "C组-2人",
    },
    {
      id: "DOC01",
      type: "值班医生",
      status: "available",
      location: "急诊室",
      crew: "张医生",
    },
    {
      id: "DOC02",
      type: "值班医生",
      status: "busy",
      location: "手术中",
      crew: "李医生",
    },
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "from-red-500 to-rose-600";
      case "high":
        return "from-orange-500 to-amber-600";
      case "medium":
        return "from-yellow-500 to-orange-500";
      default:
        return "from-blue-500 to-indigo-600";
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "critical":
        return "危急";
      case "high":
        return "紧急";
      case "medium":
        return "一般";
      default:
        return "普通";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "dispatched":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "dispatched":
        return "已派遣";
      case "pending":
        return "待处理";
      case "completed":
        return "已完成";
      default:
        return status;
    }
  };

  const stats = [
    { label: "待处理", value: "3", icon: AlertCircle, color: "from-red-500 to-rose-600" },
    { label: "进行中", value: "1", icon: Activity, color: "from-blue-500 to-indigo-600" },
    { label: "今日完成", value: "12", icon: CheckCircle, color: "from-green-500 to-emerald-600" },
    { label: "可用救护车", value: "3/5", icon: Ambulance, color: "from-purple-500 to-pink-600" },
    { label: "在岗人员", value: "8", icon: Users, color: "from-orange-500 to-amber-600" },
  ];

  const recentActivities = [
    { time: "14:23", text: "接收紧急呼叫 E2026040101" },
    { time: "14:25", text: "派遣救护车02号" },
    { time: "14:35", text: "接收紧急呼叫 E2026040102" },
    { time: "14:48", text: "接收紧急呼叫 E2026040103" },
  ];

  return (
    <AuroraBackground>
      <div className="min-h-screen">
        {/* Header */}
        <header className="backdrop-blur-xl bg-white/40 border-b border-white/20 shadow-lg sticky top-0 z-50">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link to="/role-select">
                  <GlowButton variant="secondary" size="md">
                    <ArrowLeft className="size-5" />
                    <span className="text-lg">返回</span>
                  </GlowButton>
                </Link>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    专业人员调度系统
                  </h1>
                  <p className="text-sm text-gray-600">Emergency Response Dashboard</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-sm text-gray-600">当前时间</div>
                  <div className="text-xl font-mono text-gray-900">
                    {new Date().toLocaleTimeString("zh-CN", { hour12: false })}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">值班人员</div>
                  <div className="font-medium text-gray-900">张调度员</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6">
          {/* Stats Overview */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <StaggerItem key={index} animation="slideUp">
                  <ShimmerCard>
                    <GlowCard 
                      className="backdrop-blur-xl bg-white/50 border border-white/20 p-5 text-center"
                      glowColor="rgba(20, 184, 166, 0.3)"
                    >
                      <div className={`size-14 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                        <Icon className="size-7 text-white" />
                      </div>
                      <div className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </GlowCard>
                  </ShimmerCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Emergency List */}
            <div className="lg:col-span-2">
              <AnimatedSection animation="slideRight" delay={0.1}>
                <ShimmerCard>
                  <GlowCard className="backdrop-blur-xl bg-white/50 border border-white/20 p-6" glowColor="rgba(20, 184, 166, 0.3)">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="size-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-xl flex items-center justify-center">
                        <AlertCircle className="size-6 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900">紧急事件列表</h2>
                    </div>

                    <StaggerContainer className="space-y-4">
                      {activeEmergencies.map((emergency, index) => (
                        <StaggerItem key={emergency.id} animation="blur">
                          <GlowCard className="backdrop-blur-xl bg-white/60 border border-white/20 p-5" glowColor="rgba(20, 184, 166, 0.2)">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className={`size-4 bg-gradient-to-br ${getPriorityColor(emergency.priority)} rounded-full animate-pulse shadow-lg`}></div>
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-gray-900">{emergency.id}</span>
                                    <span className={`px-3 py-1 bg-gradient-to-r ${getPriorityColor(emergency.priority)} text-white text-xs font-medium rounded-full`}>
                                      {getPriorityLabel(emergency.priority)}
                                    </span>
                                    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusBadgeColor(emergency.status)}`}>
                                      {getStatusLabel(emergency.status)}
                                    </span>
                                  </div>
                                  <div className="text-sm text-gray-600 mt-1">
                                    {emergency.time} • {emergency.type}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              <div className="space-y-1">
                                <div className="text-sm text-gray-600">患者信息</div>
                                <div className="text-gray-900 font-medium">
                                  {emergency.patient.name} • {emergency.patient.age}岁 • {emergency.patient.gender}
                                </div>
                                <div className="text-sm text-gray-600">{emergency.patient.condition}</div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-sm text-gray-600">位置信息</div>
                                <div className="text-gray-900 font-medium flex items-center gap-1">
                                  <MapPin className="size-4 text-teal-600" />
                                  {emergency.location}
                                </div>
                                <div className="text-sm text-gray-600">
                                  距离 {emergency.distance} • 预计 {emergency.eta}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                              <div className="text-sm text-gray-600">
                                响应单位：<span className="text-gray-900 font-medium ml-1">{emergency.responder}</span>
                              </div>
                              <div className="flex gap-2">
                                <Link to="/emergency">
                                  <GlowButton variant="secondary" size="sm">
                                    <FileText className="size-4" />
                                    详情
                                  </GlowButton>
                                </Link>
                                <Link to="/map">
                                  <GlowButton variant="primary" size="sm">
                                    <Navigation className="size-4" />
                                    导航
                                  </GlowButton>
                                </Link>
                                {emergency.status === "pending" && (
                                  <GlowButton variant="success" size="sm" onClick={() => openDispatchModal(emergency)}>
                                    <CheckCircle className="size-4" />
                                    派遣
                                  </GlowButton>
                                )}
                              </div>
                            </div>
                          </GlowCard>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </GlowCard>
                </ShimmerCard>
              </AnimatedSection>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Resources */}
              <AnimatedSection animation="slideLeft" delay={0.1}>
                <ShimmerCard>
                  <GlowCard className="backdrop-blur-xl bg-white/50 border border-white/20 p-6" glowColor="rgba(20, 184, 166, 0.3)">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="size-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                        <Ambulance className="size-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">资源状态</h3>
                    </div>

                    <StaggerContainer className="space-y-3">
                      {resources.map((resource, index) => (
                        <StaggerItem key={resource.id} animation="fade">
                          <div className="flex items-center justify-between p-4 backdrop-blur-xl bg-white/60 rounded-xl border border-white/20">
                            <div className="flex items-center gap-3">
                              <div
                                className={`size-3 rounded-full ${
                                  resource.status === "available" ? "bg-green-500" : "bg-red-500"
                                } shadow-lg`}
                              ></div>
                              <div>
                                <div className="font-medium text-gray-900 text-sm">{resource.id}</div>
                                <div className="text-xs text-gray-600">
                                  {resource.location} • {resource.crew}
                                </div>
                              </div>
                            </div>
                            <span
                              className={`px-3 py-1 text-xs font-medium rounded-full ${
                                resource.status === "available"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {resource.status === "available" ? "空闲" : "忙碌"}
                            </span>
                          </div>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </GlowCard>
                </ShimmerCard>
              </AnimatedSection>

              {/* Quick Actions */}
              <AnimatedSection animation="slideLeft" delay={0.2}>
                <ShimmerCard>
                  <GlowCard className="backdrop-blur-xl bg-white/50 border border-white/20 p-6" glowColor="rgba(20, 184, 166, 0.3)">
                    <h3 className="text-xl font-bold text-gray-900 mb-5">快速操作</h3>
                    <div className="space-y-2">
                      <Link to="/emergency">
                        <GlowButton variant="secondary" size="md" className="w-full justify-start">
                          <Phone className="size-5" />
                          新建紧急呼叫
                        </GlowButton>
                      </Link>
                      <Link to="/map">
                        <GlowButton variant="secondary" size="md" className="w-full justify-start">
                          <MapPin className="size-5" />
                          查看地图
                        </GlowButton>
                      </Link>
                      <Link to="/profile">
                        <GlowButton variant="secondary" size="md" className="w-full justify-start">
                          <FileText className="size-5" />
                          生成报告
                        </GlowButton>
                      </Link>
                      <Link to="/profile">
                        <GlowButton variant="secondary" size="md" className="w-full justify-start">
                          <Users className="size-5" />
                          人员管理
                        </GlowButton>
                      </Link>
                    </div>
                  </GlowCard>
                </ShimmerCard>
              </AnimatedSection>

              {/* Recent Activity */}
              <AnimatedSection animation="slideLeft" delay={0.3}>
                <ShimmerCard>
                  <GlowCard className="backdrop-blur-xl bg-white/50 border border-white/20 p-6" glowColor="rgba(20, 184, 166, 0.3)">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="size-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center">
                        <Clock className="size-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">最近活动</h3>
                    </div>

                    <div className="space-y-3">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex gap-3 text-sm">
                          <div className="text-gray-600 font-mono">{activity.time}</div>
                          <div className="text-gray-700">{activity.text}</div>
                        </div>
                      ))}
                    </div>
                  </GlowCard>
                </ShimmerCard>
              </AnimatedSection>
            </div>
          </div>
        </div>

        {/* Detail Modal */}
        <Modal isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)}>
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">紧急事件详情</h2>
            {selectedEmergency && (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-4 bg-gradient-to-br from-red-500 to-rose-600 rounded-full animate-pulse shadow-lg"></div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-gray-900">{selectedEmergency.id}</span>
                      <span className={`px-3 py-1 bg-gradient-to-r from-red-500 to-rose-600 text-white text-xs font-medium rounded-full`}>
                        {getPriorityLabel(selectedEmergency.priority)}
                      </span>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusBadgeColor(selectedEmergency.status)}`}>
                        {getStatusLabel(selectedEmergency.status)}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {selectedEmergency.time} • {selectedEmergency.type}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-1">
                    <div className="text-sm text-gray-600">患者信息</div>
                    <div className="text-gray-900 font-medium">
                      {selectedEmergency.patient.name} • {selectedEmergency.patient.age}岁 • {selectedEmergency.patient.gender}
                    </div>
                    <div className="text-sm text-gray-600">{selectedEmergency.patient.condition}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-gray-600">位置信息</div>
                    <div className="text-gray-900 font-medium flex items-center gap-1">
                      <MapPin className="size-4 text-teal-600" />
                      {selectedEmergency.location}
                    </div>
                    <div className="text-sm text-gray-600">
                      距离 {selectedEmergency.distance} • 预计 {selectedEmergency.eta}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    响应单位：<span className="text-gray-900 font-medium ml-1">{selectedEmergency.responder}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link to="/emergency">
                      <GlowButton variant="secondary" size="sm">
                        <FileText className="size-4" />
                        详情
                      </GlowButton>
                    </Link>
                    <Link to="/map">
                      <GlowButton variant="primary" size="sm">
                        <Navigation className="size-4" />
                        导航
                      </GlowButton>
                    </Link>
                    {selectedEmergency.status === "pending" && (
                      <GlowButton variant="success" size="sm" onClick={() => openDispatchModal(selectedEmergency)}>
                        <CheckCircle className="size-4" />
                        派遣
                      </GlowButton>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </Modal>

        {/* Dispatch Modal */}
        <Modal isOpen={isDispatchModalOpen} onClose={() => setIsDispatchModalOpen(false)}>
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">派遣进度</h2>
            {selectedEmergency && (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-4 bg-gradient-to-br from-red-500 to-rose-600 rounded-full animate-pulse shadow-lg"></div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-gray-900">{selectedEmergency.id}</span>
                      <span className={`px-3 py-1 bg-gradient-to-r from-red-500 to-rose-600 text-white text-xs font-medium rounded-full`}>
                        {getPriorityLabel(selectedEmergency.priority)}
                      </span>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusBadgeColor(selectedEmergency.status)}`}>
                        {getStatusLabel(selectedEmergency.status)}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {selectedEmergency.time} • {selectedEmergency.type}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-1">
                    <div className="text-sm text-gray-600">患者信息</div>
                    <div className="text-gray-900 font-medium">
                      {selectedEmergency.patient.name} • {selectedEmergency.patient.age}岁 • {selectedEmergency.patient.gender}
                    </div>
                    <div className="text-sm text-gray-600">{selectedEmergency.patient.condition}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-gray-600">位置信息</div>
                    <div className="text-gray-900 font-medium flex items-center gap-1">
                      <MapPin className="size-4 text-teal-600" />
                      {selectedEmergency.location}
                    </div>
                    <div className="text-sm text-gray-600">
                      距离 {selectedEmergency.distance} • 预计 {selectedEmergency.eta}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    响应单位：<span className="text-gray-900 font-medium ml-1">{selectedEmergency.responder}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link to="/emergency">
                      <GlowButton variant="secondary" size="sm">
                        <FileText className="size-4" />
                        详情
                      </GlowButton>
                    </Link>
                    <Link to="/map">
                      <GlowButton variant="primary" size="sm">
                        <Navigation className="size-4" />
                        导航
                      </GlowButton>
                    </Link>
                    {selectedEmergency.status === "pending" && (
                      <GlowButton variant="success" size="sm" onClick={() => openDispatchModal(selectedEmergency)}>
                        <CheckCircle className="size-4" />
                        派遣
                      </GlowButton>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-sm text-gray-600">派遣进度</div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full"
                      style={{ width: `${dispatchProgress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Modal>
      </div>
    </AuroraBackground>
  );
}