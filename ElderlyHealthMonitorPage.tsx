import { Calendar, User, Tag, ChevronRight } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function HealthInfo() {
  const articles = [
    {
      id: 1,
      title: "春季如何预防流感",
      excerpt: "春季是流感高发季节，了解预防措施，保护自己和家人的健康...",
      category: "疾病预防",
      author: "张明华 主任医师",
      date: "2026-03-28",
      views: 1250,
      image: "https://images.unsplash.com/photo-1758691461990-03b49d969495?w=400",
    },
    {
      id: 2,
      title: "高血压患者的日常饮食管理",
      excerpt: "高血压是常见的慢性疾病，合理的饮食管理对控制血压至关重要...",
      category: "健康知识",
      author: "李雪梅 主任医师",
      date: "2026-03-25",
      views: 980,
      image: "https://images.unsplash.com/photo-1758653500388-36b051468d09?w=400",
    },
    {
      id: 3,
      title: "儿童疫苗接种时间表",
      excerpt: "为了保护孩子的健康，按时接种疫苗非常重要，本文详细介绍各年龄段疫苗接种计划...",
      category: "健康知识",
      author: "赵丽娟 主任医师",
      date: "2026-03-22",
      views: 1560,
      image: "https://images.unsplash.com/photo-1710698936989-500f359c6482?w=400",
    },
    {
      id: 4,
      title: "我院成功实施高难度心脏手术",
      excerpt: "近日，我院心血管外科团队成功完成一例高难度心脏搭桥手术，患者恢复良好...",
      category: "医疗动态",
      author: "医院新闻中心",
      date: "2026-03-20",
      views: 2100,
      image: "https://images.unsplash.com/photo-1624004015322-a94d3a4eff39?w=400",
    },
    {
      id: 5,
      title: "糖尿病患者的运动指南",
      excerpt: "适当的运动可以帮助糖尿病患者控制血糖，但需要注意运动方式和强度...",
      category: "疾病预防",
      author: "王建国 主任医师",
      date: "2026-03-18",
      views: 870,
      image: "https://images.unsplash.com/photo-1550831106-f8d5b6f1abe9?w=400",
    },
    {
      id: 6,
      title: "眼睛保健：预防近视的有效方法",
      excerpt: "随着电子产品的普及，近视问题日益严重，学习正确的用眼习惯至关重要...",
      category: "健康知识",
      author: "陈静 主任医师",
      date: "2026-03-15",
      views: 1420,
      image: "https://images.unsplash.com/photo-1758691461990-03b49d969495?w=400",
    },
    {
      id: 7,
      title: "我院引进最新医疗设备",
      excerpt: "为提升医疗服务质量，我院近期引进了多台国际先进的医疗设备...",
      category: "医疗动态",
      author: "医院新闻中心",
      date: "2026-03-12",
      views: 1890,
      image: "https://images.unsplash.com/photo-1769147555720-71fc71bfc216?w=400",
    },
    {
      id: 8,
      title: "口腔健康：正确的刷牙方法",
      excerpt: "保持口腔健康从正确刷牙开始，掌握正确的刷牙方法和技巧...",
      category: "健康知识",
      author: "周敏 主任医师",
      date: "2026-03-10",
      views: 760,
      image: "https://images.unsplash.com/photo-1550831106-f8d5b6f1abe9?w=400",
    },
    {
      id: 9,
      title: "冠心病的早期症状识别",
      excerpt: "了解冠心病的早期症状，及时就医，可以有效预防严重后果...",
      category: "疾病预防",
      author: "张明华 主任医师",
      date: "2026-03-08",
      views: 1340,
      image: "https://images.unsplash.com/photo-1758653500388-36b051468d09?w=400",
    },
  ];

  const categories = ["全部", "健康知识", "疾病预防", "医疗动态"];

  const featuredArticle = articles[0];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">健康资讯</h1>
          <p className="text-xl opacity-90">
            获取最新的健康知识和医疗资讯
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Article */}
        <Card className="mb-12 overflow-hidden hover:shadow-lg transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="relative h-[300px] lg:h-auto">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="absolute inset-0 size-full object-cover"
              />
              <Badge className="absolute top-4 left-4 bg-red-500">
                热门推荐
              </Badge>
            </div>
            <CardContent className="p-8 flex flex-col justify-center">
              <Badge variant="secondary" className="w-fit mb-3">
                {featuredArticle.category}
              </Badge>
              <h2 className="text-3xl font-bold mb-3">{featuredArticle.title}</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {featuredArticle.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-1">
                  <User className="size-4" />
                  <span>{featuredArticle.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="size-4" />
                  <span>{featuredArticle.date}</span>
                </div>
              </div>
              <button className="flex items-center gap-2 text-blue-600 font-medium hover:gap-3 transition-all">
                阅读全文 <ChevronRight className="size-4" />
              </button>
            </CardContent>
          </div>
        </Card>

        {/* Articles List */}
        <Tabs defaultValue="全部" className="w-full">
          <TabsList className="mb-8">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="px-6">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles
                  .filter((article) => category === "全部" || article.category === category)
                  .slice(1)
                  .map((article) => (
                    <Card key={article.id} className="hover:shadow-lg transition-shadow overflow-hidden group cursor-pointer">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="size-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <Badge 
                          variant="secondary" 
                          className="absolute top-3 right-3 bg-white/90"
                        >
                          {article.category}
                        </Badge>
                      </div>
                      <CardContent className="p-5">
                        <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <User className="size-3" />
                            <span>{article.author.split(" ")[0]}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="size-3" />
                            <span>{article.date}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Newsletter Subscription */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">订阅健康资讯</h2>
          <p className="text-gray-600 mb-6">
            订阅我们的健康资讯，及时获取最新的健康知识和医疗动态
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="请输入您的邮箱地址"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium whitespace-nowrap">
              订阅
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
