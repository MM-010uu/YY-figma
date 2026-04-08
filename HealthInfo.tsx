import { useState } from "react";
import { User, Heart, Users, Phone, AlertCircle, Edit, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Link } from "react-router";

type EmergencyContact = {
  id: number;
  name: string;
  relationship: string;
  phone: string;
};

export function Profile() {
  const [editing, setEditing] = useState(false);
  const [showAddContactModal, setShowAddContactModal] = useState(false);
  const [newContact, setNewContact] = useState({
    name: "",
    relationship: "",
    phone: ""
  });
  const [profile, setProfile] = useState({
    name: "张三",
    age: "45",
    gender: "男",
    phone: "138****5678",
    bloodType: "A型",
    allergies: "青霉素过敏",
    chronicDiseases: "高血压",
    medications: "降压药（每日一次）",
  });

  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([
    {
      id: 1,
      name: "李四",
      relationship: "配偶",
      phone: "139****1234",
    },
    {
      id: 2,
      name: "张小明",
      relationship: "子女",
      phone: "150****5678",
    },
  ]);

  const handleAddContact = () => {
    if (!newContact.name || !newContact.relationship || !newContact.phone) {
      alert('请填写完整的联系人信息');
      return;
    }
    const contact: EmergencyContact = {
      id: emergencyContacts.length + 1,
      ...newContact
    };
    setEmergencyContacts([...emergencyContacts, contact]);
    setNewContact({name: "", relationship: "", phone: ""});
    setShowAddContactModal(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">个人中心</h1>
          <p className="text-xl opacity-90">
            管理您的健康档案和紧急联系人
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <User className="size-5 text-purple-600" />
                    个人信息
                  </CardTitle>
                  <Button
                    size="sm"
                    variant={editing ? "default" : "outline"}
                    onClick={() => setEditing(!editing)}
                  >
                    <Edit className="size-4 mr-1" />
                    {editing ? "保存" : "编辑"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">姓名</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      disabled={!editing}
                      onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">年龄</Label>
                    <Input
                      id="age"
                      value={profile.age}
                      disabled={!editing}
                      onChange={(e) =>
                        setProfile({ ...profile, age: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender">性别</Label>
                    <Input
                      id="gender"
                      value={profile.gender}
                      disabled={!editing}
                      onChange={(e) =>
                        setProfile({ ...profile, gender: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">联系电话</Label>
                    <Input
                      id="phone"
                      value={profile.phone}
                      disabled={!editing}
                      onChange={(e) =>
                        setProfile({ ...profile, phone: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bloodType">血型</Label>
                    <Input
                      id="bloodType"
                      value={profile.bloodType}
                      disabled={!editing}
                      onChange={(e) =>
                        setProfile({ ...profile, bloodType: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="size-5 text-red-600" />
                  健康信息
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="allergies">过敏史</Label>
                  <Textarea
                    id="allergies"
                    value={profile.allergies}
                    disabled={!editing}
                    onChange={(e) =>
                      setProfile({ ...profile, allergies: e.target.value })
                    }
                    className="mt-1"
                    rows={2}
                  />
                </div>
                <div>
                  <Label htmlFor="chronicDiseases">慢性疾病</Label>
                  <Textarea
                    id="chronicDiseases"
                    value={profile.chronicDiseases}
                    disabled={!editing}
                    onChange={(e) =>
                      setProfile({ ...profile, chronicDiseases: e.target.value })
                    }
                    className="mt-1"
                    rows={2}
                  />
                </div>
                <div>
                  <Label htmlFor="medications">当前用药</Label>
                  <Textarea
                    id="medications"
                    value={profile.medications}
                    disabled={!editing}
                    onChange={(e) =>
                      setProfile({ ...profile, medications: e.target.value })
                    }
                    className="mt-1"
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="size-5 text-blue-600" />
                    紧急联系人
                  </CardTitle>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowAddContactModal(true)}
                  >
                    添加联系人
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emergencyContacts.map((contact) => (
                    <div
                      key={contact.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="size-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="size-6 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-semibold">{contact.name}</div>
                          <div className="text-sm text-gray-600">
                            {contact.relationship}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <a
                          href={`tel:${contact.phone}`}
                          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
                        >
                          <Phone className="size-4" />
                          {contact.phone}
                        </a>
                        <Button size="sm" variant="ghost">
                          <Edit className="size-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-red-600 to-red-700 text-white">
              <CardContent className="p-6 text-center">
                <AlertCircle className="size-16 mx-auto mb-4 animate-pulse" />
                <h3 className="font-bold text-xl mb-2">紧急情况？</h3>
                <p className="text-sm mb-4 opacity-90">
                  您的健康信息将帮助急救人员更快地救治
                </p>
                <Link to="/emergency">
                  <button className="block w-full py-3 bg-white text-red-600 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                    拨打急救电话 →
                  </button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>健康提醒</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex gap-2">
                    <div className="size-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <span>请确保您的健康信息准确无误</span>
                  </li>
                  <li className="flex gap-2">
                    <div className="size-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <span>定期更新用药信息</span>
                  </li>
                  <li className="flex gap-2">
                    <div className="size-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <span>保持紧急联系人信息最新</span>
                  </li>
                  <li className="flex gap-2">
                    <div className="size-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <span>携带过敏信息卡片</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3 text-blue-900">数据安全</h4>
                <p className="text-sm text-blue-800">
                  您的个人健康信息将被严格保密，仅在紧急情况下向医疗人员提供，以确保您得到最及时有效的救治。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Add Contact Modal */}
      {showAddContactModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold">添加紧急联系人</h3>
                <button
                  onClick={() => {
                    setShowAddContactModal(false);
                    setNewContact({name: "", relationship: "", phone: ""});
                  }}
                  className="size-8 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <X className="size-6" />
                </button>
              </div>
              <p className="text-sm opacity-90 mt-2">请填写联系人的基本信息</p>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <Label htmlFor="contactName" className="text-gray-700 font-medium mb-2 block">
                  姓名 <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contactName"
                  type="text"
                  placeholder="请输入联系人姓名"
                  value={newContact.name}
                  onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <Label htmlFor="contactRelationship" className="text-gray-700 font-medium mb-2 block">
                  关系 <span className="text-red-500">*</span>
                </Label>
                <select
                  id="contactRelationship"
                  value={newContact.relationship}
                  onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">请选择关系</option>
                  <option value="配偶">配偶</option>
                  <option value="父母">父母</option>
                  <option value="子女">子女</option>
                  <option value="兄弟姐妹">兄弟姐妹</option>
                  <option value="朋友">朋友</option>
                  <option value="其他">其他</option>
                </select>
              </div>

              <div>
                <Label htmlFor="contactPhone" className="text-gray-700 font-medium mb-2 block">
                  电话 <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  placeholder="请输入联系电话"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-sm text-yellow-800">
                  <AlertCircle className="size-4 inline-block mr-1" />
                  紧急联系人信息将在紧急情况下用于联系您的家人或朋友，请确保信息准确无误。
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    setShowAddContactModal(false);
                    setNewContact({name: "", relationship: "", phone: ""});
                  }}
                  className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleAddContact}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <Users className="size-5" />
                  确认添加
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}