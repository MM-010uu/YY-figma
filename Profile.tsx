import { Link } from "react-router";
import { Heart, Activity, Zap, Droplet, Wind, Phone, Clock, TrendingUp, Users, AlertCircle, ChevronLeft, ChevronRight, MapPin, BookOpen, Shield, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";
import { GlowButton, GlowCard } from "../components/GlowButton";
import { AuroraBackground } from "../components/AuroraBackground";
import { ShimmerCard } from "../components/ShimmerCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// 自定义箭头组件
function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 size-12 backdrop-blur-md bg-white/30 hover:bg-white/50 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
    >
      <ChevronRight className="size-6 text-white" />
    </button>
  );
}

function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 size-12 backdrop-blur-md bg-white/30 hover:bg-white/50 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
    >
      <ChevronLeft className="size-6 text-white" />
    </button>
  );
}

export function Home() {
  const carouselSlides = [
    {
      title: "学习心肺复苏，关键时刻救命",
      subtitle: "黄金4分钟，掌握CPR技能",
      description: "心脏骤停是导致猝死的主要原因，学习CPR可以在关键时刻挽救生命",
      image: "https://images.unsplash.com/photo-1622115585848-1d5b6e8af4e4?w=1200",
      gradient: "from-teal-600/80 to-cyan-700/80",
      link: "/education",
      tag: "核心技能"
    },
    {
      title: "AED使用培训，人人都能救命",
      subtitle: "自动体外除颤器操作指南",
      description: "AED能有效提高心脏骤停患者的存活率，操作简单，人人可学",
      image: "https://images.unsplash.com/photo-1768552570511-da7813039445?w=1200",
      gradient: "from-cyan-600/80 to-blue-700/80",
      link: "/education",
      tag: "必学技能"
    },
    {
      title: "窒息急救海姆立克法",
      subtitle: "3分钟内必须处理的紧急情况",
      description: "学会海姆立克急救法，在异物梗阻时能迅速采取正确措施",
      image: "https://images.unsplash.com/photo-1730272752286-e7c73c3cb7cd?w=1200",
      gradient: "from-sky-600/80 to-blue-700/80",
      link: "/education",
      tag: "实用技能"
    },
    {
      title: "志愿者招募中",
      subtitle: "加入我们，成为社区健康守护者",
      description: "5000+志愿者已经加入，一起为社区健康贡献力量",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200",
      gradient: "from-teal-600/80 to-emerald-700/80",
      link: "/volunteer",
      tag: "志愿服务"
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    appendDots: (dots: any) => (
      <div className="absolute bottom-6 left-0 right-0">
        <ul className="flex items-center justify-center gap-2"> {dots} </ul>
      </div>
    ),
    customPaging: () => (
      <button className="size-2.5 bg-white/50 hover:bg-white rounded-full transition-all hover:scale-125"></button>
    ),
  };

  const emergencyStats = [
    { label: "今日响应", value: "127", icon: Phone, color: "from-teal-500 to-cyan-600" },
    { label: "平均时长", value: "3.2分", icon: Clock, color: "from-blue-500 to-indigo-600" },
    { label: "成功救助", value: "98.5%", icon: TrendingUp, color: "from-green-500 to-emerald-600" },
    { label: "志愿者", value: "5,234", icon: Users, color: "from-purple-500 to-pink-600" },
  ];

  const firstAidCategories = [
    {
      title: "心脏急症",
      description: "心肺复苏、AED使用、心脏骤停处理",
      icon: Heart,
      gradient: "from-rose-500 to-red-600",
      link: "/education",
      count: "8个课程"
    },
    {
      title: "窒息急救",
      description: "海姆立克法、气道梗阻处理",
      icon: Wind,
      gradient: "from-sky-500 to-blue-600",
      link: "/education",
      count: "5个课程"
    },
    {
      title: "创伤处理",
      description: "止血包扎、骨折固定、烧烫伤",
      icon: Droplet,
      gradient: "from-pink-500 to-rose-600",
      link: "/education",
      count: "12个课程"
    },
    {
      title: "环境急症",
      description: "中暑、低温、溺水急救",
      icon: Zap,
      gradient: "from-amber-500 to-orange-600",
      link: "/education",
      count: "6个课程"
    },
  ];

  const quickActions = [
    {
      title: "紧急呼救",
      description: "一键拨打120急救电话",
      icon: Phone,
      color: "from-red-500 to-rose-600",
      link: "/emergency",
      highlight: true
    },
    {
      title: "急救指南",
      description: "查看各类急救操作步骤",
      icon: BookOpen,
      color: "from-blue-500 to-indigo-600",
      link: "/first-aid",
      highlight: false
    },
    {
      title: "设施地图",
      description: "查找附近医疗急救设施",
      icon: MapPin,
      color: "from-teal-500 to-cyan-600",
      link: "/map",
      highlight: false
    },
    {
      title: "健康监测",
      description: "连接设备实时监测健康",
      icon: Activity,
      color: "from-green-500 to-emerald-600",
      link: "/health-monitor",
      highlight: false
    },
  ];

  const emergencySteps = [
    {
      icon: AlertCircle,
      title: "评估现场",
      content: "确保环境安全，判断患者意识",
      color: "from-orange-500 to-amber-600"
    },
    {
      icon: Phone,
      title: "立即呼救",
      content: "拨打120，说清地址和情况",
      color: "from-red-500 to-rose-600"
    },
    {
      icon: Heart,
      title: "开始急救",
      content: "根据情况进行CPR或其他急救",
      color: "from-pink-500 to-rose-600"
    },
    {
      icon: Shield,
      title: "持续监护",
      content: "持续观察直到救护车到达",
      color: "from-teal-500 to-cyan-600"
    },
  ];

  return (
    <AuroraBackground>
      <div className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Hero Carousel */}
          <AnimatedSection animation="blur">
            <ShimmerCard>
              <div className="backdrop-blur-xl bg-white/40 border border-white/20 rounded-3xl overflow-hidden shadow-2xl">
                <Slider {...sliderSettings}>
                  {carouselSlides.map((slide, index) => (
                    <div key={index} className="relative h-[380px] outline-none">
                      <ImageWithFallback
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`}></div>
                      <div className="absolute inset-0 flex items-center">
                        <div className="container mx-auto px-12">
                          <div className="max-w-2xl">
                            <span className="inline-block px-4 py-1.5 backdrop-blur-md bg-white/20 rounded-full text-white text-sm font-medium mb-4 border border-white/30">
                              {slide.tag}
                            </span>
                            <h2 className="text-4xl font-bold text-white mb-3 drop-shadow-lg">
                              {slide.title}
                            </h2>
                            <p className="text-xl text-white/90 mb-2 drop-shadow">
                              {slide.subtitle}
                            </p>
                            <p className="text-base text-white/80 mb-6 drop-shadow">
                              {slide.description}
                            </p>
                            <Link to={slide.link}>
                              <GlowButton variant="primary" size="lg">
                                立即学习
                                <ChevronRight className="size-5" />
                              </GlowButton>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>
            </ShimmerCard>
          </AnimatedSection>

          {/* Stats Grid */}
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {emergencyStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <StaggerItem key={index} animation="slideUp">
                  <GlowCard 
                    className="backdrop-blur-xl bg-white/40 border border-white/20 p-5 text-center"
                    glowColor="rgba(20, 184, 166, 0.3)"
                  >
                    <div className={`size-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                      <Icon className="size-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </GlowCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Quick Actions */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <StaggerItem key={index} animation="scale">
                  <Link to={action.link}>
                    <GlowCard 
                      className={`backdrop-blur-xl ${action.highlight ? 'bg-gradient-to-br from-red-500/20 to-rose-600/20 border-2 border-red-300/50' : 'bg-white/40 border border-white/20'} p-6 group`}
                      glowColor={action.highlight ? "rgba(239, 68, 68, 0.4)" : "rgba(20, 184, 166, 0.3)"}
                    >
                      <div className={`size-14 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="size-7 text-white" />
                      </div>
                      <h3 className={`text-lg font-bold mb-2 ${action.highlight ? 'text-red-700' : 'text-gray-900'}`}>
                        {action.title}
                      </h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </GlowCard>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Main Content - Two Columns */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Left: First Aid Categories */}
            <div className="md:col-span-2">
              <AnimatedSection animation="slideRight" delay={0.1}>
                <div className="backdrop-blur-xl bg-white/40 border border-white/20 rounded-3xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">急救技能分类</h2>
                    <Link to="/education" className="text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1 group">
                      查看全部
                      <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                  <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {firstAidCategories.map((category, index) => {
                      const Icon = category.icon;
                      return (
                        <StaggerItem key={index} animation="blur">
                          <Link to={category.link}>
                            <GlowCard className="p-5 group" glowColor="rgba(20, 184, 166, 0.3)">
                              <div className="flex items-start gap-4">
                                <div className={`size-14 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                                  <Icon className="size-7 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h3 className="text-lg font-bold text-gray-900 mb-1">{category.title}</h3>
                                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{category.description}</p>
                                  <span className="text-xs text-teal-600 font-medium">{category.count}</span>
                                </div>
                              </div>
                            </GlowCard>
                          </Link>
                        </StaggerItem>
                      );
                    })}
                  </StaggerContainer>
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Emergency Steps */}
            <div>
              <AnimatedSection animation="slideLeft" delay={0.1}>
                <GlowCard className="backdrop-blur-xl bg-white/40 border border-white/20 p-6 shadow-xl h-full" glowColor="rgba(20, 184, 166, 0.3)">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-xl flex items-center justify-center">
                      <AlertCircle className="size-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">急救步骤</h3>
                      <p className="text-sm text-gray-600">遇到紧急情况</p>
                    </div>
                  </div>

                  <StaggerContainer className="space-y-4">
                    {emergencySteps.map((step, index) => {
                      const Icon = step.icon;
                      return (
                        <StaggerItem key={index} animation="slideUp">
                          <div className="flex gap-3">
                            <div className="flex flex-col items-center">
                              <div className={`size-10 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                                <Icon className="size-5 text-white" />
                              </div>
                              {index < emergencySteps.length - 1 && (
                                <div className="w-0.5 flex-1 bg-gradient-to-b from-gray-300 to-transparent my-1"></div>
                              )}
                            </div>
                            <div className="flex-1 pb-4">
                              <h4 className="font-bold text-gray-900 mb-1">{step.title}</h4>
                              <p className="text-sm text-gray-600">{step.content}</p>
                            </div>
                          </div>
                        </StaggerItem>
                      );
                    })}
                  </StaggerContainer>
                </GlowCard>
              </AnimatedSection>
            </div>
          </div>

          {/* Bottom CTA */}
          <AnimatedSection animation="slideUp" delay={0.2}>
            <GlowCard 
              className="backdrop-blur-xl bg-gradient-to-r from-teal-500/20 via-cyan-500/20 to-blue-500/20 border border-white/20 p-8 text-center"
              glowColor="rgba(20, 184, 166, 0.4)"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-3">加入我们，守护生命健康</h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                无论是学习急救技能、加入志愿者团队，还是使用健康监测功能，我们都为您提供专业、便捷的服务
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/education">
                  <GlowButton variant="primary" size="lg">
                    <BookOpen className="size-5" />
                    学习急救知识
                  </GlowButton>
                </Link>
                <Link to="/volunteer">
                  <GlowButton variant="secondary" size="lg">
                    <Users className="size-5" />
                    成为志愿者
                  </GlowButton>
                </Link>
                <Link to="/health-monitor">
                  <GlowButton variant="success" size="lg">
                    <Activity className="size-5" />
                    健康监测
                  </GlowButton>
                </Link>
              </div>
            </GlowCard>
          </AnimatedSection>
        </div>
      </div>
    </AuroraBackground>
  );
}