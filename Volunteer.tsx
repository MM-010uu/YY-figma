import { useState } from "react";
import { Calendar, Clock, User, Phone, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";

export function Appointment() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    department: "",
    doctor: "",
    date: "",
    timeSlot: "",
    name: "",
    phone: "",
    idCard: "",
    notes: "",
  });

  const departments = [
    "内科",
    "外科",
    "儿科",
    "妇产科",
    "眼科",
    "口腔科",
    "神经科",
    "骨科",
  ];

  const doctors = {
    内科: ["张明华 - 主任医师", "孙浩然 - 副主任医师"],
    外科: ["王建国 - 主任医师", "刘伟 - 主任医师"],
    儿科: ["赵丽娟 - 主任医师"],
    妇产科: ["李雪梅 - 主任医师"],
    眼科: ["陈静 - 主任医师"],
    口腔科: ["周敏 - 主任医师"],
    神经科: ["刘伟 - 主任医师"],
    骨科: ["王建国 - 主任医师"],
  };

  const timeSlots = [
    "08:00-08:30",
    "08:30-09:00",
    "09:00-09:30",
    "09:30-10:00",
    "10:00-10:30",
    "10:30-11:00",
    "14:00-14:30",
    "14:30-15:00",
    "15:00-15:30",
    "15:30-16:00",
    "16:00-16:30",
    "16:30-17:00",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // 模拟提交
      alert("预约成功！请按时就诊。");
      setStep(1);
      setFormData({
        department: "",
        doctor: "",
        date: "",
        timeSlot: "",
        name: "",
        phone: "",
        idCard: "",
        notes: "",
      });
    }
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">预约挂号</h1>
          <p className="text-xl opacity-90">
            在线预约，省时省力，避免排队等候
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {[
                { num: 1, label: "选择科室医生" },
                { num: 2, label: "选择就诊时间" },
                { num: 3, label: "填写就诊信息" },
              ].map((item, index) => (
                <div key={item.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`size-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                        step >= item.num
                          ? "bg-blue-600 text-white"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {item.num}
                    </div>
                    <span
                      className={`mt-2 text-sm ${
                        step >= item.num ? "text-blue-600 font-medium" : "text-gray-500"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  {index < 2 && (
                    <div
                      className={`h-1 flex-1 transition-colors ${
                        step > item.num ? "bg-blue-600" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle>
                {step === 1 && "选择科室和医生"}
                {step === 2 && "选择就诊时间"}
                {step === 3 && "确认预约信息"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Department and Doctor */}
                {step === 1 && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="department">选择科室 *</Label>
                      <Select
                        value={formData.department}
                        onValueChange={(value) => {
                          setFormData({ ...formData, department: value, doctor: "" });
                        }}
                      >
                        <SelectTrigger id="department">
                          <SelectValue placeholder="请选择就诊科室" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept} value={dept}>
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {formData.department && (
                      <div className="space-y-2">
                        <Label htmlFor="doctor">选择医生 *</Label>
                        <Select
                          value={formData.doctor}
                          onValueChange={(value) =>
                            setFormData({ ...formData, doctor: value })
                          }
                        >
                          <SelectTrigger id="doctor">
                            <SelectValue placeholder="请选择医生" />
                          </SelectTrigger>
                          <SelectContent>
                            {doctors[formData.department as keyof typeof doctors]?.map(
                              (doctor) => (
                                <SelectItem key={doctor} value={doctor}>
                                  {doctor}
                                </SelectItem>
                              )
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </>
                )}

                {/* Step 2: Date and Time */}
                {step === 2 && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="date">就诊日期 *</Label>
                      <Input
                        id="date"
                        type="date"
                        min={getTomorrowDate()}
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>选择时段 *</Label>
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() =>
                              setFormData({ ...formData, timeSlot: slot })
                            }
                            className={`py-3 px-4 rounded-lg border text-sm font-medium transition-colors ${
                              formData.timeSlot === slot
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white border-gray-300 hover:border-blue-600"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Step 3: Patient Information */}
                {step === 3 && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="name">患者姓名 *</Label>
                      <Input
                        id="name"
                        placeholder="请输入患者姓名"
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
                        placeholder="请输入手机号码"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="idCard">身份证号 *</Label>
                      <Input
                        id="idCard"
                        placeholder="请输入身份证号码"
                        value={formData.idCard}
                        onChange={(e) =>
                          setFormData({ ...formData, idCard: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">备注信息</Label>
                      <Textarea
                        id="notes"
                        placeholder="请描述您的症状或其他需要说明的信息（选填）"
                        rows={4}
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                      />
                    </div>

                    {/* Summary */}
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <h4 className="font-semibold mb-3">预约信息确认</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="text-gray-600">就诊科室：</div>
                        <div className="font-medium">{formData.department}</div>
                        <div className="text-gray-600">就诊医生：</div>
                        <div className="font-medium">{formData.doctor}</div>
                        <div className="text-gray-600">就诊日期：</div>
                        <div className="font-medium">{formData.date}</div>
                        <div className="text-gray-600">就诊时段：</div>
                        <div className="font-medium">{formData.timeSlot}</div>
                      </div>
                    </div>
                  </>
                )}

                {/* Actions */}
                <div className="flex gap-4">
                  {step > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(step - 1)}
                      className="flex-1"
                    >
                      上一步
                    </Button>
                  )}
                  <Button
                    type="submit"
                    disabled={
                      (step === 1 && (!formData.department || !formData.doctor)) ||
                      (step === 2 && (!formData.date || !formData.timeSlot))
                    }
                    className="flex-1"
                  >
                    {step === 3 ? "确认预约" : "下一步"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Card>
              <CardContent className="pt-6 text-center">
                <Calendar className="size-12 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">提前预约</h3>
                <p className="text-sm text-gray-600">
                  可预约未来7天内的号源
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <Clock className="size-12 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">准时就诊</h3>
                <p className="text-sm text-gray-600">
                  按预约时间就诊，无需排队
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <Phone className="size-12 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">电话预约</h3>
                <p className="text-sm text-gray-600">
                  拨打 400-123-4568 预约
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Notice */}
          <Card className="mt-6 bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-3 text-blue-900 flex items-center gap-2">
                <FileText className="size-5" />
                预约须知
              </h4>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>• 请提前15分钟到达医院，携带身份证或医保卡</li>
                <li>• 如需取消预约，请提前24小时通知</li>
                <li>• 预约成功后会收到短信通知，请保持手机畅通</li>
                <li>• 首次就诊患者需要先办理就诊卡</li>
                <li>• 如有疑问请致电：400-123-4568</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
