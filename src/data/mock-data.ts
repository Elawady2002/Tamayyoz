// Mock data for the entire dashboard
export const revenueData = [
  { day: 'السبت', amount: 4000 },
  { day: 'الأحد', amount: 3000 },
  { day: 'الإثنين', amount: 5000 },
  { day: 'الثلاثاء', amount: 2780 },
  { day: 'الأربعاء', amount: 1890 },
  { day: 'الخميس', amount: 2390 },
  { day: 'الجمعة', amount: 3490 },
]

export const initialQuestions = [
  { id: 1, user: 'سارة خالد', question: 'هل يمكنني استخدام Expo في المشروع النهائي؟', time: 'منذ 10 دقائق', course: 'React Native' },
  { id: 2, user: 'محمد علي', question: 'واجهت مشكلة في تثبيت Node.js على ويندوز 11', time: 'منذ 25 دقيقة', course: 'Node.js' },
]

export const initialSales = [
  { id: 1, user: 'ياسين محمود', course: 'React Native', price: '450 ج.م', time: 'منذ دقيقتين' },
  { id: 2, user: 'ليلى إبراهيم', course: 'التصميم الجرافيكي', price: '300 ج.م', time: 'منذ 15 دقيقة' },
  { id: 3, user: 'عمر حسن', course: 'React Native', price: '450 ج.م', time: 'منذ 40 دقيقة' },
]

export const initialCourses = [
  {
    id: 1,
    title: 'تطوير تطبيقات الموبايل باستخدام React Native',
    students: 450,
    price: '12,500',
    status: 'منشور',
    progress: 82,
    rating: 4.9,
    sales: '45,200',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'أساسيات التصميم الجرافيكي للمبتدئين',
    students: 320,
    price: '8,400',
    status: 'مسودة',
    progress: 65,
    rating: 4.7,
    sales: '28,400',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'تطوير المواقع باستخدام Next.js 14',
    students: 120,
    price: '15,000',
    status: 'منشور',
    progress: 45,
    rating: 4.8,
    sales: '18,000',
    image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'دورة الأمن السيبراني الشاملة',
    students: 890,
    price: '9,900',
    status: 'منشور',
    progress: 90,
    rating: 4.9,
    sales: '88,110',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'الذكاء الاصطناعي وتعلم الآلة',
    students: 210,
    price: '22,000',
    status: 'تحت المراجعة',
    progress: 30,
    rating: 4.6,
    sales: '46,200',
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'أساسيات لغة Python للمبتدئين',
    students: 1540,
    price: '4,500',
    status: 'منشور',
    progress: 95,
    rating: 4.9,
    sales: '69,300',
    image: 'https://images.unsplash.com/photo-1526374865547-75881371883e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 7,
    title: 'إدارة المشاريع الإحترافية PMP',
    students: 65,
    price: '35,000',
    status: 'مسودة',
    progress: 10,
    rating: 4.5,
    sales: '2,275',
    image: 'https://images.unsplash.com/photo-1454165833767-02acd350c2b8?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 8,
    title: 'التسويق الرقمي عبر منصات التواصل',
    students: 430,
    price: '6,200',
    status: 'منشور',
    progress: 77,
    rating: 4.7,
    sales: '26,660',
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=2070&auto=format&fit=crop'
  },
]

export const digitalLibraryResources = [
  { id: 1, title: 'ملخص الكيمياء الشامل - الصف الثالث الثانوي', type: 'ملخص', format: 'PDF', size: '12.5 MB', downloads: 1240, sales: 890, price: 150, pages: 128, status: 'منشور', date: '2024-03-20', image: 'https://images.unsplash.com/photo-1532012197267-da84d098e511?q=80&w=2000&auto=format&fit=crop' },
  { id: 2, title: 'بنك أسئلة الفيزياء الحديثة - 2000 سؤال مجاب', type: 'ملزمة', format: 'PDF', size: '24.8 MB', downloads: 3890, sales: 2100, price: 200, pages: 250, status: 'منشور', date: '2024-03-18', image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2000&auto=format&fit=crop' },
  { id: 3, title: 'كتاب المثالي في الرياضيات - الفرع الأدبي', type: 'كتاب', format: 'PDF', size: '32.1 MB', downloads: 850, sales: 420, price: 180, pages: 320, status: 'منشور', date: '2024-03-15', image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=2000&auto=format&fit=crop' },
  { id: 4, title: 'توقعات ليلة الامتحان - اللغة العربية', type: 'ملخص', format: 'PDF', size: '5.5 MB', downloads: 5400, sales: 4800, price: 100, pages: 32, status: 'منشور', date: '2024-03-10', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2000&auto=format&fit=crop' },
  { id: 5, title: 'موجز الأحياء - المرحلة الثانوية', type: 'ملخص', format: 'PDF', size: '8.2 MB', downloads: 920, sales: 0, price: 0, pages: 84, status: 'مسودة', date: '2024-03-05', image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2000&auto=format&fit=crop' },
]

export const walletTransactions = [
  { id: 1, type: 'سحب', amount: '5,000', status: 'مكتمل', date: '2024-03-25', method: 'فودافون كاش' },
  { id: 2, type: 'إيداع مبيعات', amount: '12,400', status: 'مكتمل', date: '2024-03-24', method: 'مبيعات الكورسات' },
  { id: 3, type: 'سحب', amount: '2,000', status: 'قيد المراجعة', date: '2024-03-22', method: 'بنك مصر' },
]

export const studentsData = [
  { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', progress: 85, lastActive: 'منذ ساعة', courses: 2 },
  { id: 2, name: 'منى أحمد', email: 'mona@example.com', progress: 40, lastActive: 'منذ 3 ساعات', courses: 1 },
  { id: 3, name: 'يوسف علي', email: 'youssef@example.com', progress: 100, lastActive: 'منذ يوم', courses: 3 },
  { id: 4, name: 'رنا محمود', email: 'rana@example.com', progress: 15, lastActive: 'منذ 5 دقائق', courses: 1 },
]

export const navItems = [
  { icon: 'LayoutDashboard', name: 'الرئيسية' },
  { icon: 'BookOpen', name: 'إدارة الكورسات' },
  { icon: 'Library', name: 'المكتبة الرقمية' },
  { icon: 'Wallet', name: 'المحفظة والأرباح' },
  { icon: 'Users', name: 'قائمة الطلاب' },
  { icon: 'Star', name: 'التقييمات' },
  { icon: 'MessageSquare', name: 'المجتمع' },
  { icon: 'Settings', name: 'الإعدادات' },
] as const

export const initialCurriculum = [
  { id: 101, section: 'المقدمة والأساسيات', lessons: [{ id: 1, title: 'مرحباً بك في الكورس', duration: '5:20' }, { id: 2, title: 'تجهيز بيئة العمل', duration: '12:45' }] },
  { id: 102, section: 'بناء أول تطبيق', lessons: [{ id: 3, title: 'هيكلية المشروع', duration: '08:15' }, { id: 4, title: 'التعامل مع الخاصيات', duration: '15:30' }] },
]
