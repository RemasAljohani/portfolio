/* ===============================================================
   projects.js = بيانات المشاريع التقنية فقط (منفصلة عن كود العرض).
   cat = تصنيف المشروع (يُستخدم في أزرار التصفية). أضيفي مشروعًا جديدًا
   بنسخ كتلة موجودة وتعديلها؛ وأي تصنيف جديد أضيفيه في PROJECT_CATS.
   =============================================================== */
const PROJECT_CATS = [
  { id: "net", t: "أمن الشبكات" },
  { id: "crypto", t: "التشفير" },
  { id: "sys", t: "الأنظمة" },
  { id: "ai", t: "الذكاء الاصطناعي" },
];
const PROJECTS = [
  {
    t: "Secure Academic Diploma Verification System",
    cat: "crypto",
    r: "قائدة اختبار وتقييم الأمان",
    d: "نظام رقمي آمن للتحقق من الشهادات الأكاديمية باستخدام التوقيعات الرقمية RSA والتجزئة SHA-3. مسؤوليتي تقييم عمليات التحقق التشفيري.",
    tags: ["RSA", "SHA-3"],
  },
  {
    t: "Network Security Project",
    cat: "net",
    r: "مطورة المشروع ومحللة أمنية",
    d: "مشروع في أمن الشبكات، وتوثيقه متاح على GitHub.",
    tags: ["Network Security"],
    link: "https://github.com/RemasAljohani/Network-security-project",
  },
  {
    t: "Rafeeq (رفيق)",
    cat: "ai",
    r: "مشروع التخرج",
    st: "قيد التطوير منذ مايو",
    d: "مشروع قيد التطوير يهدف إلى اكتشاف رسائل التصيد النصية (Smishing) بالتعلم العميق على الجهاز نفسه، وبتصميم سهل الاستخدام.",
    tags: ["Deep Learning", "On-Device"],
  },
  {
    t: "Windows & Linux Security Hardening",
    cat: "sys",
    r: "مطورة المشروع ومحللة أمنية",
    d: "تأمين وتقوية أنظمة ويندوز ولينكس بتطبيق إعدادات أمنية وأفضل ممارسات التقوية، ومراجعة ضوابط أمن الشبكة لتقليل سطح الهجوم.",
    tags: ["Hardening", "Windows", "Linux"],
  },
  {
    t: "Pi-hole DNS Filtering & Virtualized Network Lab",
    cat: "net",
    r: "مطورة المشروع",
    d: "إعداد Pi-hole على جهاز Ubuntu افتراضي لتصفية طلبات DNS وحجب النطاقات الإعلانية، مع ضبط إعدادات DNS على نظام Windows واختبار فعالية التصفية داخل بيئة افتراضية.",
    tags: ["Pi-hole", "Ubuntu VM", "DNS"],
    link: "https://github.com/RemasAljohani/pihole-ADblocking-lab",
  },
];
