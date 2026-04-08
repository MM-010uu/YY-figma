import { useState } from "react";
import { MapPin, Navigation, Phone, Heart, Building2, Search, Clock, Star, AlertCircle, Filter, X } from "lucide-react";
import { AuroraBackground } from "../components/AuroraBackground";
import { GlowButton, GlowCard } from "../components/GlowButton";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";
import { ShimmerCard } from "../components/ShimmerCard";

type LocationDetails = {
  id: number;
  name: string;
  address: string;
  distance: string;
  available?: boolean;
  hours: string;
  rating: number;
  phone: string;
  facilities: string[];
};

type HospitalDetails = {
  id: number;
  name: string;
  type: string;
  address: string;
  distance: string;
  waitTime: string;
  departments: string[];
  phone: string;
  rating: number;
  emergency: boolean;
};

export function FacilityMap() {
  const [activeTab, setActiveTab] = useState("aed");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAED, setSelectedAED] = useState<LocationDetails | null>(null);
  const [selectedHospital, setSelectedHospital] = useState<HospitalDetails | null>(null);

  const aedLocations = [
    {
      id: 1,
      name: "社区服务中心大厅",
      address: "朝阳区建国路123号1层",
      distance: "0.3km",
      available: true,
      hours: "24小时",
      rating: 4.8,
      phone: "010-12345678",
      facilities: ["自动除颤器", "急救包", "氧气瓶"],
    },
    {
      id: 2,
      name: "商业广场西门",
      address: "朝阳区建国路156号",
      distance: "0.5km",
      available: true,
      hours: "9:00-21:00",
      rating: 4.6,
      phone: "010-23456789",
      facilities: ["自动除颤器", "急救包"],
    },
    {
      id: 3,
      name: "地铁站B出口",
      address: "朝阳区大望路地铁站",
      distance: "0.8km",
      available: true,
      hours: "6:00-23:00",
      rating: 4.7,
      phone: "010-34567890",
      facilities: ["自动除颤器", "急救包", "轮椅"],
    },
    {
      id: 4,
      name: "体育馆前台",
      address: "朝阳区工体北路88号",
      distance: "1.2km",
      available: false,
      hours: "8:00-20:00",
      rating: 4.5,
      phone: "010-45678901",
      facilities: ["自动除颤器", "急救包"],
    },
  ];

  const hospitals = [
    {
      id: 1,
      name: "朝阳医院急诊科",
      type: "三甲医院",
      address: "朝阳区建国路120号",
      distance: "1.2km",
      waitTime: "15分钟",
      departments: ["急诊", "心内科", "神经科", "骨科"],
      phone: "010-12341234",
      rating: 4.9,
      emergency: true,
    },
    {
      id: 2,
      name: "社区医院",
      type: "社区医院",
      address: "朝阳区大望路66号",
      distance: "0.5km",
      waitTime: "5分钟",
      departments: ["全科", "内科", "外科"],
      phone: "010-23452345",
      rating: 4.5,
      emergency: false,
    },
    {
      id: 3,
      name: "中心医院",
      type: "三甲医院",
      address: "朝阳区工体北路50号",
      distance: "2.0km",
      waitTime: "20分钟",
      departments: ["急诊", "ICU", "心内科", "脑外科", "骨科"],
      phone: "010-34563456",
      rating: 4.8,
      emergency: true,
    },
  ];

  const filteredAED = aedLocations.filter(
    (location) =>
      location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredHospitals = hospitals.filter(
    (hospital) =>
      hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AuroraBackground>
      <div className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <AnimatedSection animation="blur">
            <div className="text-center">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
                医疗设施地图
              </h1>
              <p className="text-xl text-gray-700">
                查找附近的AED设备和医疗机构
              </p>
            </div>
          </AnimatedSection>

          {/* Search Bar */}
          <AnimatedSection animation="slideUp" delay={0.1}>
            <ShimmerCard>
              <GlowCard className="backdrop-blur-xl bg-white/40 border border-white/20 p-6" glowColor="rgba(20, 184, 166, 0.3)">
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="搜索地点或地址..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white/60 border border-white/20 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <GlowButton variant="primary" size="lg">
                    <Filter className="size-5" />
                    筛选
                  </GlowButton>
                </div>
              </GlowCard>
            </ShimmerCard>
          </AnimatedSection>

          {/* Map Display */}
          <AnimatedSection animation="blur" delay={0.2}>
            <ShimmerCard>
              <GlowCard className="backdrop-blur-xl bg-white/40 border border-white/20 p-8" glowColor="rgba(20, 184, 166, 0.3)">
                <div className="bg-gradient-to-br from-teal-100 via-cyan-100 to-blue-100 rounded-3xl h-96 flex items-center justify-center relative overflow-hidden">
                  {/* Map placeholder with decorative elements */}
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
                  <div className="relative z-10 text-center">
                    <MapPin className="size-20 text-teal-600 mx-auto mb-4 animate-bounce" />
                    <p className="text-2xl font-bold text-gray-800">互动地图</p>
                    <p className="text-lg text-gray-600 mt-2">实时显示附近医疗设施位置</p>
                  </div>

                  {/* Mini location pins - AED */}
                  {activeTab === "aed" && filteredAED.map((location, idx) => (
                    <div
                      key={location.id}
                      className="absolute cursor-pointer group"
                      style={{
                        top: `${20 + (idx * 15)}%`,
                        left: `${15 + (idx * 20)}%`
                      }}
                      onClick={() => setSelectedAED(location)}
                    >
                      <div className="relative">
                        <div className="size-3 bg-red-500 rounded-full shadow-lg animate-pulse"></div>
                        <div className="absolute left-4 top-0 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          <div className="backdrop-blur-xl bg-white/90 border border-white/20 rounded-xl px-3 py-2 shadow-lg">
                            <p className="text-sm font-bold text-gray-900">{location.name}</p>
                            <p className="text-xs text-teal-600 flex items-center gap-1">
                              <Navigation className="size-3" />
                              {location.distance}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Mini location pins - Hospital */}
                  {activeTab === "hospital" && filteredHospitals.map((hospital, idx) => (
                    <div
                      key={hospital.id}
                      className="absolute cursor-pointer group"
                      style={{
                        top: `${25 + (idx * 20)}%`,
                        left: `${20 + (idx * 25)}%`
                      }}
                      onClick={() => setSelectedHospital(hospital)}
                    >
                      <div className="relative">
                        <div className={`size-4 ${hospital.emergency ? 'bg-red-500' : 'bg-blue-500'} rounded-full shadow-lg animate-pulse`}></div>
                        <div className="absolute left-5 top-0 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                          <div className="backdrop-blur-xl bg-white/90 border border-white/20 rounded-xl px-3 py-2 shadow-lg">
                            <p className="text-sm font-bold text-gray-900">{hospital.name}</p>
                            <p className="text-xs text-teal-600 flex items-center gap-1">
                              <Navigation className="size-3" />
                              {hospital.distance}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </ShimmerCard>
          </AnimatedSection>

          {/* Sidebar Detail Panel for AED */}
          {selectedAED && (
            <div className="fixed top-0 right-0 h-full w-96 bg-white/95 backdrop-blur-xl shadow-2xl z-50 overflow-y-auto border-l border-white/20">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">设施详情</h3>
                  <button
                    onClick={() => setSelectedAED(null)}
                    className="size-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                  >
                    <X className="size-5 text-gray-600" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className={`size-16 ${selectedAED.available ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gray-400'} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                      <Heart className="size-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{selectedAED.name}</h4>
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="size-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium text-gray-700">{selectedAED.rating} 评分</span>
                      </div>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${selectedAED.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                        {selectedAED.available ? "可用" : "维护中"}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-gray-200 pt-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">地址</p>
                      <div className="flex items-start gap-2 text-gray-900">
                        <MapPin className="size-4 text-gray-500 mt-0.5 flex-shrink-0" />
                        <span>{selectedAED.address}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">距离</p>
                      <div className="flex items-center gap-2 text-teal-600 font-medium">
                        <Navigation className="size-4" />
                        {selectedAED.distance}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">开放时间</p>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Clock className="size-4 text-gray-500" />
                        <span>{selectedAED.hours}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">联系电话</p>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Phone className="size-4 text-gray-500" />
                        <span>{selectedAED.phone}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">可用设施</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedAED.facilities.map((facility, idx) => (
                          <span key={idx} className="px-3 py-1 bg-teal-100 text-teal-700 text-sm rounded-lg">
                            {facility}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-gray-200 pt-4">
                    <a href={`tel:${selectedAED.phone}`} className="block">
                      <GlowButton variant="primary" size="lg" className="w-full">
                        <Phone className="size-5" />
                        拨打电话
                      </GlowButton>
                    </a>
                    <GlowButton variant="secondary" size="lg" className="w-full">
                      <Navigation className="size-5" />
                      导航前往
                    </GlowButton>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sidebar Detail Panel for Hospital */}
          {selectedHospital && (
            <div className="fixed top-0 right-0 h-full w-96 bg-white/95 backdrop-blur-xl shadow-2xl z-50 overflow-y-auto border-l border-white/20">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">医院详情</h3>
                  <button
                    onClick={() => setSelectedHospital(null)}
                    className="size-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                  >
                    <X className="size-5 text-gray-600" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className={`size-16 ${selectedHospital.emergency ? 'bg-gradient-to-br from-red-500 to-rose-600' : 'bg-gradient-to-br from-blue-500 to-indigo-600'} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                      <Building2 className="size-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{selectedHospital.name}</h4>
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="size-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium text-gray-700">{selectedHospital.rating} 评分</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-lg">
                          {selectedHospital.type}
                        </span>
                        {selectedHospital.emergency && (
                          <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-medium rounded-lg flex items-center gap-1">
                            <AlertCircle className="size-3" />
                            急诊
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-gray-200 pt-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">地址</p>
                      <div className="flex items-start gap-2 text-gray-900">
                        <MapPin className="size-4 text-gray-500 mt-0.5 flex-shrink-0" />
                        <span>{selectedHospital.address}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">距离</p>
                      <div className="flex items-center gap-2 text-teal-600 font-medium">
                        <Navigation className="size-4" />
                        {selectedHospital.distance}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">预计等待时间</p>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Clock className="size-4 text-gray-500" />
                        <span>{selectedHospital.waitTime}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">联系电话</p>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Phone className="size-4 text-gray-500" />
                        <span>{selectedHospital.phone}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">可用科室</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedHospital.departments.map((dept, idx) => (
                          <span key={idx} className="px-3 py-1 bg-teal-100 text-teal-700 text-sm rounded-lg font-medium">
                            {dept}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-gray-200 pt-4">
                    <a href={`tel:${selectedHospital.phone}`} className="block">
                      <GlowButton variant="primary" size="lg" className="w-full">
                        <Phone className="size-5" />
                        拨打电话
                      </GlowButton>
                    </a>
                    <GlowButton variant="secondary" size="lg" className="w-full">
                      <Navigation className="size-5" />
                      导航前往
                    </GlowButton>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <AnimatedSection animation="slideUp" delay={0.3}>
            <div className="flex gap-4 justify-center">
              <GlowButton
                variant={activeTab === "aed" ? "primary" : "secondary"}
                size="lg"
                onClick={() => {
                  setActiveTab("aed");
                  setSelectedAED(null);
                  setSelectedHospital(null);
                }}
              >
                <Heart className="size-5" />
                AED设备
              </GlowButton>
              <GlowButton
                variant={activeTab === "hospital" ? "primary" : "secondary"}
                size="lg"
                onClick={() => {
                  setActiveTab("hospital");
                  setSelectedAED(null);
                  setSelectedHospital(null);
                }}
              >
                <Building2 className="size-5" />
                医疗机构
              </GlowButton>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </AuroraBackground>
  );
}
