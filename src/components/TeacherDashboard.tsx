import React, { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Library,
  Wallet,
  Users,
  MessageSquare,
  Settings,
  Bell,
  Search,
  Star,
  Trophy,
  ArrowUpRight,
  LogOut,
  Plus,
  Play,
  FileText,
  Clock,
  ChevronRight,
  Edit2,
  Trash2,
  GripVertical,
  CheckCircle,
  TrendingUp,
  Download,
  Eye,
  ChevronLeft,
  MoreHorizontal,
  Video,
  Shield,
  Globe,
  Camera,
  Lock,
  Image as ImageIcon,
  ChevronUp,
  ChevronDown,
  User,
  X,
  LifeBuoy,
  Target,
  Award,
  Heart,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { CourseCard } from "@/components/ui/course-card";
import { BookCard } from "@/components/ui/book-card";
import { PageHeading, FilterChip } from "./Common";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

import {
  revenueData,
  initialSales,
  initialQuestions,
  initialCourses,
  digitalLibraryResources,
  walletTransactions,
  studentsData,
  initialCurriculum,
} from "@/data/mock-data";

const navItems = [
  { icon: LayoutDashboard, name: "الرئيسية" },
  { icon: BookOpen, name: "إدارة الكورسات" },
  { icon: Library, name: "المكتبة الرقمية" },
  { icon: Wallet, name: "المحفظة والأرباح" },
  { icon: Users, name: "قائمة الطلاب" },
  { icon: Star, name: "التقييمات" },
  { icon: MessageSquare, name: "المجتمع" },
];

const TeacherDashboard = ({ onLogout }: { onLogout?: () => void }) => {
  const [activeTab, setActiveTab] = useState("الرئيسية");
  const [courseView, setCourseView] = useState("list");
  const [libraryArea, setLibraryArea] = useState("list");
  const [selectedResource, setSelectedResource] = useState<any>(null);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [courses, setCourses] = useState(initialCourses);
  const [curriculum, setCurriculum] = useState(initialCurriculum);
  const [isEditingSection, setIsEditingSection] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [libFilter, setLibFilter] = useState("الكل");

  // Modals
  const [showExamModal, setShowExamModal] = useState(false);
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showStudentDetailModal, setShowStudentDetailModal] = useState(false);
  const [showStudentMessageModal, setShowStudentMessageModal] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<number | null>(null);
  const [editingLesson, setEditingLesson] = useState<any>(null);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [withdrawalMethod, setWithdrawalMethod] = useState("vodafone");

  const [examData, setExamData] = useState({
    title: "",
    duration: 60,
    successScore: 50,
    questions: [
      {
        id: 1,
        text: "",
        type: "MCQ",
        score: 1,
        options: ["", "", "", ""],
        correct: 0,
      },
    ],
  });

  // Handlers
  const handleRenameSection = (id: number, newTitle: string) => {
    setCurriculum(
      curriculum.map((s) => (s.id === id ? { ...s, section: newTitle } : s)),
    );
    setIsEditingSection(null);
  };
  const handleAddLesson = (sectionId: number) => {
    setCurriculum(
      curriculum.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              lessons: [
                ...s.lessons,
                { id: Date.now(), title: "درس جديد", duration: "0:00" },
              ],
            }
          : s,
      ),
    );
  };
  const handleDeleteLesson = (sectionId: number, lessonId: number) => {
    setCurriculum(
      curriculum.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              lessons: s.lessons.filter((l) => l.id !== lessonId),
            }
          : s,
      ),
    );
  };
  const handleAddExam = (sectionId: number) => {
    setActiveSectionId(sectionId);
    setExamData({
      title: "",
      duration: 60,
      successScore: 50,
      questions: [
        {
          id: Date.now(),
          text: "",
          type: "MCQ",
          score: 1,
          options: ["", "", "", ""],
          correct: 0,
        },
      ],
    });
    setShowExamModal(true);
  };
  const handleSaveExam = () => {
    setIsSaving(true);
    setTimeout(() => {
      setCurriculum((prev) =>
        prev.map((s) =>
          s.id === activeSectionId
            ? {
                ...s,
                lessons: [
                  ...s.lessons,
                  {
                    id: Date.now(),
                    title: examData.title || "امتحان جديد",
                    duration: `${examData.duration} دقيقة`,
                  },
                ],
              }
            : s,
        ),
      );
      setIsSaving(false);
      setShowExamModal(false);
    }, 800);
  };

  return (
    <div className="flex h-screen bg-background" dir="rtl">
      {/* Sidebar */}
      <aside className="w-[272px] border-l border-[#e4e7ec] bg-white flex flex-col p-4 gap-[10px]">
        {/* Sidebar Header */}
        <div className="bg-[#f3f4f7] border border-[#e4e7ec] h-[74px] rounded-[14px] relative overflow-hidden mb-2">
          {/* Circle على اليسار */}
          <div className="absolute left-[12px] top-1/2 -translate-y-1/2 size-[44px] rounded-full bg-[#a3e635] flex items-center justify-center border border-black">
            <span className="text-[22px] font-bold text-[#161616]">ت</span>
          </div>
          {/* النص على اليمين */}
          <div className="absolute right-[12px] top-1/2 -translate-y-1/2 flex flex-col items-end">
            <h1 className="text-[18px] font-bold text-[#161616] whitespace-nowrap">
              منصة تميز
            </h1>
            <p className="text-[14px] font-normal text-[#667085] whitespace-nowrap">
              لوحة التحكم
            </p>
          </div>
        </div>

        <p className="text-[14px] font-bold text-[#667085] px-1 text-right">
          الرئيسية
        </p>

        {/* Main Nav */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setActiveTab(item.name);
                if (item.name === "إدارة الكورسات") {
                  setCourseView("list");
                  setSelectedCourse(null);
                }
              }}
              className={cn(
                "w-full flex items-center ps-[8px] pe-[12px] h-[44px] rounded-[12px] transition-all relative border",
                activeTab === item.name
                  ? "bg-primary border-transparent text-[#161616]"
                  : "bg-white text-[#161616] border-[#d0d5dd] hover:bg-slate-50",
              )}
            >
              {/* الأيقونة على اليسار */}
              <item.icon className="w-[18px] h-[18px] shrink-0 text-[#161616]" />
              {/* النص بجانبها بـ 8px */}
              <span
                className={cn(
                  "flex-1 text-right text-[15px] ms-[8px]",
                  activeTab === item.name ? "font-bold" : "font-medium",
                )}
              >
                {item.name}
              </span>
              {/* Indicator على اليمين */}
              {activeTab === item.name && (
                <div className="absolute right-0 top-[9px] w-[3px] h-[26px] bg-[#161616] rounded-[3px]" />
              )}
            </button>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Footer Sidebar */}
        <div className="flex flex-col gap-2">
          {/* الدعم */}
          <button
            onClick={() => setActiveTab("الدعم")}
            className={cn(
              "w-full flex items-center ps-[8px] pe-[12px] h-[44px] rounded-[12px] transition-all relative border",
              activeTab === "الدعم"
                ? "bg-primary border-transparent"
                : "bg-white text-[#161616] border-[#d0d5dd] hover:bg-slate-50",
            )}
          >
            <LifeBuoy className="w-[18px] h-[18px] shrink-0 text-[#161616]" />
            <span
              className={cn(
                "flex-1 text-right text-[15px] ms-[8px]",
                activeTab === "الدعم" ? "font-bold" : "font-medium",
              )}
            >
              الدعم
            </span>
            {activeTab === "الدعم" && (
              <div className="absolute right-0 top-[9px] w-[3px] h-[26px] bg-[#161616] rounded-[3px]" />
            )}
          </button>

          {/* حسابي */}
          <button
            onClick={() => setActiveTab("الإعدادات")}
            className={cn(
              "w-full flex items-center ps-[8px] pe-[12px] h-[44px] rounded-[12px] transition-all relative border",
              activeTab === "الإعدادات"
                ? "bg-primary border-transparent"
                : "bg-white text-[#161616] border-[#d0d5dd] hover:bg-slate-50",
            )}
          >
            <User className="w-[18px] h-[18px] shrink-0 text-[#161616]" />
            <span
              className={cn(
                "flex-1 text-right text-[15px] ms-[8px]",
                activeTab === "الإعدادات" ? "font-bold" : "font-medium",
              )}
            >
              حسابي
            </span>
            {activeTab === "الإعدادات" && (
              <div className="absolute right-0 top-[9px] w-[3px] h-[26px] bg-[#161616] rounded-[3px]" />
            )}
          </button>

          {/* تسجيل الخروج */}
          <button
            onClick={onLogout}
            className="w-full flex items-center ps-[8px] pe-[12px] h-[44px] rounded-[12px] bg-[#fff1f2] text-[#e11d48] text-[15px] font-medium border border-[#fecaca] hover:bg-[#ffe4e6] transition-all"
          >
            <LogOut className="w-[18px] h-[18px] shrink-0 text-[#e11d48]" />
            <span className="flex-1 text-right ms-[8px]">تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-[64px] border border-[#eef0f2] bg-white mx-8 mt-4 rounded-xl shadow-sm flex items-center justify-between px-4">
          {/* Controls (Right side in RTL) */}
          <div className="flex items-center gap-3" data-name="Controls">
            <div className="relative">
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <Input
                placeholder="ابحث عن كورس، كتاب، أو مدرس..."
                className="pr-10 w-[340px] h-10 border-[#eef0f2] bg-sidebar-accent text-[13px] placeholder:text-[#94a3b8] rounded-lg focus-visible:ring-primary/20"
              />
            </div>
            <div className="bg-white border border-[#eef0f2] flex items-center gap-2 h-10 px-4 rounded-lg cursor-pointer hover:bg-sidebar-accent transition-all font-bold text-[#161616]">
              <span className="text-[13px]">تعليمي حر</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#94a3b8]" />
            </div>
          </div>

          {/* Actions (Left side in RTL) */}
          <div className="flex items-center gap-2.5" data-name="Actions">
            <div
              className="bg-sidebar-accent border border-[#eef0f2] rounded-lg size-10 flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer group"
              data-name="Chat"
            >
              <MessageSquare className="w-4 h-4 text-[#64748b] group-hover:text-primary transition-colors" />
            </div>
            <div
              className="bg-sidebar-accent border border-[#eef0f2] rounded-lg size-10 flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer group"
              data-name="Achievements"
            >
              <Trophy className="w-4 h-4 text-[#64748b] group-hover:text-primary transition-colors" />
            </div>
            <div
              className="relative bg-sidebar-accent border border-[#eef0f2] rounded-lg size-10 flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer group"
              data-name="Notification"
            >
              <Bell className="w-4 h-4 text-[#64748b] group-hover:text-primary transition-colors" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#ff6c6c] rounded-full border-2 border-white" />
            </div>
            <div className="size-9 rounded-full border-2 border-primary/20 overflow-hidden mr-1.5 ring-2 ring-offset-2 ring-transparent hover:ring-primary/20 transition-all cursor-pointer">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher"
                alt="Avatar"
                className="size-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* HOME TAB */}
          {activeTab === "الرئيسية" && (
            <div className="space-y-10 animate-in fade-in duration-300">
              {/* Stats */}
              <div className="grid grid-cols-4 gap-4">
                {[
                  {
                    label: "إجمالي الأرباح",
                    value: "45,200 ج.م",
                    change: "+12%",
                    icon: Wallet,
                    color: "text-yellow-600",
                    bgColor: "bg-yellow-50",
                  },
                  {
                    label: "الطلاب النشطون",
                    value: "1,240",
                    change: "+8%",
                    icon: Users,
                    color: "text-blue-600",
                    bgColor: "bg-blue-50",
                  },
                  {
                    label: "الكورسات المنشورة",
                    value: "12",
                    change: "+2",
                    icon: BookOpen,
                    color: "text-orange-600",
                    bgColor: "bg-orange-50",
                  },
                  {
                    label: "التقييم العام",
                    value: "4.9",
                    change: "★",
                    icon: Star,
                    color: "text-yellow-600",
                    bgColor: "bg-yellow-50",
                  },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="bg-white border border-[#e3e7f2] rounded-[14px] p-3 h-[100px] flex flex-col justify-between shadow-figma transition-all hover:shadow-card"
                  >
                    <div className="flex items-center justify-between w-full">
                      <div
                        className={cn(
                          "size-7 rounded-full flex items-center justify-center shrink-0",
                          stat.bgColor,
                        )}
                      >
                        <stat.icon className={cn("w-3.5 h-3.5", stat.color)} />
                      </div>
                      <p className="text-[12px] text-[#6f7690] font-semibold">
                        {stat.label}
                      </p>
                    </div>
                    <div className="flex items-baseline justify-between w-full">
                      <p className="text-[10px] text-green-600 font-bold flex items-center gap-1">
                        {stat.change ? (
                          <>
                            <TrendingUp className="w-2.5 h-2.5" /> {stat.change}
                          </>
                        ) : (
                          ""
                        )}
                      </p>
                      <h3 className="text-[24px] font-bold text-[#0a0a0a] leading-none">
                        {stat.value}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-8 space-y-6">
                  {/* Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle>الأرباح الأسبوعية</CardTitle>
                      <CardDescription>
                        تتبع مبيعاتك خلال الأسبوع
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={revenueData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e5e7eb"
                            vertical={false}
                          />

                          <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fontWeight: 700 }}
                            dy={10}
                          />

                          <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fontWeight: 700 }}
                            dx={-10}
                          />

                          <RechartsTooltip
                            contentStyle={{
                              backgroundColor: "#fff",
                              border: "1.5px solid var(--color-border)",
                              borderRadius: "12px",
                              boxShadow: "var(--shadow-sm)",
                              fontWeight: "bold",
                            }}
                          />

                          <Area
                            type="monotone"
                            dataKey="amount"
                            stroke="#615EF0"
                            fill="#615EF0"
                            fillOpacity={0.1}
                            strokeWidth={4}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* Digital Library Preview */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-black text-[#1a1a1a]">
                        المكتبة الرقمية (أحدث الملفات)
                      </h3>
                      <Button
                        variant="ghost"
                        className="text-primary font-bold"
                        onClick={() => setActiveTab("المكتبة الرقمية")}
                      >
                        عرض الكل
                      </Button>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                      {digitalLibraryResources.slice(0, 3).map((res) => (
                        <div key={res.id} className="min-w-[254px] shrink-0">
                          <BookCard
                            title={res.title}
                            thumbnail={res.image}
                            price={res.price}
                            rating={4.8}
                            instructorName="م. إسلام محمود"
                            className="scale-90 origin-top-right"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-4 space-y-8">
                  <Card className="border-[#e3e7f2] shadow-figma">
                    <CardHeader className="pb-3 border-b border-slate-50">
                      <CardTitle className="text-[16px] font-bold">
                        آخر المبيعات
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="divide-y divide-slate-50">
                        {initialSales.map((sale) => (
                          <div
                            key={sale.id}
                            className="flex items-center justify-between p-4 transition-colors hover:bg-slate-50/50"
                          >
                            <div className="flex items-center gap-3">
                              <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                                <span className="text-[14px] font-bold text-slate-600">
                                  {sale.user[0]}
                                </span>
                              </div>
                              <div>
                                <p className="text-[14px] font-bold text-[#0a0a0a]">
                                  {sale.user}
                                </p>
                                <p className="text-[11px] text-[#6f7690]">
                                  {sale.course}
                                </p>
                              </div>
                            </div>
                            <div className="text-left">
                              <p className="text-[14px] font-extrabold text-green-600">
                                {sale.price}
                              </p>
                              <p className="text-[10px] text-[#6f7690]">
                                {sale.time}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-[#e3e7f2] shadow-figma">
                    <CardHeader className="pb-3 border-b border-slate-50">
                      <CardTitle className="text-[16px] font-bold">
                        أسئلة الطلاب
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 space-y-4">
                      {initialQuestions.map((q) => (
                        <div
                          key={q.id}
                          className="p-4 rounded-[14px] bg-[#f8fbff] border border-[#eef5ff] flex flex-col gap-3 group transition-all hover:border-[#cbdef8]"
                        >
                          <div className="flex items-center justify-between flex-row-reverse">
                            <div className="flex items-center gap-2 flex-row-reverse">
                              <div className="size-8 rounded-full bg-[#cbdef8] flex items-center justify-center">
                                <User className="w-4 h-4 text-[#2d5198]" />
                              </div>
                              <span className="text-[14px] font-bold text-[#0a0a0a]">
                                {q.user}
                              </span>
                            </div>
                            <div className="bg-white text-[#2d5198] border border-[#cbdef8] text-[12px] px-[10px] py-[4px] rounded-full font-medium shadow-sm">
                              {q.course}
                            </div>
                          </div>
                          <p className="text-[14px] text-[#424d6d] leading-[22px] text-right line-clamp-2 group-hover:line-clamp-none transition-all">
                            {q.question}
                          </p>
                          <div className="flex items-center justify-start">
                            <span className="text-[11px] text-[#6f7690] font-medium">
                              {q.time}
                            </span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* COURSES TAB */}
          {activeTab === "إدارة الكورسات" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-start w-full">
                  <PageHeading
                    title="إدارة الكورسات"
                    subtitle="أنشئ محتوى تعليمي متميز وتحكم في كافة تفاصيل دوراتك"
                    className="mb-6"
                  />

                  {courseView === "list" && (
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <FilterChip
                          active={courseView === "list"}
                          onClick={() => setCourseView("list")}
                        >
                          الكل
                        </FilterChip>
                        <FilterChip active={false}>منشورة</FilterChip>
                        <FilterChip active={false}>مسودة</FilterChip>
                      </div>
                      <Button
                        variant="default"
                        className="h-11 px-6 gap-2"
                        onClick={() => {
                          setSelectedCourse({
                            id: Date.now(),
                            title: "",
                            price: "",
                            image: "",
                          });
                          setCourseView("builder");
                          setCurriculum([
                            { id: 101, section: "المقدمة", lessons: [] },
                          ]);
                        }}
                      >
                        <Plus className="w-5 h-5" />
                        أضف كورس جديد
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {courseView === "list" && (
                <div className="grid grid-cols-[repeat(auto-fill,350px)] gap-x-6 gap-y-8 justify-start">
                  {courses.map((course) => (
                    <CourseCard
                      key={course.id}
                      title={course.title}
                      price={course.price}
                      students={course.students}
                      rating={course.rating}
                      image={course.image}
                      instructor="أ. علي السيد"
                      status={
                        course.status === "منشور"
                          ? "published"
                          : course.status === "مسودة"
                            ? "draft"
                            : "published"
                      }
                    />
                  ))}
                </div>
              )}

              {courseView === "builder" && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8 space-y-6">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between gap-4 py-4 px-6 border-b border-border">
                        <PageHeading title="منهج الكورس" className="mb-0" />
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() =>
                            setCurriculum([
                              ...curriculum,
                              {
                                id: Date.now(),
                                section: "قسم جديد",
                                lessons: [],
                              },
                            ])
                          }
                          className="h-9 px-4"
                        >
                          <Plus className="w-4 h-4 ml-1" /> إضافة قسم
                        </Button>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {curriculum.map((section, idx) => (
                          <div
                            key={section.id}
                            className="border border-border rounded-[12px] overflow-hidden"
                          >
                            <div className="bg-muted p-4 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <GripVertical className="w-4 h-4 text-muted-foreground" />
                                {isEditingSection === section.id ? (
                                  <Input
                                    autoFocus
                                    defaultValue={section.section}
                                    className="h-8 w-48"
                                    onBlur={(e) =>
                                      handleRenameSection(
                                        section.id,
                                        e.target.value,
                                      )
                                    }
                                  />
                                ) : (
                                  <h4 className="font-bold">
                                    القسم {idx + 1}: {section.section}
                                  </h4>
                                )}
                              </div>
                              <div className="flex gap-1">
                                <Button
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() =>
                                    setIsEditingSection(section.id)
                                  }
                                >
                                  <Edit2 className="w-3 h-3" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon-xs"
                                  className="text-destructive"
                                  onClick={() =>
                                    setCurriculum(
                                      curriculum.filter(
                                        (s) => s.id !== section.id,
                                      ),
                                    )
                                  }
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                            <div className="p-3 space-y-2">
                              {section.lessons.map((lesson) => (
                                <div
                                  key={lesson.id}
                                  className="flex items-center justify-between p-3 rounded-[12px] bg-muted/30 border border-border hover:border-primary/50 transition-colors group"
                                >
                                  <div className="flex items-center gap-3">
                                    <Video className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm font-medium">
                                      {lesson.title}
                                    </span>
                                    <span className="px-1.5 py-0.5 rounded-md bg-yellow-50 text-yellow-800 border border-yellow-200/50 text-[10px] font-bold">
                                      {lesson.duration}
                                    </span>
                                  </div>
                                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button
                                      variant="ghost"
                                      size="icon-xs"
                                      onClick={() => {
                                        setEditingLesson(lesson);
                                        setShowLessonModal(true);
                                      }}
                                    >
                                      <Edit2 className="w-3 h-3" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="icon-xs"
                                      className="text-destructive"
                                      onClick={() =>
                                        handleDeleteLesson(
                                          section.id,
                                          lesson.id,
                                        )
                                      }
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </div>
                              ))}
                              <div className="flex gap-2 pt-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="flex-1"
                                  onClick={() => handleAddLesson(section.id)}
                                >
                                  <Play className="w-3 h-3 ml-1" /> إضافة درس
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="flex-1"
                                  onClick={() => handleAddExam(section.id)}
                                >
                                  <FileText className="w-3 h-3 ml-1" /> إضافة
                                  امتحان
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                  <div className="col-span-4 self-start sticky top-24">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">
                          تفاصيل الكورس
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label>عنوان الكورس</Label>
                          <Input defaultValue={selectedCourse?.title} />
                        </div>
                        <div className="space-y-2">
                          <Label>السعر (ج.م)</Label>
                          <Input
                            type="number"
                            defaultValue={selectedCourse?.price?.replace(
                              /,/g,
                              "",
                            )}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>الوصف</Label>
                          <Textarea
                            placeholder="وصف مختصر للكورس..."
                            rows={3}
                          />
                        </div>
                        <Button variant="default" className="w-full">
                          حفظ التغييرات
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}

              {courseView === "stats" && selectedCourse && (
                <div className="grid grid-cols-4 gap-6">
                  <PageHeading title="إحصائيات الكورس" className="col-span-4" />
                  {[
                    { label: "إجمالي الطلاب", value: selectedCourse.students },
                    { label: "المبيعات", value: selectedCourse.sales + " ج.م" },
                    { label: "التقييم", value: "★ " + selectedCourse.rating },
                    {
                      label: "نسبة الإكمال",
                      value: selectedCourse.progress + "%",
                    },
                  ].map((s, i) => (
                    <Card key={i}>
                      <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground mb-1">
                          {s.label}
                        </p>
                        <h3 className="text-2xl font-bold">{s.value}</h3>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* LIBRARY TAB */}
          {activeTab === "المكتبة الرقمية" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {libraryArea === "list" ? (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <PageHeading
                        title="المكتبة الرقمية"
                        subtitle="إدارة الكتب والملازم والملخصات الرقمية الخاصة بك"
                        className="mb-4"
                      />

                      <div className="flex items-center gap-2">
                        {["الكل", "ملازم", "ملخصات", "كتب"].map((f) => (
                          <FilterChip
                            key={f}
                            active={libFilter === f}
                            onClick={() => setLibFilter(f)}
                          >
                            {f}
                          </FilterChip>
                        ))}
                      </div>
                    </div>
                    <Button
                      variant="default"
                      onClick={() => setShowResourceModal(true)}
                      className="h-11 px-6 shadow-sm hover:shadow-none transition-all"
                    >
                      <Plus className="w-5 h-5 ml-1" /> إضافة ملف جديد
                    </Button>
                  </div>

                  <div className="grid grid-cols-4 gap-6">
                    {[
                      {
                        label: "إجمالي المبيعات",
                        value: "18,400 ج.م",
                        icon: Wallet,
                        color: "bg-green-50 text-green-600",
                      },
                      {
                        label: "إجمالي التحميلات",
                        value: "3,890",
                        icon: Download,
                        color: "bg-blue-50 text-blue-600",
                      },
                      {
                        label: "عدد الملفات",
                        value: digitalLibraryResources.length.toString(),
                        icon: FileText,
                        color: "bg-purple-50 text-purple-600",
                      },
                      {
                        label: "الأكثر مبيعاً",
                        value: "بنك الأسئلة",
                        icon: TrendingUp,
                        color: "bg-primary/20 text-[#1a1a1a]",
                      },
                    ].map((s, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-[#eef0f2] flex flex-col gap-4 hover:shadow-md transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-[12px] font-black text-muted-foreground uppercase tracking-wider">
                            {s.label}
                          </p>
                          <div
                            className={cn(
                              "size-9 rounded-xl flex items-center justify-center shadow-sm",
                              s.color,
                            )}
                          >
                            <s.icon className="w-5 h-5" />
                          </div>
                        </div>
                        <h3 className="text-2xl font-black text-[#1a1a1a]">
                          {s.value}
                        </h3>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-[repeat(auto-fill,282px)] gap-2 justify-start">
                    {digitalLibraryResources.map((res) => (
                      <BookCard
                        key={res.id}
                        title={res.title}
                        rating={4.8}
                        thumbnail={res.image}
                        price={res.price}
                        instructorName="م. إسلام محمود"
                        className="cursor-pointer transition-all hover:scale-[1.02]"
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="bg-white rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-black/1 p-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setLibraryArea("list")}
                      className="h-10 px-4 rounded-xl gap-2 font-bold hover:bg-slate-50 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 rotate-180" /> العودة
                      للمكتبة
                    </Button>
                    <Separator orientation="vertical" className="h-6" />
                    <span className="text-[14px] font-bold text-muted-foreground line-clamp-1">
                      {selectedResource?.title}
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-12">
                    <div className="col-span-12 lg:col-span-4">
                      <div className="relative aspect-3/4 rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] group">
                        <img
                          src={selectedResource?.image}
                          className="w-full h-full object-cover"
                          alt=""
                        />

                        <div className="absolute top-0 right-0 w-4 h-full bg-primary/90 backdrop-blur-sm z-10" />
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-8 space-y-10 py-2">
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <Badge className="bg-primary/15 text-[#1a1a1a] border-none font-black px-4 py-1.5 rounded-full text-[12px]">
                            {selectedResource?.type}
                          </Badge>
                          <span className="text-[13px] text-muted-foreground font-bold flex items-center gap-1.5">
                            <Clock className="w-4 h-4" /> تم النشر منذ يومين
                          </span>
                        </div>
                        <h2 className="text-4xl font-black text-[#1a1a1a] leading-[1.2]">
                          {selectedResource?.title}
                        </h2>

                        <div className="grid grid-cols-3 gap-6 bg-slate-50/50 rounded-[28px] p-8 border border-slate-100">
                          <div className="space-y-1">
                            <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest leading-none">
                              السعر الحالي
                            </p>
                            <p className="text-3xl font-black text-[#e77d16]">
                              {selectedResource?.price}{" "}
                              <span className="text-sm">ج.م</span>
                            </p>
                          </div>
                          <div className="space-y-1 border-r border-slate-200 pr-6">
                            <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest leading-none">
                              عدد الصفحات
                            </p>
                            <p className="text-2xl font-black text-[#1a1a1a]">
                              {selectedResource?.pages}{" "}
                              <span className="text-sm">صفحة</span>
                            </p>
                          </div>
                          <div className="space-y-1 border-r border-slate-200 pr-6">
                            <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest leading-none">
                              إجمالي التحميلات
                            </p>
                            <p className="text-2xl font-black text-[#1a1a1a]">
                              {selectedResource?.downloads}{" "}
                              <span className="text-sm">تحميل</span>
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-black text-xl text-[#1a1a1a]">
                          وصف المورد التعليمي
                        </h4>
                        <p className="text-muted-foreground font-bold leading-[1.8] text-[15px]">
                          هذا الكتاب الرقمي مخصص لطلاب المرحلة الثانوية، يتناول
                          شرحاً مفصلاً ومبسطاً لكافة أجزاء المنهج مع التركيز على
                          أهم النقاط الامتحانية والأسئلة الشائعة. تم إعداده
                          بعناية لضمان وصول الطالب للفهم العميق والدرجة
                          النهائية.
                        </p>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <Button className="h-14 px-10 gap-2 text-[16px] font-black rounded-2xl bg-primary text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-all shadow-lg hover:shadow-primary/20">
                          <Edit2 className="w-5 h-5" /> تعديل المورد
                        </Button>
                        <Button
                          variant="outline"
                          className="h-14 px-8 gap-2 border border-[#e4e7ec] hover:border-black/10 rounded-2xl text-[16px] font-black bg-white shadow-sm transition-all"
                        >
                          <Eye className="w-5 h-5" /> معاينة كطالب
                        </Button>
                        <Button
                          variant="ghost"
                          className="h-14 px-6 text-destructive hover:bg-destructive/5 rounded-2xl font-black mr-auto"
                        >
                          <Trash2 className="w-5 h-5" /> حذف
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* WALLET TAB */}
          {activeTab === "المحفظة والأرباح" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <PageHeading
                title="المحفظة المالية"
                subtitle="تتبع أرباحك وعمليت السحب الخاصة بك"
              />

              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-12 lg:col-span-4 space-y-6">
                  <Card className="bg-primary border-none rounded-[24px] p-8 shadow-[0_20px_50px_rgba(246,233,107,0.3)] relative overflow-hidden group">
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />
                    <div className="relative z-10 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="size-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                          <Wallet className="w-6 h-6 text-[#1a1a1a]" />
                        </div>
                        <Badge className="bg-[#1a1a1a] text-white border-none px-3 font-bold">
                          نشط
                        </Badge>
                      </div>
                      <div>
                        <p className="text-[14px] font-bold text-[#1a1a1a]/60 mb-1">
                          الرصيد المتاح حالياً
                        </p>
                        <h3 className="text-4xl font-black text-[#1a1a1a]">
                          28,400 <span className="text-xl">ج.م</span>
                        </h3>
                      </div>
                      <Button
                        variant="default"
                        className="w-full bg-[#1a1a1a] text-white hover:bg-black border-none h-12 rounded-xl shadow-none"
                        onClick={() => setShowWithdrawModal(true)}
                      >
                        طلب سحب الرصيد
                      </Button>
                    </div>
                  </Card>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-[24px] p-5 bg-white shadow-[0_4px_25px_rgba(0,0,0,0.03)] transition-all hover:shadow-md">
                      <p className="text-[11px] font-bold text-muted-foreground mb-1">
                        تم سحبه
                      </p>
                      <h4 className="text-lg font-black text-[#1a1a1a]">
                        15,200 ج.م
                      </h4>
                    </div>
                    <div className="rounded-[24px] p-5 bg-white shadow-[0_4px_25px_rgba(0,0,0,0.03)] transition-all hover:shadow-md">
                      <p className="text-[11px] font-bold text-muted-foreground mb-1">
                        قيد السحب
                      </p>
                      <h4 className="text-lg font-black text-orange-500">
                        2,000 ج.م
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-8">
                  <div className="bg-white rounded-2xl shadow-sm border border-[#eef0f2] overflow-hidden">
                    <div className="px-8 py-6 border-b border-sidebar-accent">
                      <h4 className="text-lg font-black text-[#1a1a1a]">
                        سجل المعاملات الأخيرة
                      </h4>
                    </div>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader className="bg-white border-b border-sidebar-accent">
                          <TableRow className="hover:bg-transparent border-none">
                            <TableHead className="px-8 h-14 text-[13px] font-bold text-[#1a1a1a] text-right">
                              المعاملة
                            </TableHead>
                            <TableHead className="px-8 h-14 text-[13px] font-bold text-[#1a1a1a] text-right">
                              المبلغ
                            </TableHead>
                            <TableHead className="px-8 h-14 text-[13px] font-bold text-[#1a1a1a] text-right">
                              الحالة
                            </TableHead>
                            <TableHead className="px-8 h-14 text-[13px] font-bold text-[#1a1a1a] text-right">
                              التاريخ
                            </TableHead>
                            <TableHead className="px-8 h-14 text-[13px] font-bold text-[#1a1a1a] text-right">
                              الوسيلة
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {walletTransactions.map((tx) => (
                            <TableRow
                              key={tx.id}
                              className="border-sidebar-accent hover:bg-gray-50/50 transition-colors"
                            >
                              <TableCell className="px-8 py-5">
                                <div className="flex items-center gap-3">
                                  <div
                                    className={cn(
                                      "size-9 rounded-xl flex items-center justify-center",
                                      tx.type === "سحب"
                                        ? "bg-red-50 text-red-500"
                                        : "bg-green-50 text-green-500",
                                    )}
                                  >
                                    {tx.type === "سحب" ? (
                                      <ArrowUpRight className="w-5 h-5 rotate-180" />
                                    ) : (
                                      <TrendingUp className="w-5 h-5" />
                                    )}
                                  </div>
                                  <span className="font-bold text-[15px]">
                                    {tx.type}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="px-8 py-5 font-black text-[16px] text-[#1a1a1a]">
                                {tx.amount} ج.م
                              </TableCell>
                              <TableCell className="px-8 py-5">
                                <Badge
                                  className={cn(
                                    "px-3.5 py-1.5 rounded-full text-[11px] font-bold border-none shadow-sm",
                                    tx.status === "مكتمل"
                                      ? "bg-green-50 text-green-600"
                                      : "bg-orange-50 text-orange-600",
                                  )}
                                >
                                  {tx.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="px-8 py-5 text-[14px] text-muted-foreground font-medium">
                                {tx.date}
                              </TableCell>
                              <TableCell className="px-8 py-5 text-[14px] text-muted-foreground font-medium">
                                {tx.method}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STUDENTS TAB */}
          {activeTab === "قائمة الطلاب" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <PageHeading
                  title="إدارة الطلاب"
                  subtitle="متابعة تقدم طلابك وتفاعلهم مع المحتوى"
                  className="mb-0"
                />

                <div className="flex bg-white border border-[#e4e7ec] rounded-[16px] p-1 shadow-sm">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-9 rounded-[12px] bg-[#f9fafb] font-bold"
                  >
                    كل الطلاب
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-9 rounded-[12px] text-muted-foreground"
                  >
                    النشطون
                  </Button>
                </div>
              </div>

              <div className="bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.03)] overflow-hidden">
                <Table>
                  <TableHeader className="bg-white border-b border-sidebar-accent">
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="px-8 h-16 text-[13px] font-bold text-[#1a1a1a] text-right">
                        الطالب
                      </TableHead>
                      <TableHead className="px-8 h-16 text-[13px] font-bold text-[#1a1a1a] text-right">
                        البريد الإلكتروني
                      </TableHead>
                      <TableHead className="px-8 h-16 text-[13px] font-bold text-[#1a1a1a] text-right">
                        نسبة التقدم
                      </TableHead>
                      <TableHead className="px-8 h-16 text-[13px] font-bold text-[#1a1a1a] text-right">
                        الكورسات
                      </TableHead>
                      <TableHead className="px-8 h-16 text-[13px] font-bold text-[#1a1a1a] text-right">
                        آخر ظهور
                      </TableHead>
                      <TableHead className="px-8 h-16 w-20"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentsData.map((student, i) => (
                      <TableRow
                        key={student.id}
                        className="border-sidebar-accent hover:bg-gray-50/50 group transition-colors"
                      >
                        <TableCell className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <div
                              className={cn(
                                "size-11 rounded-full flex items-center justify-center text-white font-black text-sm border-2 border-white shadow-sm",
                                i % 2 === 0
                                  ? "bg-accent"
                                  : "bg-primary text-[#1a1a1a]",
                              )}
                            >
                              {student.name[0]}
                            </div>
                            <span className="font-black text-[15px]">
                              {student.name}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="px-8 py-5 text-muted-foreground text-[14px] font-medium text-left">
                          {student.email}
                        </TableCell>
                        <TableCell className="px-8 py-5">
                          <div className="flex flex-col items-center gap-1.5">
                            <span className="text-[12px] font-bold text-[#1a1a1a]">
                              {student.progress}%
                            </span>
                            <Progress
                              value={student.progress}
                              className="w-24 h-1.5 bg-gray-100"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="px-8 py-5 font-bold text-[15px] text-[#1a1a1a]">
                          {student.courses} كورسات
                        </TableCell>
                        <TableCell className="px-8 py-5 text-muted-foreground text-[13px] font-semibold tracking-tight">
                          {student.lastActive}
                        </TableCell>
                        <TableCell className="px-8 py-5">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-9 w-9 rounded-xl hover:bg-primary hover:text-[#1a1a1a] transition-all shadow-sm bg-slate-50"
                              onClick={() => {
                                setSelectedStudent(student);
                                setShowStudentMessageModal(true);
                              }}
                            >
                              <MessageSquare className="w-4.5 h-4.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-9 w-9 rounded-xl hover:bg-black hover:text-white transition-all shadow-sm bg-slate-50"
                              onClick={() => {
                                setSelectedStudent(student);
                                setShowStudentDetailModal(true);
                              }}
                            >
                              <MoreHorizontal className="w-4.5 h-4.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          {/* RATINGS TAB */}
          {activeTab === "التقييمات" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <PageHeading
                  title="تقييمات الطلاب"
                  subtitle="ماذا يقول الطلاب عن كورساتك التعليمية"
                  className="mb-0"
                />

                <div className="bg-white rounded-[24px] flex items-center gap-6 px-8 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-black/1">
                  <div className="flex flex-col items-center">
                    <span className="text-3xl font-black text-[#1a1a1a]">
                      4.9
                    </span>
                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">
                      إجمالي التقييم
                    </span>
                  </div>
                  <div className="w-px h-10 bg-[#f5f5f5]" />
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="w-5 h-5 fill-primary text-primary"
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {[
                  {
                    name: "أحمد علي",
                    rate: 5,
                    comment:
                      "شرح ممتاز جداً ومبسط، وقدرت أفهم الأجزاء الصعبة اللي كانت واقفة معايا بقالها كتير. بجد شكراً جداً لحضرتك.",
                    time: "منذ ساعة",
                    course: "فيزياء الصف الثالث الثانوى",
                  },
                  {
                    name: "سارة محمود",
                    rate: 4,
                    comment:
                      "الكورس مفيد جداً بس ياريت يكون فيه تمارين أكتر على كل درس عشان المعلومة تثبت أكتر. بس الشرح نفسه تحفة.",
                    time: "منذ 5 ساعات",
                    course: "كيمياء عضوية - ثانوية عامة",
                  },
                  {
                    name: "يوسف حسن",
                    rate: 5,
                    comment:
                      "أفضل مدرس شفته بيشرح المادة دي، المبادئ الأساسية بقت سهلة جداً دلوقتى.",
                    time: "منذ يوم",
                    course: "فيزياء الصف الثالث الثانوى",
                  },
                ].map((rev, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-[28px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] transition-all group border border-black/1"
                  >
                    <div className="flex justify-between items-start mb-5">
                      <div className="flex items-center gap-5">
                        <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center font-black text-xl text-primary shadow-inner">
                          {rev.name[0]}
                        </div>
                        <div>
                          <h5 className="font-black text-[17px] text-[#1a1a1a]">
                            {rev.name}
                          </h5>
                          <p className="text-[13px] text-primary/60 font-bold">
                            {rev.course}
                          </p>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="flex gap-0.5 mb-2">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={cn(
                                "w-4 h-4",
                                s <= rev.rate
                                  ? "fill-primary text-primary"
                                  : "text-muted-foreground/20",
                              )}
                            />
                          ))}
                        </div>
                        <span className="text-[12px] text-muted-foreground font-semibold">
                          {rev.time}
                        </span>
                      </div>
                    </div>
                    <p className="text-[15px] text-[#4b5563] leading-relaxed pr-4 border-r-4 border-primary/20">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMMUNITY TAB */}
          {activeTab === "المجتمع" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <PageHeading
                  title="المجتمع التعليمي"
                  subtitle="تفاعل مع زملائك وطلابك في ساحة النقاش"
                  className="mb-0"
                />

                <Button
                  variant="default"
                  className="h-11 px-6 shadow-sm hover:shadow-none transition-all"
                >
                  <Plus className="w-5 h-5 ml-1" /> موضوع جديد
                </Button>
              </div>
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-12 lg:col-span-8 space-y-4">
                  {[
                    {
                      title:
                        "سؤال بخصوص المسألة رقم 5 في ملزمة الفيزياء الحديثة",
                      author: "محمود سعد",
                      replies: 12,
                      views: 145,
                      time: "منذ 10 دقائق",
                      pinned: true,
                      category: "استفسار",
                    },
                    {
                      title:
                        "موعد الحصة القادمة والمراجعة النهائية للفصل الأول",
                      author: "الأستاذ هشام",
                      replies: 85,
                      views: 1200,
                      time: "منذ ساعتين",
                      pinned: true,
                      category: "إعلان",
                    },
                    {
                      title: "كيفية المذاكرة الفعالة للفيزياء؟ شاركونا تجربتكم",
                      author: "أروى محمد",
                      replies: 4,
                      views: 89,
                      time: "منذ 5 ساعات",
                      pinned: false,
                      category: "نقاش",
                    },
                  ].map((post, i) => (
                    <div
                      key={i}
                      className={cn(
                        "cursor-pointer bg-white rounded-[28px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] transition-all group border border-transparent",
                        post.pinned && "border-primary/20 bg-primary/2",
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-muted-foreground">
                          {post.author[0]}
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-2">
                            {post.pinned && (
                              <Badge className="bg-primary text-[#1a1a1a] border-none text-[10px] font-bold px-2 h-5">
                                مثبت
                              </Badge>
                            )}
                            <Badge
                              variant="outline"
                              className="text-[10px] font-bold px-2 h-5 border-[#e4e7ec] text-muted-foreground"
                            >
                              {post.category}
                            </Badge>
                            <h4 className="font-bold text-[16px] text-[#1a1a1a] group-hover:text-primary transition-colors">
                              {post.title}
                            </h4>
                          </div>
                          <div className="flex gap-6 text-[12px] text-muted-foreground font-medium">
                            <span className="flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5" /> {post.author}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MessageSquare className="w-3.5 h-3.5 text-primary" />{" "}
                              {post.replies} رد
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Eye className="w-3.5 h-3.5" /> {post.views}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" /> {post.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="col-span-12 lg:col-span-4 space-y-6">
                  <Card className="rounded-[24px] bg-[#1a1a1a] text-white p-6 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
                    <CardHeader className="p-0 mb-6">
                      <CardTitle className="text-lg font-bold flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" /> الأوسمة
                        الرائجة
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="flex flex-wrap gap-2">
                        {[
                          "#فيزياء",
                          "#مراجعة",
                          "#سؤال_وجواب",
                          "#نصائح",
                          "#ثانوية_عامة",
                          "#تحفيز",
                        ].map((tag) => (
                          <Badge
                            key={tag}
                            className="bg-white/10 hover:bg-primary hover:text-[#1a1a1a] border-none text-[12px] py-1.5 px-3 transition-all cursor-pointer rounded-lg"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === "الإعدادات" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <PageHeading
                title="إعدادات الحساب"
                subtitle="تخصيص ملفك الشخصي وإدارة الأمان وإعدادات الدفع"
              />

              <div className="grid grid-cols-12 gap-10">
                <div className="col-span-12 lg:col-span-4">
                  <div className="rounded-[32px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.03)] p-10 space-y-8 flex flex-col items-center text-center border border-black/1">
                    <div className="relative group">
                      <div className="size-32 rounded-full border-4 border-primary/20 p-1 group-hover:border-primary transition-all duration-700">
                        <img
                          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher"
                          className="size-full rounded-full object-cover shadow-sm"
                          alt=""
                        />
                      </div>
                      <Button
                        size="icon"
                        className="absolute bottom-1.5 -right-1.5 size-10 rounded-full bg-[#1a1a1a] text-white hover:bg-black border-[3px] border-white shadow-lg transition-transform hover:scale-110"
                      >
                        <Camera className="w-5 h-5" />
                      </Button>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-2xl font-black text-[#1a1a1a]">
                        أ. هشام حسين
                      </h3>
                      <p className="text-[15px] text-muted-foreground font-bold leading-none">
                        أستاذ الفيزياء والبرمجة
                      </p>
                    </div>
                    <div className="flex gap-3 w-full">
                      <div className="flex-1 bg-slate-50 rounded-[20px] p-4 border border-slate-100/50">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">
                          المشتركين
                        </p>
                        <p className="text-[18px] font-black text-[#1a1a1a]">
                          1,240
                        </p>
                      </div>
                      <div className="flex-1 bg-slate-50 rounded-[20px] p-4 border border-slate-100/50">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">
                          التقييم
                        </p>
                        <p className="text-[18px] font-black text-[#1a1a1a]">
                          4.9
                        </p>
                      </div>
                    </div>
                    <Separator className="bg-[#f5f5f5]" />
                    <Button
                      variant="outline"
                      className="w-full text-destructive border-destructive/20 hover:bg-destructive/5 hover:border-destructive rounded-lg h-11 font-bold shadow-sm"
                      onClick={onLogout}
                    >
                      <LogOut className="w-4 h-4 ml-2" /> تسجيل الخروج
                    </Button>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-8 space-y-8">
                  <div className="rounded-[32px] bg-white shadow-[0_15px_50px_rgba(0,0,0,0.03)] p-10 space-y-10 border border-black/1">
                    <div className="flex flex-row items-center justify-between border-b border-[#f5f5f5] pb-6">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <User className="w-5 h-5 text-primary" />
                        </div>
                        <h4 className="text-lg font-black text-[#1a1a1a]">
                          المعلومات الأساسية
                        </h4>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-green-600 bg-green-50 border-green-100 px-3 py-1 font-bold"
                      >
                        موثق
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label className="text-[14px] font-black text-[#1a1a1a]">
                          الاسم الكامل
                        </Label>
                        <Input
                          defaultValue="هشام حسين"
                          className="rounded-lg border-[#d0d5dd] h-11 bg-white transition-all font-bold px-4"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[14px] font-black text-[#1a1a1a]">
                          البريد الإلكتروني
                        </Label>
                        <Input
                          defaultValue="hisham@tamayyoz.com"
                          className="rounded-lg border-[#d0d5dd] h-11 text-left bg-white transition-all font-bold px-4"
                        />
                      </div>
                      <div className="col-span-2 space-y-3">
                        <Label className="text-[14px] font-black text-[#1a1a1a]">
                          نبذة تعريفية
                        </Label>
                        <Textarea
                          defaultValue="أستاذ متخصص في تبسيط العلوم والبرمجة لأكثر من 10 سنوات، أؤمن بأن التعلم يجب أن يكون تجربة ممتعة وتفاعلية."
                          rows={4}
                          className="rounded-lg border-[#d0d5dd] resize-none bg-white transition-all font-bold p-4"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[32px] bg-white shadow-[0_15px_50px_rgba(0,0,0,0.03)] p-10 space-y-10 border border-black/1">
                    <div className="flex items-center gap-3 border-b border-[#f5f5f5] pb-6">
                      <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Lock className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="text-lg font-black text-[#1a1a1a]">
                        الأمان وكلمة المرور
                      </h4>
                    </div>
                    <div className="space-y-8">
                      <div className="space-y-3">
                        <Label className="text-[14px] font-black text-[#1a1a1a]">
                          كلمة المرور الحالية
                        </Label>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          className="rounded-lg border-[#d0d5dd] h-11 text-left bg-white transition-all px-4"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <Label className="text-[14px] font-black text-[#1a1a1a]">
                            كلمة المرور الجديدة
                          </Label>
                          <Input
                            type="password"
                            placeholder="••••••••"
                            className="rounded-lg border-[#d0d5dd] h-11 text-left bg-white transition-all px-4"
                          />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-[14px] font-black text-[#1a1a1a]">
                            تأكيد كلمة المرور
                          </Label>
                          <Input
                            type="password"
                            placeholder="••••••••"
                            className="rounded-lg border-[#d0d5dd] h-11 text-left bg-white transition-all px-4"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full h-11 rounded-lg bg-[#1a1a1a] text-white text-[15px] font-bold shadow-sm hover:bg-black transition-all gap-2">
                    <CheckCircle className="w-5 h-5" /> حفظ كافة التغييرات
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* === GLOBAL MODALS === */}

      {/* Withdraw Modal */}
      <Dialog open={showWithdrawModal} onOpenChange={setShowWithdrawModal}>
        <DialogContent className="sm:max-w-md rounded-[28px] p-8 border-none shadow-2xl">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-black text-[#1a1a1a]">
              طلب سحب رصيد
            </DialogTitle>
            <DialogDescription className="text-[14px] font-medium">
              أدخل البيانات المطلوبة لإتمام عملية السحب لوسيلتك المختارة
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 text-center shadow-inner">
              <p className="text-[11px] font-bold text-[#1a1a1a]/60 uppercase tracking-widest mb-1">
                الرصيد المتاح حالياً
              </p>
              <h4 className="text-3xl font-black text-[#1a1a1a]">28,400 ج.م</h4>
            </div>
            <div className="space-y-2.5">
              <Label className="text-[14px] font-bold text-[#1a1a1a]">
                القيمة المراد سحبها
              </Label>
              <Input
                type="number"
                placeholder="مثلاً: 5000"
                className="h-11 rounded-lg border-[#d0d5dd] font-bold px-4"
              />
            </div>
            <div className="space-y-3">
              <Label className="text-[14px] font-bold text-[#1a1a1a]">
                وسيلة السحب
              </Label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "vodafone", name: "فودافون كاش" },
                  { id: "instapay", name: "InstaPay" },
                  { id: "bank", name: "تحويل بنكي" },
                ].map((m) => (
                  <Button
                    key={m.id}
                    variant={withdrawalMethod === m.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setWithdrawalMethod(m.id)}
                    className={cn(
                      "h-10 rounded-lg text-[12px] font-bold transition-all",
                      withdrawalMethod === m.id
                        ? "bg-[#1a1a1a] text-white border-none shadow-md"
                        : "border-[#d0d5dd] hover:border-black/10",
                    )}
                  >
                    {m.name}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-2.5">
              <Label className="text-[14px] font-bold text-[#1a1a1a]">
                تفاصيل الحساب / الرقم
              </Label>
              <Input
                placeholder={
                  withdrawalMethod === "vodafone"
                    ? "رقم الهاتف..."
                    : "رقم الحساب أو الـ IBAN..."
                }
                className="h-11 rounded-lg border-[#d0d5dd] text-left px-4"
              />
            </div>
          </div>
          <DialogFooter className="mt-8">
            <Button
              className="w-full h-11 rounded-lg bg-[#344054] text-white text-[15px] hover:bg-black transition-all shadow-sm"
              onClick={() => {
                alert("تم تقديم طلب السحب بنجاح!");
                setShowWithdrawModal(false);
              }}
            >
              تأكيد سحب الرصيد الآن
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Student Detail Modal */}
      <Dialog
        open={showStudentDetailModal}
        onOpenChange={setShowStudentDetailModal}
      >
        <DialogContent className="sm:max-w-lg">
          {selectedStudent && (
            <>
              <DialogHeader className="mb-6">
                <div className="flex items-center gap-5">
                  <div className="size-16 rounded-full bg-primary border-4 border-white shadow-md flex items-center justify-center font-black text-2xl text-[#1a1a1a]">
                    {selectedStudent.name[0]}
                  </div>
                  <div>
                    <DialogTitle className="text-2xl font-black text-[#1a1a1a]">
                      {selectedStudent.name}
                    </DialogTitle>
                    <DialogDescription className="text-[14px] font-medium flex items-center gap-2">
                      <Shield className="w-3.5 h-3.5 text-green-500" /> طالب
                      موثق من المنصة
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <Card className="rounded-[20px] p-4 bg-slate-50 border-none">
                  <p className="text-[11px] font-bold text-muted-foreground uppercase mb-1">
                    نسبة التقدم
                  </p>
                  <h4 className="text-2xl font-black mb-2">
                    {selectedStudent.progress}%
                  </h4>
                  <Progress
                    value={selectedStudent.progress}
                    className="h-1.5 bg-white"
                  />
                </Card>
                <Card className="rounded-[20px] p-4 bg-slate-50 border-none">
                  <p className="text-[11px] font-bold text-muted-foreground uppercase mb-1">
                    إجمالي الكورسات
                  </p>
                  <h4 className="text-2xl font-black">
                    {selectedStudent.courses}
                  </h4>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    آخر تواجد: {selectedStudent.lastActive}
                  </p>
                </Card>
              </div>

              <div className="space-y-3 mb-8">
                <h4 className="font-bold text-[14px]">سجل النشاط الأخير</h4>
                {[
                  {
                    action: "أكمل الدرس الثالث: مقدمة في الكهربية",
                    time: "منذ ساعتين",
                  },
                  { action: "حصل على 9/10 في اختبار الفصل الأول", time: "أمس" },
                ].map((a, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3.5 rounded-xl bg-white border border-[#f0f0f0] text-[13px] font-medium shadow-sm"
                  >
                    <span className="text-[#1a1a1a]">{a.action}</span>
                    <span className="text-[11px] text-muted-foreground">
                      {a.time}
                    </span>
                  </div>
                ))}
              </div>

              <DialogFooter className="gap-3 sm:justify-center">
                <Button
                  variant="modal-action"
                  className="flex-1"
                  onClick={() => {
                    setShowStudentDetailModal(false);
                    setShowStudentMessageModal(true);
                  }}
                >
                  <MessageSquare className="w-4 h-4 ml-2" /> مراسلة الطالب
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 h-[48px] rounded-[10px] text-sm border-destructive/20 text-destructive hover:bg-destructive/5 hover:border-destructive transition-all"
                >
                  تجميد الحساب
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Student Message Modal */}
      <Dialog
        open={showStudentMessageModal}
        onOpenChange={setShowStudentMessageModal}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="mb-6 text-right">
            <DialogTitle className="text-2xl font-black text-[#1a1a1a]">
              إرسال رسالة مباشرة
            </DialogTitle>
            <DialogDescription className="text-[14px] font-medium">
              تواصل مع{" "}
              {selectedStudent && (
                <span className="text-primary font-bold">
                  {selectedStudent.name}
                </span>
              )}{" "}
              بشكل آمن ومباشر
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-5">
            <div className="space-y-2.5">
              <Label className="text-[14px] font-medium text-[#344054]">
                موضوع الرسالة
              </Label>
              <Input
                placeholder="مثلاً: تنبيه بخصوص التقدم في الكورس"
                className="h-11 rounded-lg border-[#d0d5dd] px-4"
              />
            </div>
            <div className="space-y-2.5">
              <Label className="text-[14px] font-medium text-[#344054]">
                محتوى الرسالة
              </Label>
              <Textarea
                rows={5}
                placeholder="اكتب نص رسالتك هنا بكل تفصيل..."
                className="rounded-lg border-[#d0d5dd] resize-none p-4"
              />
            </div>
          </div>
          <DialogFooter className="mt-8">
            <Button
              variant="modal-action"
              className="w-full"
              onClick={() => {
                alert("تم إرسال الرسالة بنجاح!");
                setShowStudentMessageModal(false);
              }}
            >
              <MessageSquare className="w-5 h-5 ml-2" /> إرسال الرسالة الآن
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Resource Upload Modal */}
      <Dialog open={showResourceModal} onOpenChange={setShowResourceModal}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader className="mb-8">
            <DialogTitle className="text-3xl font-black text-[#1a1a1a]">
              رفع مورد تعليمي جديد
            </DialogTitle>
            <DialogDescription className="text-[15px] font-bold text-muted-foreground">
              شارك كتبك، ملخصاتك، أو بنوك الأسئلة مع آلاف الطلاب
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label className="text-[14px] font-black text-[#1a1a1a]">
                  نوع المورد
                </Label>
                <Select defaultValue="course">
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="اختر نوع المورد" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">كتاب رقمي (PDF)</SelectItem>
                    <SelectItem value="video">فيديو تعليمي</SelectItem>
                    <SelectItem value="exam">بنك أسئلة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label className="text-[14px] font-black text-[#1a1a1a]">
                  عدد الصفحات
                </Label>
                <Input
                  type="number"
                  placeholder="24"
                  className="h-11 rounded-lg border-[#d0d5dd] bg-white transition-all font-bold px-4"
                />
              </div>
            </div>
            <div className="space-y-3">
              <Label className="text-[14px] font-black text-[#1a1a1a]">
                عنوان الكتاب / الملف
              </Label>
              <Input
                placeholder="مثلاً: المراجعة النهائية في الفيزياء الكهربية..."
                className="h-11 rounded-lg border-[#d0d5dd] bg-white transition-all font-bold px-4"
              />
            </div>
            <div className="space-y-3">
              <Label className="text-[14px] font-black text-[#1a1a1a]">
                وصف الملف
              </Label>
              <Textarea
                rows={3}
                placeholder="اشرح محتوى الملف وما سيستفيده الطالب..."
                className="rounded-lg border-[#d0d5dd] bg-white transition-all font-bold p-4 resize-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-6 items-end">
              <div className="space-y-3">
                <Label className="text-[14px] font-black text-[#1a1a1a]">
                  السعر الاسترشادي (ج.م)
                </Label>
                <Input
                  type="number"
                  placeholder="0"
                  className="h-11 rounded-lg border-[#d0d5dd] bg-white transition-all font-bold px-4"
                />
              </div>
              <div className="flex items-center justify-between px-5 bg-slate-50 rounded-lg border border-slate-100 h-11">
                <Label className="text-[13px] font-bold cursor-pointer text-[#344054]">
                  متاح مجاناً للجميع
                </Label>
                <Switch className="data-[state=checked]:bg-primary" />
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/10 border border-primary/20 shadow-sm">
              <div className="size-10 rounded-lg bg-white flex items-center justify-center shadow-sm">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-bold text-[#1a1a1a]">
                  حماية العلامة المائية
                </p>
                <p className="text-[11px] text-muted-foreground font-medium">
                  إضافة اسمك تلقائياً على كافة الصفحات
                </p>
              </div>
              <Switch
                defaultChecked
                className="data-[state=checked]:bg-[#1a1a1a]"
              />
            </div>
          </div>
          <DialogFooter className="mt-10 flex gap-4">
            <Button
              onClick={() => setShowResourceModal(false)}
              variant="ghost"
              className="flex-1 h-11 rounded-lg font-bold text-muted-foreground hover:bg-slate-50"
            >
              إلغاء
            </Button>
            <Button className="flex-2 h-11 rounded-lg bg-[#344054] text-white font-bold text-[15px] shadow-sm hover:bg-black transition-all gap-2">
              <Globe className="w-4 h-4" /> نشر للمكتبة الآن
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Exam Modal */}
      <Dialog open={showExamModal} onOpenChange={setShowExamModal}>
        <DialogContent className="sm:max-w-[540px] max-h-[90vh] overflow-y-auto">
          <DialogHeader className="sticky top-0 bg-white/95 backdrop-blur-md z-30">
            <DialogTitle className="text-[18px] font-bold text-[#101828]">
              منشئ الامتحانات الذكي
            </DialogTitle>
            <DialogDescription className="text-[14px] font-normal text-muted-foreground mt-1">
              قم ببناء بنك الأسئلة الخاص بك وحدد شروط النجاح
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-10">
            <div className="grid grid-cols-12 gap-5">
              <div className="col-span-12 flex flex-col gap-2 text-right">
                <Label className="text-[13px] font-bold text-[#364153]">
                  عنوان الامتحان
                </Label>
                <Input
                  placeholder="مثلاً: اختبار شامل على الفصل الأول (الفيزياء الكهربية)..."
                  value={examData.title}
                  onChange={(e) =>
                    setExamData({ ...examData, title: e.target.value })
                  }
                  className="h-11"
                />
              </div>
              <div className="col-span-6 flex flex-col gap-2 text-right">
                <Label className="text-[13px] font-bold text-[#364153]">
                  المدة الزمنية (دقيقة)
                </Label>
                <Input
                  type="number"
                  value={examData.duration}
                  onChange={(e) =>
                    setExamData({ ...examData, duration: +e.target.value })
                  }
                  className="h-11"
                />
              </div>
              <div className="col-span-6 flex flex-col gap-2 text-right">
                <Label className="text-[13px] font-bold text-[#364153]">
                  درجة النجاح (%)
                </Label>
                <Input
                  type="number"
                  value={examData.successScore}
                  onChange={(e) =>
                    setExamData({ ...examData, successScore: +e.target.value })
                  }
                  className="h-11"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-sidebar-border pb-6">
                <h4 className="text-lg font-extrabold flex items-center gap-3">
                  <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-4.5 h-4.5 text-primary" />
                  </div>
                  أسئلة الامتحان
                </h4>
                <Badge className="bg-[#161616] text-white rounded-full px-3 h-7 flex items-center font-bold text-[11px]">
                  {examData.questions.length} أسئلة
                </Badge>
              </div>

              <div className="space-y-6">
                {examData.questions.map((q, qi) => (
                  <div
                    key={q.id}
                    className="rounded-[16px] bg-white border border-[#f3f4f6] p-6 shadow-subtle space-y-5 relative group animate-in slide-in-from-right-4 duration-500"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="size-8 rounded-full bg-primary flex items-center justify-center text-[14px] font-bold text-[#161616] shadow-sm">
                          {qi + 1}
                        </span>
                        <h5 className="font-bold text-[16px] text-[#1a1a1a]">
                          السؤال رقم {qi + 1}
                        </h5>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive h-8 w-8 hover:bg-destructive/5 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <Input
                      placeholder="اكتب نص السؤال هنا بوضوح..."
                      value={q.text}
                      className="h-11 rounded-xl border-[#e2e8f0] bg-slate-50/10 transition-all font-bold px-4 text-[15px] focus-visible:ring-primary/20"
                      onChange={(e) => {
                        const qs = [...examData.questions];
                        qs[qi].text = e.target.value;
                        setExamData({ ...examData, questions: qs });
                      }}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      {q.options.map((opt: string, oi: number) => (
                        <div
                          key={oi}
                          className={cn(
                            "flex items-center gap-3 p-4 rounded-[16px] transition-all duration-300 border",
                            q.correct === oi
                              ? "bg-[#FFFDF0] border-primary shadow-[0_4px_12px_rgba(246,233,107,0.15)]"
                              : "bg-white border-[#f3f4f6] hover:border-slate-200",
                          )}
                        >
                          <div
                            className={cn(
                              "size-5 rounded-full flex items-center justify-center cursor-pointer transition-all border-2",
                              q.correct === oi
                                ? "bg-primary border-primary"
                                : "bg-white border-slate-300",
                            )}
                            onClick={() => {
                              const qs = [...examData.questions];
                              qs[qi].correct = oi;
                              setExamData({ ...examData, questions: qs });
                            }}
                          >
                            {q.correct === oi && (
                              <div className="size-2 rounded-full bg-[#161616]" />
                            )}
                          </div>
                          <Input
                            placeholder={`الاختيار ${oi + 1}`}
                            value={opt}
                            className="h-9 text-[14px] border-none bg-transparent focus-visible:ring-0 p-0 font-medium text-[#161616]"
                            onChange={(e) => {
                              const qs = [...examData.questions];
                              qs[qi].options[oi] = e.target.value;
                              setExamData({ ...examData, questions: qs });
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <Button
                  variant="outline"
                  className="w-full h-11 rounded-[16px] border-dashed border border-[#f3f4f6] hover:border-primary/40 hover:bg-primary/5 text-primary/80 font-bold text-[14px] gap-2 transition-all"
                  onClick={() =>
                    setExamData({
                      ...examData,
                      questions: [
                        ...examData.questions,
                        {
                          id: Date.now(),
                          text: "",
                          type: "MCQ",
                          score: 1,
                          options: ["", "", "", ""],
                          correct: 0,
                        },
                      ],
                    })
                  }
                >
                  <Plus className="w-4 h-4" /> إضافة سؤال جديد للامتحان
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter className="mt-12 sticky bottom-0 bg-white/95 backdrop-blur-md pt-6 border-t border-sidebar-border/50 flex flex-col gap-6">
            <Button
              variant="modal-action"
              className="w-full max-w-[350px] mx-auto h-12"
              onClick={handleSaveExam}
              disabled={isSaving}
            >
              {isSaving && (
                <span className="w-4 h-4 border-2 border-current/20 border-t-current rounded-full animate-spin ml-1" />
              )}
              <CheckCircle className="w-4 h-4 ml-2" /> اعتمادونشر الامتحان الآن
            </Button>
            <Button
              onClick={() => setShowExamModal(false)}
              variant="ghost"
              className="text-muted-foreground hover:bg-slate-50 font-bold mx-auto"
            >
              حفظ كمسودة وإغلاق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Lesson Edit Modal */}
      <Dialog open={showLessonModal} onOpenChange={setShowLessonModal}>
        <DialogContent className="sm:max-w-xl rounded-[32px] p-10 border-none shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
          <DialogHeader className="mb-10">
            <DialogTitle className="text-3xl font-black text-[#1a1a1a]">
              تعديل بيانات الدرس
            </DialogTitle>
            <DialogDescription className="text-[15px] font-bold text-muted-foreground">
              حدث محتوى الدرس، الروابط، أو الملفات المرفقة
            </DialogDescription>
          </DialogHeader>
          {editingLesson && (
            <div className="space-y-8">
              <div className="space-y-3">
                <Label className="text-[14px] font-black text-[#1a1a1a]">
                  عنوان الدرس
                </Label>
                <Input
                  defaultValue={editingLesson.title}
                  className="h-11 rounded-lg border-[#d0d5dd] bg-white transition-all font-bold px-4"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[14px] font-black text-[#1a1a1a]">
                  رابط الفيديو (YouTube/Vimeo)
                </Label>
                <div className="relative">
                  <Video className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="https://youtube.com/watch?v=..."
                    className="h-11 rounded-lg border-[#d0d5dd] bg-white transition-all font-bold pl-12 pr-4 text-left"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label className="text-[14px] font-black text-[#1a1a1a]">
                  تحديث الملفات المرفقة
                </Label>
                <div className="border-2 border-dashed border-slate-100 rounded-[28px] p-12 text-center bg-slate-50/30 hover:bg-slate-50 hover:border-primary/40 transition-all cursor-pointer group shadow-inner">
                  <div className="size-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Plus className="w-7 h-7 text-primary" />
                  </div>
                  <p className="text-[15px] font-black text-[#1a1a1a]">
                    اسحب الملفات هنا أو انقر للرفع
                  </p>
                  <p className="text-[12px] text-muted-foreground font-medium mt-1">
                    PDF, DOCX, Video (Max 50MB)
                  </p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter className="mt-10 flex gap-4">
            <Button
              onClick={() => setShowLessonModal(false)}
              variant="ghost"
              className="flex-1 h-11 rounded-lg font-bold text-muted-foreground hover:bg-slate-50"
            >
              إلغاء
            </Button>
            <Button
              className="flex-2 h-11 rounded-lg bg-[#1a1a1a] text-white font-bold text-[15px] shadow-sm hover:bg-black transition-all"
              onClick={() => setShowLessonModal(false)}
            >
              حفظ التعديلات الحالية
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TeacherDashboard;
