import { Heart, Stethoscope, Baby, Activity, Eye, Smile, Brain, Bone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

export function Departments() {
  const departments = [
    {
      icon: Heart,
      name: "内科",
      description: "包括心血管内科、呼吸内科、消化内科、内分泌科等",
      services: ["心脏病诊治", "高血压管理", "糖尿病治疗", "呼吸系统疾病"],
      experts: 15,
      color: "bg-red-500",
    },
    {
      icon: Stethoscope,
      name: "外科",
      description: "包括普通外科、胸外科、泌尿外科等",
      services: ["微创手术", "腹腔镜手术", "肿瘤切除", "创伤救治"],
      experts: 12,
      color: "bg-blue-500",
    },
    {
      icon: Baby,
      name: "儿科",
      description: "专注儿童健康成长和疾病预防治疗",
      services: ["儿童保健", "儿童疾病", "疫苗接种", "生长发育"],
      experts: 10,
      color: "bg-pink-500",
    },
    {
      icon: Activity,
      name: "妇产科",
      description: "提供全方位的妇女健康服务",
      services: ["产前检查", "分娩服务", "妇科疾病", "计划生育"],
      experts: 8,
      color: "bg-purple-500",
    },
    {
      icon: Eye,
      name: "眼科",
      description: "专业的眼部疾病诊疗和视力矫正",
      services: ["白内障手术", "近视矫正", "眼底疾病", "青光眼治疗"],
      experts: 6,
      color: "bg-cyan-500",
    },
    {
      icon: Smile,
      name: "口腔科",
      description: "全面的口腔健康维护和治疗",
      services: ["牙齿修复", "口腔正畸", "种植牙", "牙周治疗"],
      experts: 7,
      color: "bg-teal-500",
    },
    {
      icon: Brain,
      name: "神经科",
      description: "神经系统疾病的诊断和治疗",
      services: ["脑血管疾病", "癫痫治疗", "帕金森治疗", "神经康复"],
      experts: 9,
      color: "bg-indigo-500",
    },
    {
      icon: Bone,
      name: "骨科",
      description: "骨骼肌肉系统疾病的专业治疗",
      services: ["骨折治疗", "关节置换", "脊柱手术", "运动损伤"],
      experts: 11,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">科室介绍</h1>
          <p className="text-xl opacity-90">
            专业的医疗科室，为您提供全方位的健康服务
          </p>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => {
            const Icon = dept.icon;
            return (
              <Card key={dept.name} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`${dept.color} p-3 rounded-lg text-white`}>
                      <Icon className="size-8" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">{dept.name}</CardTitle>
                      <p className="text-sm text-gray-600">{dept.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-sm text-gray-700">主要服务：</h4>
                    <div className="flex flex-wrap gap-2">
                      {dept.services.map((service) => (
                        <span
                          key={service}
                          className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="text-sm text-gray-600">
                      专家医生：{dept.experts}人
                    </span>
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                      了解详情 →
                    </button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">科室特色</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="size-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="size-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl mb-2">专业团队</h3>
              <p className="text-gray-600">
                汇聚众多资深专家，提供专业的医疗服务
              </p>
            </div>
            <div className="text-center">
              <div className="size-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="size-8 text-green-600" />
              </div>
              <h3 className="font-bold text-xl mb-2">先进设备</h3>
              <p className="text-gray-600">
                配备国际先进的医疗检查和治疗设备
              </p>
            </div>
            <div className="text-center">
              <div className="size-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="size-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-xl mb-2">贴心服务</h3>
              <p className="text-gray-600">
                以患者为中心，提供温馨舒适的就医环境
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
