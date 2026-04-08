import { useState } from "react";
import { MessageCircle, Send, User, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

export function Consultation() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    department: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 模拟提交
    alert("咨询提交成功！我们的医生会尽快回复您。");
    setFormData({
      name: "",
      phone: "",
      department: "",
      description: "",
    });
  };

  const faqs = [
    {
      question: "在线咨询需要多久能得到回复？",
      answer: "通常情况下，我们的医生会在24小时内回复您的咨询。紧急情况请直接拨打急诊电话。",
    },
    {
      question: "在线咨询是否收费？",
      answer: "基础的健康咨询是免费的。如需深度诊断或治疗建议，可能需要预约专家门诊。",
    },
    {
      question: "可以咨询哪些问题？",
      answer: "您可以咨询疾病症状、治疗方案、用药指导、健康管理等相关问题。",
    },
    {
      question: "如何查看医生的回复？",
      answer: "医生回复后，我们会通过短信和邮件通知您，您也可以登录系统查看回复详情。",
    },
  ];

  const onlineDoctors = [
    {
      name: "张明华",
      title: "主任医师",
      department: "心血管内科",
      status: "在线",
      statusColor: "bg-green-500",
    },
    {
      name: "李雪梅",
      title: "主任医师",
      department: "妇产科",
      status: "在线",
      statusColor: "bg-green-500",
    },
    {
      name: "王建国",
      title: "主任医师",
      department: "骨科",
      status: "忙碌",
      statusColor: "bg-yellow-500",
    },
    {
      name: "赵丽娟",
      title: "主任医师",
      department: "儿科",
      status: "在线",
      statusColor: "bg-green-500",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">在线咨询</h1>
          <p className="text-xl opacity-90">
            专业医生在线解答您的健康疑问
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Consultation Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="size-6 text-blue-600" />
                  提交咨询
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">姓名 *</Label>
                      <Input
                        id="name"
                        placeholder="请输入您的姓名"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">联系电话 *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="请输入您的手机号"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">咨询科室 *</Label>
                    <Select
                      value={formData.department}
                      onValueChange={(value) =>
                        setFormData({ ...formData, department: value })
                      }
                    >
                      <SelectTrigger id="department">
                        <SelectValue placeholder="请选择咨询科室" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="内科">内科</SelectItem>
                        <SelectItem value="外科">外科</SelectItem>
                        <SelectItem value="儿科">儿科</SelectItem>
                        <SelectItem value="妇产科">妇产科</SelectItem>
                        <SelectItem value="眼科">眼科</SelectItem>
                        <SelectItem value="口腔科">口腔科</SelectItem>
                        <SelectItem value="神经科">神经科</SelectItem>
                        <SelectItem value="骨科">骨科</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">问题描述 *</Label>
                    <Textarea
                      id="description"
                      placeholder="请详细描述您的症状或问题，包括持续时间、症状表现等"
                      rows={6}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      required
                    />
                    <p className="text-sm text-gray-500">
                      建议包含：症状描述、持续时间、既往病史等信息
                    </p>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <Send className="size-4 mr-2" />
                    提交咨询
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>常见问题</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border-b pb-4 last:border-b-0">
                      <h4 className="font-semibold mb-2 text-gray-900">
                        {faq.question}
                      </h4>
                      <p className="text-sm text-gray-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Online Doctors */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="size-5 text-blue-600" />
                  在线医生
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {onlineDoctors.map((doctor) => (
                    <div
                      key={doctor.name}
                      className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div className="size-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold flex-shrink-0">
                        {doctor.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold">{doctor.name}</div>
                        <div className="text-sm text-gray-600">
                          {doctor.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          {doctor.department}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <div className={`size-2 rounded-full ${doctor.statusColor}`} />
                        <span className="text-xs text-gray-600">{doctor.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Service Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="size-5 text-blue-600" />
                  服务时间
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">在线咨询</span>
                  <span className="font-semibold">8:00 - 22:00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">电话咨询</span>
                  <span className="font-semibold">24小时</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">急诊热线</span>
                  <span className="font-semibold text-red-600">400-123-4567</span>
                </div>
              </CardContent>
            </Card>

            {/* Notice */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-6">
                <h4 className="font-semibold mb-2 text-blue-900">温馨提示</h4>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li>• 请如实填写个人信息</li>
                  <li>• 详细描述症状有助于医生诊断</li>
                  <li>• 紧急情况请直接拨打急诊电话</li>
                  <li>• 我们会保护您的隐私信息</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
