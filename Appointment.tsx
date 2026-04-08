import { Heart, Wind, Droplets, Bone, Brain, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";
import { useState } from "react";
import { Modal } from "../components/Modal";
import { GlowButton } from "../components/GlowButton";

export function FirstAid() {
  const [selectedGuide, setSelectedGuide] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openGuideModal = (guide: any) => {
    setSelectedGuide(guide);
    setIsModalOpen(true);
  };

  const firstAidCategories = [
    {
      id: "cpr",
      name: "心肺复苏 CPR",
      icon: Heart,
      color: "text-red-600",
      bgColor: "bg-red-50",
      image: "https://images.unsplash.com/photo-1622115297822-a3798fdbe1f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMGFpZCUyMENQUiUyMHRyYWluaW5nfGVufDF8fHx8MTc3NDkzMjA4NXww&ixlib=rb-4.1.0&q=80&w=1080",
      steps: [
        {
          title: "评估现场安全",
          description: "确保现场安全，检查患者意识和呼吸",
        },
        {
          title: "呼叫120",
          description: "立即拨打急救电话，说明情况和位置",
        },
        {
          title: "打开气道",
          description: "仰头举颏法打开气道，清除口腔异物",
        },
        {
          title: "胸外按压",
          description: "双手交叉，用力快速按压胸部中央，频率100-120次/分钟，深度5-6厘米",
        },
        {
          title: "人工呼吸",
          description: "按压30次后，进行2次人工呼吸，每次吹气1秒",
        },
        {
          title: "持续循环",
          description: "重复30:2的按压与呼吸比例，直到救护人员到达或患者恢复意识",
        },
      ],
    },
    {
      id: "choking",
      name: "窒息急救",
      icon: Wind,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      image: "https://images.unsplash.com/photo-1758219944702-29211c7afc24?w=400",
      steps: [
        {
          title: "判断窒息程度",
          description: "询问患者是否能说话或咳嗽，完全窒息者无法发声",
        },
        {
          title: "鼓励咳嗽",
          description: "如果患者能咳嗽，鼓励其用力咳出异物",
        },
        {
          title: "拍背法",
          description: "让患者身体前倾，用掌根在肩胛骨之间用力拍击5次",
        },
        {
          title: "腹部冲击法（海姆立克）",
          description: "站在患者身后，双手环抱腰部，一手握拳放在肚脐上方，另一手握住拳头，快速向内向上冲击5次",
        },
        {
          title: "交替进行",
          description: "交替进行拍背和腹部冲击，直到异物排出",
        },
        {
          title: "拨打120",
          description: "如异物无法排出或患者失去意识，立即拨打急救电话",
        },
      ],
    },
    {
      id: "bleeding",
      name: "止血处理",
      icon: Droplets,
      color: "text-red-500",
      bgColor: "bg-red-50",
      image: "https://images.unsplash.com/photo-1758219944702-29211c7afc24?w=400",
      steps: [
        {
          title: "评估伤情",
          description: "快速判断出血部位和严重程度",
        },
        {
          title: "直接压迫止血",
          description: "用干净纱布或布料直接压迫伤口5-10分钟",
        },
        {
          title: "抬高患肢",
          description: "如果是四肢出血，将伤肢抬高至高于心脏位置",
        },
        {
          title: "加压包扎",
          description: "用绷带加压包扎伤口，松紧适度",
        },
        {
          title: "动脉压迫止血",
          description: "大出血时，可压迫伤口近心端动脉",
        },
        {
          title: "寻求医疗帮助",
          description: "拨打120或尽快送往医院",
        },
      ],
    },
    {
      id: "fracture",
      name: "骨折处理",
      icon: Bone,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      image: "https://images.unsplash.com/photo-1758219944702-29211c7afc24?w=400",
      steps: [
        {
          title: "判断骨折",
          description: "肢体畸形、疼痛、肿胀、活动受限",
        },
        {
          title: "不要移动",
          description: "避免移动受伤部位，防止二次伤害",
        },
        {
          title: "固定患处",
          description: "用夹板或硬物固定骨折部位，包括上下两个关节",
        },
        {
          title: "冰敷消肿",
          description: "可用冰袋冷敷患处，减轻肿胀和疼痛",
        },
        {
          title: "控制出血",
          description: "如有开放性骨折伴出血，先止血后固定",
        },
        {
          title: "及时就医",
          description: "拨打120或小心转运至医院",
        },
      ],
    },
    {
      id: "stroke",
      name: "中风识别",
      icon: Brain,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      image: "https://images.unsplash.com/photo-1758219944702-29211c7afc24?w=400",
      steps: [
        {
          title: "FAST快速识别法",
          description: "Face面部：要求患者微笑，观察面部是否对称\nArm手臂：要求患者抬起双臂，观察是否无力下垂\nSpeech语言：要求患者说话，观察是否口齿不清\nTime时间：发现症状立即拨打120",
        },
        {
          title: "让患者平躺",
          description: "保持患者平卧，头部稍抬高15-30度",
        },
        {
          title: "保持气道通畅",
          description: "如有呕吐，将头偏向一侧，防止窒息",
        },
        {
          title: "不要给予食物或水",
          description: "避免患者吞咽功能障碍导致呛咳",
        },
        {
          title: "记录时间",
          description: "记录症状出现的准确时间，告知医生",
        },
        {
          title: "立即送医",
          description: "中风治疗黄金时间为发病后4.5小时",
        },
      ],
    },
    {
      id: "burn",
      name: "烧烫伤处理",
      icon: AlertTriangle,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      image: "https://images.unsplash.com/photo-1758219944702-29211c7afc24?w=400",
      steps: [
        {
          title: "冲 - 冷水冲洗",
          description: "立即用流动冷水冲洗伤处15-30分钟",
        },
        {
          title: "脱 - 脱去衣物",
          description: "小心脱去烫伤处的衣物，如粘连则剪开",
        },
        {
          title: "泡 - 冷水浸泡",
          description: "继续冷水中浸泡10-30分钟",
        },
        {
          title: "盖 - 覆盖伤口",
          description: "用干净纱布或布料轻轻覆盖伤口",
        },
        {
          title: "送 - 尽快送医",
          description: "大面积烧伤或深度烧伤应立即就医",
        },
        {
          title: "注意事项",
          description: "不要涂抹牙膏、酱油等物质，不要弄破水泡",
        },
      ],
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">急救指南</h1>
          <p className="text-xl opacity-90">
            掌握基础急救知识，关键时刻能救命
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="cpr" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-auto mb-8">
            {firstAidCategories.map((category) => {
              const Icon = category.icon;
              return (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex flex-col items-center gap-2 py-4 data-[state=active]:bg-white"
                >
                  <Icon className={`size-6 ${category.color}`} />
                  <span className="text-sm">{category.name}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {firstAidCategories.map((category) => {
            const Icon = category.icon;
            return (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Steps */}
                  <div className="lg:col-span-2">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-6">
                          <div className={`${category.bgColor} p-3 rounded-lg`}>
                            <Icon className={`size-8 ${category.color}`} />
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold">{category.name}</h2>
                            <p className="text-sm text-gray-600">详细操作步骤</p>
                          </div>
                        </div>

                        <div className="space-y-6">
                          {category.steps.map((step, index) => (
                            <div key={index} className="flex gap-4">
                              <div
                                className={`size-10 ${category.bgColor} ${category.color} rounded-full flex items-center justify-center font-bold flex-shrink-0`}
                              >
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <h3 className="font-bold text-lg mb-2">
                                  {step.title}
                                </h3>
                                <p className="text-gray-600 whitespace-pre-line">
                                  {step.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    {/* Image */}
                    <Card className="overflow-hidden">
                      <ImageWithFallback
                        src={category.image}
                        alt={category.name}
                        className="w-full h-48 object-cover"
                      />
                      <CardContent className="p-4">
                        <h3 className="font-bold mb-2">示意图</h3>
                        <p className="text-sm text-gray-600">
                          请参考图片进行正确操作
                        </p>
                      </CardContent>
                    </Card>

                    {/* Warning */}
                    <Card className="bg-red-50 border-red-200">
                      <CardContent className="p-4">
                        <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                          <AlertTriangle className="size-5" />
                          重要提示
                        </h3>
                        <ul className="space-y-2 text-sm text-red-900">
                          <li>• 在进行急救前，务必确保现场安全</li>
                          <li>• 尽快拨打120急救电话</li>
                          <li>• 如果不确定操作，等待专业人员到达</li>
                          <li>• 定期参加急救培训，提高技能</li>
                        </ul>
                      </CardContent>
                    </Card>

                    {/* Emergency Button */}
                    <Card className="bg-gradient-to-br from-red-600 to-red-700 text-white">
                      <CardContent className="p-6 text-center">
                        <Heart className="size-12 mx-auto mb-3 animate-pulse" />
                        <h3 className="font-bold text-lg mb-2">紧急情况？</h3>
                        <p className="text-sm mb-4 opacity-90">
                          立即拨打急救电话
                        </p>
                        <Link to="/emergency">
                          <button className="block w-full py-3 bg-white text-red-600 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                            立即呼救 →
                          </button>
                        </Link>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Tips */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <h3 className="font-bold text-xl mb-4 text-blue-900">
              急救原则 - 生命链
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="size-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                  1
                </div>
                <h4 className="font-semibold mb-1">早期识别</h4>
                <p className="text-sm text-gray-700">及时发现异常情况</p>
              </div>
              <div className="text-center">
                <div className="size-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                  2
                </div>
                <h4 className="font-semibold mb-1">早期求救</h4>
                <p className="text-sm text-gray-700">立即拨打120</p>
              </div>
              <div className="text-center">
                <div className="size-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                  3
                </div>
                <h4 className="font-semibold mb-1">早期急救</h4>
                <p className="text-sm text-gray-700">进行基础生命支持</p>
              </div>
              <div className="text-center">
                <div className="size-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                  4
                </div>
                <h4 className="font-semibold mb-1">专业救治</h4>
                <p className="text-sm text-gray-700">交由专业人员处理</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modal */}
      {isModalOpen && selectedGuide && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <Card className="w-full max-w-2xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className={`${selectedGuide.bgColor} p-3 rounded-lg`}>
                  <selectedGuide.icon className={`size-8 ${selectedGuide.color}`} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{selectedGuide.name}</h2>
                  <p className="text-sm text-gray-600">详细操作步骤</p>
                </div>
              </div>

              <div className="space-y-6">
                {selectedGuide.steps.map((step: any, index: number) => (
                  <div key={index} className="flex gap-4">
                    <div
                      className={`size-10 ${selectedGuide.bgColor} ${selectedGuide.color} rounded-full flex items-center justify-center font-bold flex-shrink-0`}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                      <p className="text-gray-600 whitespace-pre-line">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Modal>
      )}
    </div>
  );
}