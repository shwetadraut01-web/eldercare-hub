// ============================================================
// ElderCare Hub - Demo Data, Fall Logic & EN/JP Translations
// Pure JavaScript, no backend, no database, no login.
// ============================================================

export const PROJECT_LINKS = {
  repoUrl: "https://github.com/shwetadraut01-web/eldercare-hub",
  liveDemoUrl: "https://eldercare-orpin.vercel.app",
  videoUrl: "",
};

// Demo Elderly Profile & Vitals Snapshots (cycled by "Try with Demo Data")
export const ELDERLY_PROFILE = {
  name: {
    en: "Demo - Sato Hanako",
    ja: "デモ - 佐藤 花子（さとう はなこ）",
  },
  age: 78,
  location: {
    en: "Home",
    ja: "自宅",
  },
  avatar: "/sato-hanako.jpg",
};

export const DEMO_VITALS_SNAPSHOTS = [
  {
    id: "morning",
    label: { en: "Morning Check (08:30)", ja: "朝の計測（08:30）" },
    heartRate: 72,
    bloodPressure: "118 / 76",
    steps: 1450,
    sleep: "7.5",
  },
  {
    id: "afternoon",
    label: { en: "Afternoon Walk (14:15)", ja: "午後の散歩後（14:15）" },
    heartRate: 78,
    bloodPressure: "124 / 78",
    steps: 4280,
    sleep: "7.5",
  },
  {
    id: "evening",
    label: { en: "Evening Rest (19:45)", ja: "夜の安静時（19:45）" },
    heartRate: 68,
    bloodPressure: "116 / 74",
    steps: 5640,
    sleep: "8.0",
  },
];

// Emergency Contacts (Demo Family & Hospital — country-neutral placeholders)
export const EMERGENCY_CONTACTS = [
  {
    id: "son",
    role: { en: "Son", ja: "長男" },
    name: { en: "Kenji Sato", ja: "佐藤 健二" },
    phone: "+00-000-000-0101",
    relation: { en: "Primary Family Contact", ja: "第一緊急連絡先（家族）" },
  },
  {
    id: "daughter",
    role: { en: "Daughter", ja: "長女" },
    name: { en: "Yumi Takahashi", ja: "高橋 由美" },
    phone: "+00-000-000-0102",
    relation: { en: "Secondary Family Contact", ja: "第二緊急連絡先（家族）" },
  },
  {
    id: "hospital",
    role: { en: "Nearest Hospital", ja: "最寄りの病院" },
    name: { en: "Central Senior Care Hospital", ja: "中央シニアケア病院" },
    phone: "+00-000-000-0119",
    relation: { en: "24/7 Emergency Department", ja: "24時間救急対応" },
  },
];

// Initial Demo Alert Log
export const INITIAL_ALERT_LOG = [
  {
    id: "init-1",
    time: "08:05 AM",
    type: "medicine",
    alert: {
      en: "Morning medicine taken on time",
      ja: "朝のお薬を時間通りに服用しました",
    },
    toWhom: {
      en: "Family Dashboard",
      ja: "ご家族ダッシュボード",
    },
  },
  {
    id: "init-2",
    time: "Yesterday, 07:42 PM",
    type: "safe",
    alert: {
      en: "Daily safety check completed (No fall detected)",
      ja: "本日の安全確認完了（転倒検知なし）",
    },
    toWhom: {
      en: "Son, Daughter",
      ja: "長男・長女",
    },
  },
];

// Medicine Schedule (3 times daily; auto-shows Missed in RED if overdue and not taken)
export const INITIAL_MEDICINES = [
  {
    id: "morning",
    slot: { en: "Morning", ja: "朝" },
    timeLabel: "08:00",
    hour: 8,
    minute: 0,
    medicineName: {
      en: "Blood Pressure Tablet",
      ja: "血圧のお薬（降圧剤）",
    },
    dosage: { en: "1 tablet after breakfast", ja: "朝食後 1錠" },
    status: "pending",
  },
  {
    id: "afternoon",
    slot: { en: "Afternoon", ja: "昼" },
    timeLabel: "13:00",
    hour: 13,
    minute: 0,
    medicineName: {
      en: "Vitamin D Supplement",
      ja: "ビタミンD サプリメント",
    },
    dosage: { en: "1 capsule after lunch", ja: "昼食後 1粒" },
    status: "pending",
  },
  {
    id: "night",
    slot: { en: "Night", ja: "夜" },
    timeLabel: "20:00",
    hour: 20,
    minute: 0,
    medicineName: {
      en: "Calcium & Evening Care",
      ja: "カルシウム・夜のお薬",
    },
    dosage: { en: "1 tablet after dinner", ja: "夕食後 1錠" },
    status: "pending",
  },
];

// Daily Routine Checkboxes
export const INITIAL_ROUTINE = [
  { id: "wake", label: { en: "Wake up", ja: "起床" }, time: "06:30", done: true },
  { id: "breakfast", label: { en: "Breakfast", ja: "朝食" }, time: "07:30", done: true },
  { id: "walk", label: { en: "Walk", ja: "お散歩" }, time: "10:00", done: false },
  { id: "medicine", label: { en: "Medicine", ja: "お薬" }, time: "08:00 / 13:00 / 20:00", done: false },
  { id: "sleep", label: { en: "Sleep", ja: "就寝" }, time: "21:30", done: false },
];

// Helper Booking Directory (18 helpers across 6 service categories)
export const HELPER_CATEGORIES = [
  { id: "all", label: { en: "All", ja: "すべて" } },
  { id: "Cleaning", label: { en: "Cleaning", ja: "お掃除" } },
  { id: "Grocery", label: { en: "Grocery", ja: "買い物" } },
  { id: "Laundry", label: { en: "Laundry", ja: "洗濯" } },
  { id: "Personal Care", label: { en: "Personal Care", ja: "生活介助" } },
  { id: "Companionship", label: { en: "Companionship", ja: "見守り・話し相手" } },
  { id: "Other", label: { en: "Other", ja: "その他" } },
];

// Home City Options in Maharashtra, India (for helper distance & route tracking)
export const MAHARASHTRA_HOME_CITIES = [
  { id: "pune", name: { en: "Pune, Maharashtra", ja: "プネー（マハーラーシュトラ州）" }, lat: 18.5204, lng: 73.8567 },
  { id: "mumbai", name: { en: "Mumbai, Maharashtra", ja: "ムンバイ（マハーラーシュトラ州）" }, lat: 19.076, lng: 72.8777 },
  { id: "nagpur", name: { en: "Nagpur, Maharashtra", ja: "ナーグプル（マハーラーシュトラ州）" }, lat: 21.1458, lng: 79.0882 },
  { id: "nashik", name: { en: "Nashik, Maharashtra", ja: "ナーシク（マハーラーシュトラ州）" }, lat: 19.9975, lng: 73.7898 },
  { id: "thane", name: { en: "Thane, Maharashtra", ja: "ターネー（マハーラーシュトラ州）" }, lat: 19.2183, lng: 72.9781 },
  { id: "kolhapur", name: { en: "Kolhapur, Maharashtra", ja: "コルハープル（マハーラーシュトラ州）" }, lat: 16.705, lng: 74.2433 },
];

// Helper Booking Directory (18 helpers across Maharashtra, India — INR currency)
export const HELPERS_DIRECTORY = [
  // Cleaning (3)
  {
    id: "h-1",
    name: { en: "Rohan Mehta", ja: "ロハン・メータ" },
    service: "Cleaning",
    city: "Pune",
    area: { en: "Pune, Maharashtra", ja: "プネー（マハーラーシュトラ州）" },
    lat: 18.5204,
    lng: 73.8567,
    rate: "₹250 / hr",
    rateValue: 250,
    rating: "4.7",
    experience: { en: "5 yrs exp", ja: "経験5年" },
  },
  {
    id: "h-2",
    name: { en: "Meera Deshmukh", ja: "ミーラ・デシュムク" },
    service: "Cleaning",
    city: "Thane",
    area: { en: "Thane, Maharashtra", ja: "ターネー（マハーラーシュトラ州）" },
    lat: 19.2183,
    lng: 72.9781,
    rate: "₹280 / hr",
    rateValue: 280,
    rating: "4.9",
    experience: { en: "6 yrs exp", ja: "経験6年" },
  },
  {
    id: "h-3",
    name: { en: "Vikram Shinde", ja: "ヴィクラム・シンデ" },
    service: "Cleaning",
    city: "Solapur",
    area: { en: "Solapur, Maharashtra", ja: "ソラプール（マハーラーシュトラ州）" },
    lat: 17.6599,
    lng: 75.9064,
    rate: "₹220 / hr",
    rateValue: 220,
    rating: "4.6",
    experience: { en: "4 yrs exp", ja: "経験4年" },
  },
  // Grocery (3)
  {
    id: "h-4",
    name: { en: "Anita Sharma", ja: "アニタ・シャルマ" },
    service: "Grocery",
    city: "Mumbai",
    area: { en: "Mumbai, Maharashtra", ja: "ムンバイ（マハーラーシュトラ州）" },
    lat: 19.076,
    lng: 72.8777,
    rate: "₹200 / hr",
    rateValue: 200,
    rating: "4.9",
    experience: { en: "4 yrs exp", ja: "経験4年" },
  },
  {
    id: "h-5",
    name: { en: "Prakash More", ja: "プラカーシュ・モレ" },
    service: "Grocery",
    city: "Navi Mumbai",
    area: { en: "Navi Mumbai, Maharashtra", ja: "ナビムンバイ（マハーラーシュトラ州）" },
    lat: 19.033,
    lng: 73.0297,
    rate: "₹210 / hr",
    rateValue: 210,
    rating: "4.7",
    experience: { en: "3 yrs exp", ja: "経験3年" },
  },
  {
    id: "h-6",
    name: { en: "Pooja Sawant", ja: "プージャ・サワント" },
    service: "Grocery",
    city: "Satara",
    area: { en: "Satara, Maharashtra", ja: "サターラー（マハーラーシュトラ州）" },
    lat: 17.6805,
    lng: 74.0183,
    rate: "₹180 / hr",
    rateValue: 180,
    rating: "4.8",
    experience: { en: "5 yrs exp", ja: "経験5年" },
  },
  // Laundry (3)
  {
    id: "h-7",
    name: { en: "Sunil Rao", ja: "スニル・ラオ" },
    service: "Laundry",
    city: "Nagpur",
    area: { en: "Nagpur, Maharashtra", ja: "ナーグプル（マハーラーシュトラ州）" },
    lat: 21.1458,
    lng: 79.0882,
    rate: "₹180 / hr",
    rateValue: 180,
    rating: "4.5",
    experience: { en: "3 yrs exp", ja: "経験3年" },
  },
  {
    id: "h-8",
    name: { en: "Neha Jadhav", ja: "ネハ・ジャダヴ" },
    service: "Laundry",
    city: "Amravati",
    area: { en: "Amravati, Maharashtra", ja: "アムラーワティー（マハーラーシュトラ州）" },
    lat: 20.9374,
    lng: 77.7796,
    rate: "₹170 / hr",
    rateValue: 170,
    rating: "4.8",
    experience: { en: "5 yrs exp", ja: "経験5年" },
  },
  {
    id: "h-9",
    name: { en: "Deepak Pawar", ja: "ディーパク・パワール" },
    service: "Laundry",
    city: "Sangli",
    area: { en: "Sangli, Maharashtra", ja: "サングリー（マハーラーシュトラ州）" },
    lat: 16.8524,
    lng: 74.5815,
    rate: "₹180 / hr",
    rateValue: 180,
    rating: "4.6",
    experience: { en: "4 yrs exp", ja: "経験4年" },
  },
  // Personal Care (3)
  {
    id: "h-10",
    name: { en: "Kavita Patil", ja: "カビタ・パティル" },
    service: "Personal Care",
    city: "Nashik",
    area: { en: "Nashik, Maharashtra", ja: "ナーシク（マハーラーシュトラ州）" },
    lat: 19.9975,
    lng: 73.7898,
    rate: "₹300 / hr",
    rateValue: 300,
    rating: "4.8",
    experience: { en: "7 yrs exp", ja: "経験7年" },
  },
  {
    id: "h-11",
    name: { en: "Asha Bhosale", ja: "アーシャ・ボサレ" },
    service: "Personal Care",
    city: "Aurangabad",
    area: { en: "Chhatrapati Sambhajinagar, MH", ja: "チャトラパティ・サンバジナガル" },
    lat: 19.8762,
    lng: 75.3433,
    rate: "₹320 / hr",
    rateValue: 320,
    rating: "4.9",
    experience: { en: "8 yrs exp", ja: "経験8年" },
  },
  {
    id: "h-12",
    name: { en: "Sandeep Gokhale", ja: "サンディープ・ゴカレ" },
    service: "Personal Care",
    city: "Kalyan",
    area: { en: "Kalyan, Maharashtra", ja: "カリヤーン（マハーラーシュトラ州）" },
    lat: 19.2403,
    lng: 73.1305,
    rate: "₹310 / hr",
    rateValue: 310,
    rating: "4.8",
    experience: { en: "6 yrs exp", ja: "経験6年" },
  },
  // Companionship (3)
  {
    id: "h-13",
    name: { en: "Rajesh Kulkarni", ja: "ラジェシュ・クルカルニ" },
    service: "Companionship",
    city: "Kolhapur",
    area: { en: "Kolhapur, Maharashtra", ja: "コルハープル（マハーラーシュトラ州）" },
    lat: 16.705,
    lng: 74.2433,
    rate: "₹220 / hr",
    rateValue: 220,
    rating: "4.6",
    experience: { en: "5 yrs exp", ja: "経験5年" },
  },
  {
    id: "h-14",
    name: { en: "Swati Chavan", ja: "スワティ・チャヴァン" },
    service: "Companionship",
    city: "Ahmednagar",
    area: { en: "Ahilyanagar, Maharashtra", ja: "アヒリヤナガル（マハーラーシュトラ州）" },
    lat: 19.0948,
    lng: 74.748,
    rate: "₹240 / hr",
    rateValue: 240,
    rating: "4.9",
    experience: { en: "6 yrs exp", ja: "経験6年" },
  },
  {
    id: "h-15",
    name: { en: "Imran Shaikh", ja: "イムラン・シェイク" },
    service: "Companionship",
    city: "Jalgaon",
    area: { en: "Jalgaon, Maharashtra", ja: "ジャルガオン（マハーラーシュトラ州）" },
    lat: 21.0077,
    lng: 75.5626,
    rate: "₹210 / hr",
    rateValue: 210,
    rating: "4.7",
    experience: { en: "4 yrs exp", ja: "経験4年" },
  },
  // Other (3)
  {
    id: "h-16",
    name: { en: "Sneha Joshi", ja: "スネハ・ジョシ" },
    service: "Other",
    city: "Pimpri-Chinchwad",
    area: { en: "Pimpri-Chinchwad, Maharashtra", ja: "ピンプリー・チンチワッド" },
    lat: 18.6298,
    lng: 73.7997,
    rate: "₹150 / hr",
    rateValue: 150,
    rating: "4.4",
    experience: { en: "3 yrs exp", ja: "経験3年" },
  },
  {
    id: "h-17",
    name: { en: "Nikhil Mane", ja: "ニキル・マネ" },
    service: "Other",
    city: "Nanded",
    area: { en: "Nanded, Maharashtra", ja: "ナンデード（マハーラーシュトラ州）" },
    lat: 19.1383,
    lng: 77.321,
    rate: "₹190 / hr",
    rateValue: 190,
    rating: "4.7",
    experience: { en: "4 yrs exp", ja: "経験4年" },
  },
  {
    id: "h-18",
    name: { en: "Priya Kamble", ja: "プリヤ・カンブレ" },
    service: "Other",
    city: "Ratnagiri",
    area: { en: "Ratnagiri, Maharashtra", ja: "ラトナギリ（マハーラーシュトラ州）" },
    lat: 16.9902,
    lng: 73.312,
    rate: "₹200 / hr",
    rateValue: 200,
    rating: "4.8",
    experience: { en: "5 yrs exp", ja: "経験5年" },
  },
];

// Medicine Identification Sample Metadata
export const SAMPLE_MEDICINE_INFO = {
  name: { en: "Paracetamol", ja: "パラセタモール（アセトアミノフェン）" },
  dosage: { en: "500 mg (typical adult tablet)", ja: "500 mg（一般的な成人用錠剤）" },
  usage: {
    en: ["Pain relief", "Fever reduction", "Mild cold and flu relief"],
    ja: ["痛みの緩和", "解熱", "軽い風邪症状の緩和"],
  },
  sideEffects: {
    en: ["Rash (rare)", "Nausea", "Upset stomach"],
    ja: ["発疹（まれ）", "吐き気", "胃の不快感"],
  },
  benefits: {
    en: ["Gentle on the stomach for most adults", "Reduces fever effectively", "Widely available"],
    ja: ["多くの成人にとって胃への負担が少ない", "発熱を穏やかに下げる", "広く利用可能"],
  },
  summary: {
    en: "Demo reference only. Always confirm medicine names and dosages with a doctor or pharmacist.",
    ja: "デモ用の参考情報です。お薬の名前や用量は必ず医師または薬剤師にご確認ください。",
  },
};

// Safe Client-Side Medical Assistant Q&A Responses
export function getAssistantReply(question, lang) {
  const q = (question || "").toLowerCase();

  if (q.includes("fever") || q.includes("temp") || q.includes("熱") || q.includes("発熱")) {
    return lang === "ja"
      ? "発熱がある場合は、まず水分を十分に摂り、静かに休んでください。体温が38.5℃以上続く場合や息苦しさがある場合は、速やかに医師にご相談ください。"
      : "If you have a fever, drink plenty of fluids and rest in a comfortable room. If the temperature stays high or you feel short of breath, please contact a doctor right away.";
  }
  if (q.includes("blood pressure") || q.includes("bp") || q.includes("血圧")) {
    return lang === "ja"
      ? "血圧を測る前は5分ほど静かに座って深呼吸してください。高い数値が続く場合や、めまい・頭痛がある場合は医療機関にご相談ください。"
      : "Rest quietly for 5 minutes before checking blood pressure. If readings stay elevated or you notice dizziness or chest pain, consult a healthcare professional.";
  }
  if (q.includes("dizzy") || q.includes("fall") || q.includes("めまい") || q.includes("転倒")) {
    return lang === "ja"
      ? "めまいを感じたらすぐに座るか横になり、急に立ち上がらないでください。転倒しそうな時や緊急時は「緊急SOS」ページをご利用ください。"
      : "If you feel dizzy, sit or lie down right away and avoid standing up quickly. If you need urgent help, open the Emergency SOS page immediately.";
  }
  if (q.includes("sleep") || q.includes("tired") || q.includes("睡眠") || q.includes("眠")) {
    return lang === "ja"
      ? "毎日同じ時間に起きて朝の光を浴びると、夜の眠りが整いやすくなります。強い不眠が続く場合は主治医にご相談ください。"
      : "Waking up at a steady time and getting morning daylight helps improve sleep quality. If sleeplessness continues for weeks, speak with your doctor.";
  }
  if (q.includes("water") || q.includes("drink") || q.includes("水分") || q.includes("水")) {
    return lang === "ja"
      ? "のどが渇く前に、こまめにコップ1杯のお水やお茶を摂るのがおすすめです。心臓や腎臓の持病がある方は医師の指示量に従ってください。"
      : "Take small sips of water throughout the day even before feeling thirsty. If you have heart or kidney conditions, follow your doctor's fluid guidance.";
  }
  if (q.includes("medicine") || q.includes("pill") || q.includes("dose") || q.includes("薬")) {
    return lang === "ja"
      ? "お薬は「お薬・日課」ページで朝・昼・夜ごとに記録できます。飲み忘れた場合に2回分まとめて飲むのは避け、薬剤師または医師にご確認ください。"
      : "You can track morning, afternoon, and night doses on the Medicine page. Never double up a missed dose without checking with your doctor or pharmacist.";
  }

  return lang === "ja"
    ? "ご質問ありがとうございます。一般的な健康情報のご案内のみ可能です（診断はできません）。発熱・血圧・めまい・睡眠・水分補給・お薬についてお気軽にご質問ください。症状が強い場合は必ず医師にご相談ください。"
    : "Thank you for asking! I can share simple general health guidance (not a medical diagnosis). Try asking about fever, blood pressure, dizziness, sleep, hydration, or medicine reminders. Always consult a doctor for urgent symptoms.";
}

// ============================================================
// Real-World Fall Detection Logic (Accelerometer Algorithm)
// In production, this runs on phone / smartwatch accelerometer.
// Fall = Sudden Drop + Tilt > 70° + No Movement for 10 sec
// ============================================================
export function detectFallFromAccelerometer({
  suddenDropDetected,
  tiltAngleDegrees,
  noMovementSeconds,
}) {
  const isFreeFall = Boolean(suddenDropDetected);
  const isTilted = tiltAngleDegrees > 70;
  const isImmobile = noMovementSeconds >= 10;

  if (isFreeFall && isTilted && isImmobile) {
    return {
      fallDetected: true,
      countdownSeconds: 10,
      reason: "Sudden Drop + Tilt > 70 deg + No Movement 10 sec",
    };
  }

  return {
    fallDetected: false,
    countdownSeconds: 0,
    reason: "Normal movement",
  };
}

export const FALL_DETECTION_CODE_SNIPPET = `// Real product reads phone / smartwatch accelerometer data
// Fall = Sudden Drop + Tilt > 70° + No Movement for 10 sec

function detectFall({ suddenDropDetected, tiltAngleDegrees, noMovementSeconds }) {
  const isSuddenDrop = suddenDropDetected === true;
  const isSevereTilt = tiltAngleDegrees > 70;
  const isNoMovement = noMovementSeconds >= 10;

  if (isSuddenDrop && isSevereTilt && isNoMovement) {
    // 1. Turn screen RED & start 10-second cancel countdown
    // 2. If user taps "I'm Okay - Cancel" -> Back to Safe
    // 3. If no response in 10 sec -> Alert Family + Hospital
    return { fallDetected: true, countdownSeconds: 10 };
  }

  return { fallDetected: false, status: "Safe" };
}`;

// ============================================================
// Complete Bilingual UI Strings (EN | JP)
// ============================================================
export const TRANSLATIONS = {
  en: {
    brand: "ElderCare Hub",
    brandTagline: "Global Senior Safety & Care",
    nav: {
      home: "Home",
      dashboard: "Dashboard",
      fall: "Fall Detection",
      emergency: "Emergency",
      medicine: "Medicine",
      helpers: "Helpers",
      assistant: "Assistant",
    },
    footer: {
      text: "ElderCare Hub — Unified senior safety, health monitoring, and daily care platform (Demo Mode).",
      authors: "Authors: Shreya Raut, Shweta Raut, Mrunali Kulkarni, Atharva Jadhao",
    },
    home: {
      badge: "Built for Seniors & Families Worldwide",
      title: "ElderCare Hub - Safety for Elderly, Peace for Family.",
      subtitle:
        "A calm, easy-to-read platform bringing together health monitoring, fall detection, SOS alerts, medicine reminders, helper booking, and a medical assistant in one place.",
      btnDashboard: "Live Dashboard",
      btnSimulateFall: "Simulate Fall",
      btnWatchVideo: "Watch Video",
      stats: [
        { value: "<5 sec", label: "Fall Detected" },
        { value: "<10 sec", label: "Family Alert" },
        { value: "24x7", label: "Monitoring" },
      ],
      globalTitle: "Built for Ageing Communities Worldwide",
      globalStat: "1 in 6",
      globalStatLabel: "people globally will be aged 60 or older by 2030 (WHO)",
      globalDesc:
        "Independent senior living is growing in every region—by 2050, more than 2.1 billion people worldwide will be aged 60 and over. ElderCare Hub combines multilingual support (EN / JP), large 18px+ text, 20px+ buttons, and instant fall alerts so families anywhere can stay reassured every day.",
      featuresTitle: "Platform Features",
      featuresSubtitle:
        "Everything seniors and families need for daily care, health tracking, and emergency safety.",
      featureCards: [
        {
          href: "/dashboard",
          tone: "blue",
          title: "Live Health Dashboard",
          desc: "Heart rate, blood pressure, steps, sleep, fall status, and medicine summary with demo data.",
        },
        {
          href: "/fall-detection",
          tone: "blue",
          title: "Fall Detection (10s Countdown)",
          desc: "Red emergency alert screen with cancel option and automatic family/hospital notification.",
        },
        {
          href: "/emergency",
          tone: "blue",
          title: "SOS Button & Alert Log",
          desc: "One-tap immediate SOS alert with emergency contact calling and live alert history.",
        },
        {
          href: "/medicine",
          tone: "green",
          title: "Medicine & Daily Routine",
          desc: "Morning, afternoon, and night tracking with automatic overdue red Missed alerts and checkboxes.",
        },
        {
          href: "/helpers",
          tone: "green",
          title: "Helper Booking System",
          desc: "Browse, filter, search, and book trusted household helpers and manage My Bookings.",
        },
        {
          href: "/assistant",
          tone: "green",
          title: "AI Medical Assistant",
          desc: "Simple health Q&A chatbot, medicine identification preview, prescription workflow, and custom reminders.",
        },
      ],
      openFeature: "Open",
      videoModalTitle: "ElderCare Hub — Demo Walkthrough",
      videoModalDesc:
        "Preview how our 4-step fall detection and instant SOS flow protects seniors living alone.",
      videoNotLinked:
        "Demo video link can be added in data/data.js (PROJECT_LINKS.videoUrl). Here is the exact 4-step flow demonstrated in the live app:",
      close: "Close",
    },
    dashboard: {
      title: "Live Health Dashboard",
      subtitle: "Simple daily overview for Sato Hanako and family members.",
      btnTryDemo: "Try with Demo Data",
      demoUpdated: "Sample vitals updated:",
      ageLabel: "Age",
      years: "years",
      locationLabel: "Location",
      demoBadge: "Sample Data Only — Not a live sensor",
      fallStatusTitle: "Fall Status",
      safe: "Safe",
      safeDesc: "No fall detected. Normal activity.",
      fallDetected: "Fall Detected",
      fallDetectedDesc: "Emergency alert triggered. Check Fall Detection or Emergency page.",
      medicineStatusTitle: "Medicine Status",
      takenCount: "Taken",
      missedCount: "Missed",
      pendingCount: "Pending",
      manageMedicine: "Open Medicine Page",
      openFallPage: "Simulate Fall",
      heartRate: "Heart Rate",
      heartRateUnit: "bpm",
      heartRateNote: "Normal resting range (60–100)",
      bloodPressure: "Blood Pressure",
      bloodPressureUnit: "mmHg",
      bloodPressureNote: "Optimal reading (<120/80)",
      bpElevatedNote: "Mildly elevated — monitor calmly",
      bpHighNote: "High reading — consult a doctor",
      hrLowNote: "Below 60 bpm — monitor closely",
      hrHighNote: "Above 100 bpm — rest and recheck",
      steps: "Steps Today",
      stepsUnit: "steps",
      stepsGoalLabel: "of 5,000 daily goal",
      sleep: "Sleep",
      sleepUnit: "hours",
      sleepNote: "Healthy rest (7–9 hrs)",
      sleepLowNote: "Below recommended rest",
      sleepFairNote: "Slightly below 7 hrs target",
      statusNormal: "Normal",
      statusElevated: "Elevated",
      statusLow: "Low",
      statusHigh: "High",
      statusFair: "Fair",
    },
    fall: {
      title: "Fall Detection",
      subtitle: "Test the 10-second fall alert safety flow safely with demo simulation.",
      statusSafe: "Status: Safe",
      statusSafeDesc: "Monitoring active (Demo mode). No fall currently detected.",
      statusAlertSent: "Alert Sent to Family & Hospital",
      statusAlertSentDesc: "Countdown finished with no cancellation. The alert has been added to the Emergency Alert Log.",
      statusCancelled: "Back to Safe — No Alert Sent",
      statusCancelledDesc: "You confirmed you are okay within 10 seconds. No emergency message was sent.",
      btnSimulate: "Simulate Fall",
      btnReset: "Back to Safe",
      overlayTitle: "FALL DETECTED",
      overlaySubtitle: "Sending alert to Family & Nearest Hospital in:",
      secondsLeft: "seconds",
      btnCancel: "I'm Okay - Cancel",
      howTitle: "How It Works",
      howSubtitle:
        "In the real product, a phone or smartwatch accelerometer continuously checks these 4 steps. For this demo, the Simulate Fall button runs the exact same flow.",
      steps: [
        { num: "1", title: "Sudden Drop", desc: "Accelerometer detects a rapid downward drop." },
        { num: "2", title: "Tilt >70 Degree", desc: "Device orientation changes beyond 70 degrees." },
        { num: "3", title: "No Movement 10 Sec", desc: "No recovery motion is detected for 10 seconds." },
        { num: "4", title: "Alert Sent", desc: "Family and nearest hospital are notified instantly." },
      ],
      codeTitle: "Fall Detection Logic (JavaScript)",
      codeSubtitle: "Real accelerometer threshold condition used with the demo flow:",
      viewAlertLog: "View Alert Log",
    },
    emergency: {
      title: "Emergency SOS & Contacts",
      subtitle: "Press the big red SOS button for an immediate alert with no countdown.",
      sosLabel: "SOS",
      sosHelper: "Tap for immediate help — No countdown",
      helpBannerTitle: "Help is on the way",
      helpBannerDesc:
        "Emergency alert has been sent immediately to your Son, Daughter, and Nearest Hospital and saved to the Alert Log.",
      resetSafeBtn: "Mark Safe / Clear Banner",
      contactsTitle: "Emergency Contacts",
      callBtn: "Call",
      demoPhoneNote: "Placeholder demo numbers are shown below. Replace them with real family & local emergency numbers (e.g., 112 / 108) before real-world use.",
      logTitle: "Alert Log",
      logEmpty: "No alerts recorded yet.",
      sosDuplicateNote: "Emergency alert was just sent — wait a few seconds before sending another.",
      colTime: "Time",
      colAlert: "Alert",
      colToWhom: "To Whom",
      sosLogMessage: "SOS Button Pressed — Immediate Emergency Alert",
      sosRecipients: "Son, Daughter, Nearest Hospital",
      fallLogMessage: "Fall Detected — No cancel in 10 seconds",
      fallRecipients: "Family + Nearest Hospital",
    },
    medicine: {
      title: "Medicine & Daily Routine",
      subtitle: "Track morning, afternoon, and night medicines and daily healthy habits.",
      medSectionTitle: "Medicine Schedule",
      medRuleNote:
        "If a medicine is not marked Taken before its scheduled time passes, it automatically shows Missed in red.",
      taken: "Taken",
      missed: "Missed",
      pending: "Pending",
      btnMarkTaken: "Taken",
      btnMarkMissed: "Missed",
      btnResetPending: "Reset",
      takenAtLabel: "Recorded at",
      routineSectionTitle: "Daily Routine",
      routineSubtitle: "Tap each checkbox as you complete your daily routine.",
      completedLabel: "completed",
      scheduledAt: "Scheduled",
      lastCheckedLabel: "Status checked at",
    },
    helpers: {
      title: "Helper Booking System",
      subtitle: "Browse trusted helpers across Maharashtra, India (rates in INR ₹), confirm your booking safely, and open the map only when needed.",
      searchPlaceholder: "Search by name or city...",
      showingCount: "Showing",
      ofCount: "of",
      helpersLabel: "helpers",
      clearFiltersBtn: "Clear Filters",
      bookBtn: "Book Helper",
      confirmBookingTitle: "Confirm Booking Details",
      confirmBookingBtn: "Confirm Booking",
      cancelDialogBtn: "Go Back",
      durationLabel: "Duration",
      hourUnit: "hr",
      hoursUnit: "hrs",
      totalLabel: "Estimated Total",
      viewMapBtn: "View on Map",
      openMapBtn: "Open Helper Map",
      hideMapBtn: "Hide Helper Map",
      bookedMsg: "Booking confirmed for",
      noResults: "No helpers match your search.",
      myBookingsTitle: "My Bookings",
      noBookings: "No bookings yet. Choose a helper above to book.",
      cancelBtn: "Cancel",
      confirmCancelMsg: "Cancel this booking?",
      trackBtn: "Show on Map",
      ratingLabel: "Rating",
      dateLabel: "Booking Date",
      timeLabel: "Start Time",
      currencyNote: "All prices are shown in Indian Rupees (INR ₹).",
      mapTitle: "Helper Location Map — Maharashtra, India",
      mapSubtitle: "View where your selected or booked helper is coming from. Straight-line distance is shown; open Google Maps for actual road route.",
      homeCityLabel: "Your Home City",
      btnFullMap: "Full Maharashtra Map",
      btnZoomHelper: "Zoom to Helper",
      btnDirections: "Road Route in Google Maps",
      comingFromLabel: "Helper Coming From",
      destinationLabel: "Destination (Your Home)",
      distanceLabel: "Approx. Straight-Line Distance",
      sameCity: "Same city",
      mapEmptyHint: "Select any helper or book a visit to view their city pin on the Maharashtra map.",
      bookedLocationsLabel: "Booked Helpers on Map:",
      errors: {
        dateInvalid: "Please select a valid booking date.",
        datePast: "Booking date cannot be in the past. Please choose today or a future date.",
        timeInvalid: "Please select a valid start time.",
        timePast: "Selected time has already passed today. Please choose a later time.",
        duplicateBooking: "You already have a booking for this helper at the exact same date and time.",
      },
    },
    assistant: {
      title: "Medical Assistant & Reminders",
      subtitle: "Ask general health questions, preview medicine and prescription workflows, and set validated reminders.",
      disclaimer: "Safety Notice: This assistant provides general informational guidance only and is not a medical diagnosis. Call local emergency services for urgent symptoms.",
      chatTitle: "AI Medical Chatbot",
      chatSubtitle: "Ask simple health questions in easy language (max 300 characters).",
      chatPlaceholder: "e.g., What should I do for a fever?",
      sendBtn: "Send",
      quickPrompts: [
        "Fever care",
        "Blood pressure tips",
        "Feeling dizzy",
        "Better sleep",
      ],
      medIdTitle: "Medicine Identification",
      medIdDesc: "Upload a JPG, PNG, or WebP photo (max 5 MB) to preview the reference layout. Web demo shows sample Paracetamol details only; full CNN module is in MediVision-main/app.py.",
      uploadLabel: "Upload Medicine Photo",
      sampleBtn: "Show Sample (Paracetamol)",
      usageLabel: "Uses",
      benefitsLabel: "Benefits",
      sideEffectsLabel: "Possible Side Effects",
      dosageLabel: "Dosage",
      prescriptionTitle: "Prescription Analyzer",
      prescriptionDesc: "Upload a JPG, PNG, or WebP prescription photo (max 5 MB) to preview the checklist workflow. OCR module is in MediVision-main/app2.py.",
      uploadPrescriptionLabel: "Upload Prescription Photo",
      prescriptionPreviewNote: "Image validated and ready. Connect the Python OCR module (MediVision-main/app2.py) for live handwriting extraction.",
      reminderTitle: "Custom Medicine Reminders",
      reminderTextLabel: "Reminder",
      reminderTextPlaceholder: "e.g., Take evening tablet",
      reminderDateLabel: "Date",
      reminderTimeLabel: "Time",
      addReminderBtn: "Set Reminder",
      reminderSavedMsg: "Reminder saved successfully.",
      savedRemindersTitle: "Saved Reminders",
      noReminders: "No custom reminders added yet.",
      deleteBtn: "Remove",
      errors: {
        chatEmpty: "Please enter a question before sending.",
        chatLong: "Please keep your question under 300 characters.",
        fileType: "Invalid file type. Please upload a JPG, PNG, or WebP image.",
        fileSize: "Image is too large. Please upload an image smaller than 5 MB.",
        textShort: "Please enter a reminder of at least 3 characters.",
        textLong: "Reminder text must be 100 characters or fewer.",
        dateInvalid: "Please select a valid date.",
        datePast: "Reminder date cannot be in the past.",
        timeInvalid: "Please select a valid time.",
        timePast: "Reminder time has already passed today. Choose a later time.",
        duplicateReminder: "This exact reminder is already saved.",
      },
    },
  },
  ja: {
    brand: "ElderCare Hub",
    brandTagline: "高齢者安全・見守りプラットフォーム",
    nav: {
      home: "ホーム",
      dashboard: "ダッシュボード",
      fall: "転倒検知",
      emergency: "緊急SOS",
      medicine: "お薬・日課",
      helpers: "ヘルパー予約",
      assistant: "医療アシスタント",
    },
    footer: {
      text: "ElderCare Hub — 高齢者の安全・健康管理・生活支援プラットフォーム（デモモード）。",
      authors: "制作チーム：Shreya Raut, Shweta Raut, Mrunali Kulkarni, Atharva Jadhao",
    },
    home: {
      badge: "世界中の高齢者とご家族のために設計",
      title: "ElderCare Hub - 高齢者の安全と、ご家族の安心を。",
      subtitle:
        "健康見守り・転倒検知・緊急SOS・お薬リマインダー・ヘルパー予約・医療アシスタントをひとつにまとめた分かりやすいプラットフォームです。",
      btnDashboard: "ライブダッシュボード",
      btnSimulateFall: "転倒シミュレーション",
      btnWatchVideo: "紹介動画を見る",
      stats: [
        { value: "5秒未満", label: "転倒を検知" },
        { value: "10秒未満", label: "ご家族へ通知" },
        { value: "24時間", label: "見守り対応" },
      ],
      globalTitle: "世界の高齢化社会のために設計",
      globalStat: "6人に1人",
      globalStatLabel: "2030年に世界の60歳以上の割合が到達見込み（WHO）",
      globalDesc:
        "高齢者の自立した暮らしは世界中のすべての国・地域で広がっており、2050年には60歳以上が21億人に達すると予測されています。ElderCare Hubは多言語対応（EN / JP）、18px以上の大きな文字、20px以上の押しやすいボタン、迅速な転倒通知で毎日の安心を支えます。",
      featuresTitle: "主な機能",
      featuresSubtitle:
        "日々の見守り、健康管理、緊急時の安心に必要な機能をすべて備えています。",
      featureCards: [
        {
          href: "/dashboard",
          tone: "blue",
          title: "健康ダッシュボード",
          desc: "心拍数・血圧・歩数・睡眠・転倒ステータス・お薬状況をデモデータで確認できます。",
        },
        {
          href: "/fall-detection",
          tone: "blue",
          title: "転倒検知（10秒カウントダウン）",
          desc: "赤い緊急画面でキャンセル確認を行い、応答がない場合はご家族と病院へ通知します。",
        },
        {
          href: "/emergency",
          tone: "blue",
          title: "緊急SOSボタン・履歴",
          desc: "カウントダウンなしで即時通知し、緊急連絡先への発信とアラート履歴を確認できます。",
        },
        {
          href: "/medicine",
          tone: "green",
          title: "お薬・毎日の日課",
          desc: "朝・昼・夜のお薬を管理し、未服用で時刻を過ぎた場合は赤色で「飲み忘れ」を表示します。",
        },
        {
          href: "/helpers",
          tone: "green",
          title: "ヘルパー予約システム",
          desc: "家事・介助ヘルパーをサービス別・キーワードで検索し、予約と予約確認ができます。",
        },
        {
          href: "/assistant",
          tone: "green",
          title: "AI医療アシスタント",
          desc: "健康Q&Aチャットボット、お薬情報プレビュー、処方箋プレビュー、カスタムリマインダー。",
        },
      ],
      openFeature: "開く",
      videoModalTitle: "ElderCare Hub — デモ紹介",
      videoModalDesc:
        "4ステップの転倒検知と即時SOS通知が、一人暮らしの高齢者をどのように守るか確認できます。",
      videoNotLinked:
        "紹介動画のURLは data/data.js（PROJECT_LINKS.videoUrl）に設定できます。以下が本アプリで体験できる4ステップです。",
      close: "閉じる",
    },
    dashboard: {
      title: "健康ダッシュボード",
      subtitle: "佐藤 花子さんの毎日の健康状態と安全状況をひと目で確認できます。",
      btnTryDemo: "デモデータで試す",
      demoUpdated: "サンプルデータを更新：",
      ageLabel: "年齢",
      years: "歳",
      locationLabel: "場所",
      demoBadge: "サンプルデータ（実センサー非接続）",
      fallStatusTitle: "転倒ステータス",
      safe: "安全",
      safeDesc: "転倒は検知されていません。通常通りお過ごしです。",
      fallDetected: "転倒を検知",
      fallDetectedDesc: "緊急通知が送信されました。転倒検知または緊急SOSページをご確認ください。",
      medicineStatusTitle: "お薬の状況",
      takenCount: "服用済",
      missedCount: "飲み忘れ",
      pendingCount: "予定",
      manageMedicine: "お薬ページを開く",
      openFallPage: "転倒をテスト",
      heartRate: "心拍数",
      heartRateUnit: "回/分",
      heartRateNote: "正常な安静時範囲（60〜100）",
      bloodPressure: "血圧",
      bloodPressureUnit: "mmHg",
      bloodPressureNote: "良好な数値（120/80未満）",
      bpElevatedNote: "やや高め・落ち着いて再測定してください",
      bpHighNote: "高め・医師にご相談ください",
      hrLowNote: "60未満・様子を確認してください",
      hrHighNote: "100超・安静にして再測定してください",
      steps: "本日の歩数",
      stepsUnit: "歩",
      stepsGoalLabel: "/ 目標 5,000歩",
      sleep: "睡眠時間",
      sleepUnit: "時間",
      sleepNote: "健康的な睡眠（7〜9時間）",
      sleepLowNote: "推奨睡眠時間を下回っています",
      sleepFairNote: "7時間目標にあと少し",
      statusNormal: "正常",
      statusElevated: "やや高め",
      statusLow: "低め",
      statusHigh: "高め",
      statusFair: "まずまず",
    },
    fall: {
      title: "転倒検知",
      subtitle: "10秒カウントダウン付きの転倒アラートを安全に体験できます。",
      statusSafe: "ステータス：安全",
      statusSafeDesc: "見守り中（デモモード）。現在、転倒は検知されていません。",
      statusAlertSent: "ご家族と病院へ通知しました",
      statusAlertSentDesc: "10秒以内にキャンセルされなかったため、緊急通知をアラート履歴に記録しました。",
      statusCancelled: "安全状態に戻りました（通知なし）",
      statusCancelledDesc: "10秒以内に「大丈夫です」が押されたため、緊急通知は送信されませんでした。",
      btnSimulate: "転倒シミュレーション",
      btnReset: "安全状態に戻す",
      overlayTitle: "転倒を検知しました",
      overlaySubtitle: "ご家族と最寄りの病院へ自動通知するまで：",
      secondsLeft: "秒",
      btnCancel: "大丈夫です - キャンセル",
      howTitle: "仕組み（4ステップ）",
      howSubtitle:
        "実際の製品ではスマートフォン／スマートウォッチの加速度センサーが以下の4ステップを判定します。デモでは同じ流れをボタンで体験できます。",
      steps: [
        { num: "1", title: "急な落下", desc: "加速度センサーが急激な落下を検知します。" },
        { num: "2", title: "70度以上の傾き", desc: "体の傾きが70度を超えたことを判定します。" },
        { num: "3", title: "10秒間の無動作", desc: "10秒間、起き上がる動きがないか確認します。" },
        { num: "4", title: "アラート送信", desc: "ご家族と最寄りの病院へすぐに通知します。" },
      ],
      codeTitle: "転倒検知ロジック（JavaScript）",
      codeSubtitle: "加速度センサーの判定条件とデモ動作のコード：",
      viewAlertLog: "アラート履歴を見る",
    },
    emergency: {
      title: "緊急SOS・連絡先",
      subtitle: "緊急時は赤いSOSボタンを押すと、カウントダウンなしで即座に通知します。",
      sosLabel: "SOS",
      sosHelper: "押すとすぐに通知（カウントダウンなし）",
      helpBannerTitle: "助けが向かっています",
      helpBannerDesc:
        "長男・長女・最寄りの病院へ緊急アラートを即時送信し、アラート履歴に記録しました。",
      resetSafeBtn: "安全を確認／表示を閉じる",
      contactsTitle: "緊急連絡先",
      callBtn: "電話する",
      demoPhoneNote: "※デモ用の仮番号です。実運用前にご家族および地域の緊急番号（例：112 / 108 / 119）へ変更してください。",
      logTitle: "アラート履歴",
      logEmpty: "まだアラート履歴はありません。",
      sosDuplicateNote: "緊急アラートを送信済みです。連続送信を防ぐため数秒お待ちください。",
      colTime: "時刻",
      colAlert: "通知内容",
      colToWhom: "通知先",
      sosLogMessage: "SOSボタンが押されました（即時緊急アラート）",
      sosRecipients: "長男・長女・最寄りの病院",
      fallLogMessage: "転倒を検知（10秒間キャンセルなし）",
      fallRecipients: "ご家族・最寄りの病院",
    },
    medicine: {
      title: "お薬・毎日の日課",
      subtitle: "朝・昼・夜のお薬の記録と、毎日の健康習慣をチェックできます。",
      medSectionTitle: "お薬スケジュール",
      medRuleNote:
        "予定時刻を過ぎても「服用済」が押されていない場合、自動的に赤色で「飲み忘れ」と表示されます。",
      taken: "服用済",
      missed: "飲み忘れ",
      pending: "予定",
      btnMarkTaken: "服用済",
      btnMarkMissed: "飲み忘れ",
      btnResetPending: "戻す",
      takenAtLabel: "記録時刻",
      routineSectionTitle: "毎日の日課",
      routineSubtitle: "終わった項目にチェックを入れてください。",
      completedLabel: "件完了",
      scheduledAt: "予定時刻",
      lastCheckedLabel: "最終確認時刻",
    },
    helpers: {
      title: "ヘルパー予約システム",
      subtitle: "インド・マハーラーシュトラ州のヘルパーを検索・安全に確認して予約できます（料金：INR ₹）。地図は必要な時だけ開けます。",
      searchPlaceholder: "名前または都市名で検索...",
      showingCount: "表示件数：",
      ofCount: "/",
      helpersLabel: "名",
      clearFiltersBtn: "条件をクリア",
      bookBtn: "予約する",
      confirmBookingTitle: "予約内容の確認",
      confirmBookingBtn: "予約を確定",
      cancelDialogBtn: "戻る",
      durationLabel: "利用時間",
      hourUnit: "時間",
      hoursUnit: "時間",
      totalLabel: "合計料金（目安）",
      viewMapBtn: "地図で見る",
      openMapBtn: "ヘルパー地図を開く",
      hideMapBtn: "地図を閉じる",
      bookedMsg: "予約が完了しました：",
      noResults: "条件に一致するヘルパーが見つかりません。",
      myBookingsTitle: "予約一覧",
      noBookings: "まだ予約はありません。上からヘルパーを選択してください。",
      cancelBtn: "キャンセル",
      confirmCancelMsg: "この予約をキャンセルしますか？",
      trackBtn: "地図で確認",
      ratingLabel: "評価",
      dateLabel: "予約日",
      timeLabel: "開始時間",
      currencyNote: "※料金はすべてインドルピー（INR ₹）表記です。",
      mapTitle: "ヘルパー位置マップ — インド・マハーラーシュトラ州",
      mapSubtitle: "直線距離の目安を表示しています。実際の道路ルートはGoogleマップでご確認ください。",
      homeCityLabel: "ご自宅の都市",
      btnFullMap: "州全体を表示",
      btnZoomHelper: "ヘルパーを拡大",
      btnDirections: "Googleマップで経路",
      comingFromLabel: "ヘルパーの出発地",
      destinationLabel: "目的地（ご自宅）",
      distanceLabel: "直線距離の目安・所要時間",
      sameCity: "同一市内",
      mapEmptyHint: "ヘルパーを選ぶか予約すると、マハーラーシュトラ州の地図上にピンが表示されます。",
      bookedLocationsLabel: "予約済みヘルパーの位置：",
      errors: {
        dateInvalid: "有効な日付を選択してください。",
        datePast: "過去の日付は選択できません。本日以降を選んでください。",
        timeInvalid: "有効な開始時間を選択してください。",
        timePast: "本日の過ぎた時刻は選択できません。これからの時間を選んでください。",
        duplicateBooking: "同じヘルパー・日時で既に予約が入っています。",
      },
    },
    assistant: {
      title: "医療アシスタント・リマインダー",
      subtitle: "一般的な健康相談、お薬・処方箋のプレビュー、入力チェック付きリマインダー管理。",
      disclaimer: "安全上のご案内：このアシスタントは一般的な情報提供のみを行い、診断は行いません。緊急の症状は地域の救急サービスにご連絡ください。",
      chatTitle: "AI医療チャットボット",
      chatSubtitle: "分かりやすい言葉で一般的な健康相談ができます（最大300文字）。",
      chatPlaceholder: "例：熱がある時はどうすればよいですか？",
      sendBtn: "送信",
      quickPrompts: ["発熱時の対処", "血圧のコツ", "めまいがする", "よく眠るには"],
      medIdTitle: "お薬識別プレビュー",
      medIdDesc: "JPG・PNG・WebP画像（最大5MB）でプレビューできます。Webデモは参考サンプル表示のみです（CNNモジュール：MediVision-main/app.py）。",
      uploadLabel: "お薬の写真を選択",
      sampleBtn: "サンプルを表示（パラセタモール）",
      usageLabel: "主な用途",
      benefitsLabel: "特徴",
      sideEffectsLabel: "考えられる副作用",
      dosageLabel: "用量",
      prescriptionTitle: "処方箋アナライザー",
      prescriptionDesc: "JPG・PNG・WebP画像（最大5MB）で確認フローをテストできます（OCRモジュール：MediVision-main/app2.py）。",
      uploadPrescriptionLabel: "処方箋の写真を選択",
      prescriptionPreviewNote: "画像を確認しました。手書き文字の抽出には Python モジュール（MediVision-main/app2.py）を接続してください。",
      reminderTitle: "カスタムお薬リマインダー",
      reminderTextLabel: "内容",
      reminderTextPlaceholder: "例：夕食後のお薬を飲む",
      reminderDateLabel: "日付",
      reminderTimeLabel: "時刻",
      addReminderBtn: "リマインダーを追加",
      reminderSavedMsg: "リマインダーを登録しました。",
      savedRemindersTitle: "登録済みリマインダー",
      noReminders: "まだリマインダーは登録されていません。",
      deleteBtn: "削除",
      errors: {
        chatEmpty: "送信する前に質問を入力してください。",
        chatLong: "質問は300文字以内で入力してください。",
        fileType: "対応していないファイル形式です。JPG・PNG・WebP画像を選択してください。",
        fileSize: "画像サイズが大きすぎます。5MB以下の画像を選択してください。",
        textShort: "リマインダー内容は3文字以上で入力してください。",
        textLong: "リマインダー内容は100文字以内にしてください。",
        dateInvalid: "有効な日付を選択してください。",
        datePast: "過去の日付は設定できません。",
        timeInvalid: "有効な時刻を選択してください。",
        timePast: "本日の過ぎた時刻は設定できません。これからの時間を選んでください。",
        duplicateReminder: "同じ内容・日時のリマインダーは既に登録されています。",
      },
    },
  },
};
