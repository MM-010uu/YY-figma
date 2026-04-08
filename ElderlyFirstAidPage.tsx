import { Award, GraduationCap, Star } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function Doctors() {
  const doctors = [
    {
      id: 1,
      name: "张明华",
      title: "主任医师",
      department: "心血管内科",
      specialty: "心脏病、高血压",
      education: "北京医科大学 医学博士",
      experience: "30年临床经验",
      honors: ["国务院特殊津贴专家", "全国优秀医师"],
      category: "内科",
    },
    {
      id: 2,
      name: "李雪梅",
      title: "主任医师、教授",
      department: "妇产科",
      specialty: "妇科肿瘤、不孕不育",
      education: "上海医科大学 医学博士",
      experience: "28年临床经验",
      honors: ["国家级学术带头人", "省级名医"],
      category: "妇产科",
    },
    {
      id: 3,
      name: "王建国",
      title: "主任医师",
      department: "骨科",
      specialty: "脊柱外科、关节置换",
      education: "协和医科大学 医学博士",
      experience: "25年临床经验",
      honors: ["中华医学会骨科分会委员", "优秀学科带头人"],
      category: "外科",
    },
    {
      id: 4,
      name: "赵丽娟",
      title: "主任医师",
      department: "儿科",
      specialty: "儿童呼吸系统疾病",
      education: "首都医科大学 医学博士",
      experience: "22年临床经验",
      honors: ["北京市优秀青年医师", "儿科专业学术骨干"],
      category: "儿科",
    },
    {
      id: 5,
      name: "刘伟",
      title: "主任医师、教授",
      department: "神经外科",
      specialty: "脑血管病、颅脑损伤",
      education: "中国医科大学 医学博士",
      experience: "27年临床经验",
      honors: ["国家级重点学科带头人", "杰出青年医学专家"],
      category: "外科",
    },
    {
      id: 6,
      name: "陈静",
      title: "主任医师",
      department: "眼科",
      specialty: "白内障、青光眼",
      education: "浙江大学医学院 医学博士",
      experience: "20年临床经验",
      honors: ["省级医学会眼科分会委员", "优秀医疗工作者"],
      category: "其他",
    },
    {
      id: 7,
      name: "孙浩然",
      title: "副主任医师",
      department: "消化内科",
      specialty: "消化道疾病、肝病",
      education: "复旦大学医学院 医学硕士",
      experience: "18年临床经验",
      honors: ["医院优秀医师", "青年医学骨干"],
      category: "内科",
    },
    {
      id: 8,
      name: "周敏",
      title: "主任医师",
      department: "口腔科",
      specialty: "口腔种植、正畸",
      education: "四川大学华西口腔医学院 医学博士",
      experience: "23年临床经验",
      honors: ["中华口腔医学会会员", "省级口腔专家"],
      category: "其他",
    },
  ];

  const categories = ["全部", "内科", "外科", "儿科", "妇产科", "其他"];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">专家团队</h1>
          <p className="text-xl opacity-90">
            汇聚国内知名医学专家，为您提供高水平的医疗服务
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-12">
        <Tabs defaultValue="全部" className="w-full">
          <TabsList className="mb-8 flex-wrap h-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="px-6">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {doctors
                  .filter((doc) => category === "全部" || doc.category === category)
                  .map((doctor) => (
                    <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="size-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-2xl flex-shrink-0">
                            {doctor.name.charAt(0)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-xl mb-1">{doctor.name}</h3>
                            <p className="text-blue-600 font-medium text-sm mb-1">
                              {doctor.title}
                            </p>
                            <p className="text-gray-600 text-sm">{doctor.department}</p>
                          </div>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-start gap-2">
                            <Star className="size-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                            <div className="text-sm">
                              <span className="font-medium text-gray-700">擅长领域：</span>
                              <span className="text-gray-600">{doctor.specialty}</span>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <GraduationCap className="size-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <div className="text-sm">
                              <span className="font-medium text-gray-700">教育背景：</span>
                              <span className="text-gray-600">{doctor.education}</span>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <Award className="size-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <div className="text-sm">
                              <span className="font-medium text-gray-700">从业经验：</span>
                              <span className="text-gray-600">{doctor.experience}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mb-4">
                          <p className="text-sm font-medium text-gray-700 mb-2">荣誉资质：</p>
                          <div className="flex flex-wrap gap-2">
                            {doctor.honors.map((honor) => (
                              <Badge key={honor} variant="secondary" className="text-xs">
                                {honor}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                          预约专家
                        </button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Stats */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">300+</div>
              <div className="text-gray-600">专家医生</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">教授级专家</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">100+</div>
              <div className="text-gray-600">博士硕士</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">30+</div>
              <div className="text-gray-600">学科带头人</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
