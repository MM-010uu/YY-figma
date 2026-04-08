import { useState, useEffect } from "react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  AlertCircle, 
  Navigation, 
  Zap, 
  Heart, 
  BookOpen,
  Users,
  Info,
  Video,
  FileText
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function EmergencyCall() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [address, setAddress] = useState("正在获取位置...");
  const [calling, setCalling] = useState(false);

  useEffect(() => {
    // 模拟获取位置
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          // 模拟地址
          setAddress("北京市朝阳区建国路123号");
        },
        () => {
          setAddress("无法获取位置，请手动输入");
        }
      );
    }
  }, []);

  const handleEmergencyCall = () => {
    setCalling(true);
    setTimeout(() => {
      alert("正在为您接通120急救电话...\\n您的位置：" + address);
      // 实际应用中这里会触发拨打电话
      // window.location.href = 'tel:120';
      setCalling(false);
    }, 1000);
  };

  const emergencyFeatures = [
    {
      icon: Phone,
      title: "紧急呼救",
      description: "一键拨打120，自动发送位置",
      color: "bg-red-500",
      action: "立即呼叫",
      onClick: handleEmergencyCall,
    },
    {
      icon: Navigation,
      title: "智能导航",
      description: "导航到最近的医院或AED设备",
      color: "bg-blue-500",
      action: "开始导航",
      path: "/map",
    },
    {
      icon: Zap,
      title: "AED定位",
      description: "查找附近的自动除颤器",
      color: "bg-yellow-500",
      action: "查找AED",
      path: "/map",
    },
    {
      icon: Video,
      title: "视频指导",
      description: "CPR和AED使用实时指导",
      color: "bg-purple-500",
      action: "观看教程",
      video: true,
    },
    {
      icon: BookOpen,
      title: "急救手册",
      description: "图文并茂的急救步骤指南",
      color: "bg-green-500",
      action: "查看手册",
      path: "/first-aid",
    },
    {
      icon: Users,
      title: "紧急联系人",
      description: "通知家人和紧急联系人",
      color: "bg-pink-500",
      action: "通知联系人",
      notify: true,
    },
  ];

  const aedSteps = [
    {
      step: 1,
      title: "开启AED",
      description: "打开AED盖子，设备会自动开启",
      icon: "🔌",
    },
    {
      step: 2,
      title: "贴上电极片",
      description: "按照图示将电极片贴在患者胸部",
      icon: "📋",
    },
    {
      step: 3,
      title: "分析心律",
      description: "AED自动分析，不要触碰患者",
      icon: "📊",
    },
    {
      step: 4,
      title: "按下除颤",
      description: "按照语音提示按下除颤按钮",
      icon: "⚡",
    },
    {
      step: 5,
      title: "继续CPR",
      description: "除颤后立即继续心肺复苏",
      icon: "❤️",
    },
  ];

  const cprSteps = [
    {
      step: 1,
      title: "判断意识",
      description: "轻拍双肩并大声呼喊",
    },
    {
      step: 2,
      title: "呼叫帮助",
      description: "拨打120并寻找AED",
    },
    {
      step: 3,
      title: "打开气道",
      description: "仰头举颏法打开气道",
    },
    {
      step: 4,
      title: "胸外按压",
      description: "按压30次，深度5-6cm",
    },
    {
      step: 5,
      title: "人工呼吸",
      description: "吹气2次，每次1秒",
    },
    {
      step: 6,
      title: "持续循环",
      description: "30:2循环直到救援到达",
    },
  ];

  const nearbyFacilities = [
    { name: "朝阳医院急诊", distance: "1.2km", time: "5分钟", phone: "010-12345678", hasAED: true },
    { name: "社区卫生服务中心", distance: "0.8km", time: "3分钟", phone: "010-87654321", hasAED: false },
    { name: "协和医院急诊", distance: "3.5km", time: "12分钟", phone: "010-11223344", hasAED: true },
  ];

  const handleFeatureAction = (feature: typeof emergencyFeatures[0]) => {
    if (feature.onClick) {
      feature.onClick();
    } else if (feature.video) {
      alert("正在打开视频教程...");
    } else if (feature.notify) {
      alert("正在通知紧急联系人...");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        {/* Emergency Call Button */}
        <Card className="mb-8 border-4 border-red-600 shadow-2xl bg-white">
          <CardContent className="p-8">
            <div className="text-center">
              <div className="relative inline-block mb-4">
                <AlertCircle className="size-20 text-red-600 animate-pulse" />
                <div className="absolute -inset-2 bg-red-200 rounded-full animate-ping opacity-75"></div>
              </div>
              <h1 className="text-4xl font-bold text-red-600 mb-4">紧急救援系统</h1>
              
              {/* Location Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
                <div className="flex items-start gap-3 text-left">
                  <MapPin className="size-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-600 mb-1">当前位置：</div>
                    <div className="font-medium text-gray-900">{address}</div>
                    {location && (
                      <div className="text-xs text-gray-500 mt-1">
                        经纬度: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                      </div>
                    )}
                  </div>
                  <Button size="sm" variant="outline">
                    <Navigation className="size-4 mr-1" />
                    刷新
                  </Button>
                </div>
              </div>

              {/* Call Button */}
              <button
                onClick={handleEmergencyCall}
                disabled={calling}
                className="w-full max-w-md mx-auto group relative inline-flex items-center justify-center px-12 py-8 text-3xl font-bold bg-red-600 text-white rounded-2xl shadow-2xl hover:bg-red-700 disabled:bg-gray-400 transition-all duration-300 hover:scale-105"
              >
                <Phone className="size-12 mr-4 animate-bounce" />
                {calling ? "正在呼叫..." : "拨打 120"}
              </button>

              <p className="mt-6 text-gray-600">
                点击按钮后将自动拨打120急救电话，并发送您的位置信息
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Features Grid */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">紧急救援功能</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emergencyFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={feature.title} 
                  className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
                  onClick={() => feature.path ? window.location.href = feature.path : handleFeatureAction(feature)}
                >
                  <CardContent className="p-6">
                    <div className={`size-16 ${feature.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="size-8 text-white" />
                    </div>
                    <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{feature.description}</p>
                    <Button className="w-full" variant="outline">
                      {feature.action} →
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* CPR Steps */}
          <Card className="shadow-lg">
            <CardHeader className="bg-red-50 border-b">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Heart className="size-6 text-red-600" />
                心肺复苏步骤
              </h2>
              <p className="text-sm text-gray-600">按压频率: 100-120次/分钟</p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {cprSteps.map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="size-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-6 bg-red-600 hover:bg-red-700">
                <Video className="size-4 mr-2" />
                观看CPR视频教程
              </Button>
            </CardContent>
          </Card>

          {/* AED Steps */}
          <Card className="shadow-lg">
            <CardHeader className="bg-yellow-50 border-b">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Zap className="size-6 text-yellow-600" />
                AED使用教程
              </h2>
              <p className="text-sm text-gray-600">自动体外除颤器操作指南</p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {aedSteps.map((item) => (
                  <div key={item.step} className="flex gap-4 items-start">
                    <div className="text-3xl">{item.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="size-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {item.step}
                        </span>
                        <h3 className="font-bold">{item.title}</h3>
                      </div>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-6 bg-yellow-500 hover:bg-yellow-600">
                <MapPin className="size-4 mr-2" />
                查找附近AED设备
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Nearby Facilities */}
        <Card className="shadow-lg mb-8">
          <CardHeader className="bg-blue-50 border-b">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <MapPin className="size-6 text-blue-600" />
              附近医疗机构
            </h2>
            <p className="text-sm text-gray-600">根据您的位置自动排序</p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {nearbyFacilities.map((facility, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-start gap-2">
                      <h3 className="font-bold">{facility.name}</h3>
                      {facility.hasAED && (
                        <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                          <Zap className="size-3" />
                          AED
                        </span>
                      )}
                    </div>
                    <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded">
                      {facility.distance}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="size-4" />
                      约{facility.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="size-4" />
                      {facility.phone}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Phone className="size-3 mr-1" />
                      呼叫
                    </Button>
                    <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                      <Navigation className="size-3 mr-1" />
                      导航
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Warning Notice */}
        <Card className="bg-yellow-50 border-yellow-300 border-2">
          <CardContent className="p-6">
            <h3 className="font-bold text-lg mb-3 text-yellow-900 flex items-center gap-2">
              <Info className="size-5" />
              重要提示
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-900">
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>拨打120时，请说清楚具体位置和患者情况</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>告知调度员患者的年龄、性别和主要症状</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>如果患者有慢性疾病或过敏史，请一并告知</span>
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>保持电话畅通，等候救护车到达</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>如情况紧急且能力范围内，可参考急救指南</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>不要移动患者，除非现场有危险</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
