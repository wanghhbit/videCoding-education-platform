export const languages = [
  { id: "en", name: "English", native: "英语", flag: "🇬🇧", color: "#3B82F6" },
  { id: "ja", name: "Japanese", native: "日语", flag: "🇯🇵", color: "#EF4444" },
  { id: "ko", name: "Korean", native: "韩语", flag: "🇰🇷", color: "#8B5CF6" },
  { id: "fr", name: "French", native: "法语", flag: "🇫🇷", color: "#F59E0B" },
  { id: "de", name: "German", native: "德语", flag: "🇩🇪", color: "#10B981" },
  { id: "es", name: "Spanish", native: "西班牙语", flag: "🇪🇸", color: "#F97316" },
];

export const levels = [
  { id: "A1", name: "入门", description: "能理解日常高频用语", color: "#10B981" },
  { id: "A2", name: "基础", description: "能进行简单的日常交流", color: "#3B82F6" },
  { id: "B1", name: "中级", description: "能处理旅行中的大多数情况", color: "#8B5CF6" },
  { id: "B2", name: "中高级", description: "能与母语者流畅交流", color: "#F59E0B" },
  { id: "C1", name: "高级", description: "能灵活运用语言进行表达", color: "#EF4444" },
  { id: "C2", name: "精通", description: "接近母语者水平", color: "#EC4899" },
];

export const courses = [
  {
    id: "1",
    title: "英语日常对话入门",
    language: "en",
    level: "A1",
    totalLessons: 20,
    completedLessons: 8,
    description: "从零开始学习英语日常交流，掌握基本问候、自我介绍、购物等场景对话。",
    icon: "💬",
    students: 12580,
    rating: 4.8,
    lessons: [
      { id: "1-1", title: "你好！打招呼的方式", type: "vocabulary", duration: 15, completed: true },
      { id: "1-2", title: "我是... 自我介绍", type: "grammar", duration: 20, completed: true },
      { id: "1-3", title: "数字和日期", type: "vocabulary", duration: 15, completed: true },
      { id: "1-4", title: "餐厅点餐", type: "speaking", duration: 25, completed: true },
      { id: "1-5", title: "问路和指路", type: "listening", duration: 20, completed: true },
      { id: "1-6", title: "购物对话", type: "speaking", duration: 25, completed: true },
      { id: "1-7", title: "描述天气", type: "grammar", duration: 20, completed: true },
      { id: "1-8", title: "谈论爱好", type: "vocabulary", duration: 15, completed: true },
      { id: "1-9", title: "看医生", type: "listening", duration: 20, completed: false },
      { id: "1-10", title: "预约和安排", type: "grammar", duration: 20, completed: false },
      { id: "1-11", title: "电话用语", type: "speaking", duration: 25, completed: false },
      { id: "1-12", title: "旅行计划", type: "vocabulary", duration: 15, completed: false },
    ],
  },
  {
    id: "2",
    title: "日语N5备考课程",
    language: "ja",
    level: "A1",
    totalLessons: 30,
    completedLessons: 12,
    description: "系统学习五十音图、基础语法和常用词汇，为JLPT N5考试做准备。",
    icon: "🗾",
    students: 8920,
    rating: 4.9,
    lessons: [
      { id: "2-1", title: "平假名学习", type: "vocabulary", duration: 20, completed: true },
      { id: "2-2", title: "片假名学习", type: "vocabulary", duration: 20, completed: true },
      { id: "2-3", title: "自我介绍（日语）", type: "speaking", duration: 25, completed: true },
    ],
  },
  {
    id: "3",
    title: "韩语入门：从零到一",
    language: "ko",
    level: "A1",
    totalLessons: 25,
    completedLessons: 5,
    description: "学习韩文字母（한글）、基础发音规则和简单句型。",
    icon: "🇰🇷",
    students: 6750,
    rating: 4.7,
    lessons: [
      { id: "3-1", title: "元音学习", type: "vocabulary", duration: 20, completed: true },
      { id: "3-2", title: "辅音学习", type: "vocabulary", duration: 20, completed: true },
    ],
  },
  {
    id: "4",
    title: "英语中级语法突破",
    language: "en",
    level: "B1",
    totalLessons: 24,
    completedLessons: 0,
    description: "系统掌握时态、从句、虚拟语气等中级语法要点。",
    icon: "📖",
    students: 9340,
    rating: 4.6,
    lessons: [],
  },
  {
    id: "5",
    title: "商务日语实战",
    language: "ja",
    level: "B2",
    totalLessons: 18,
    completedLessons: 0,
    description: "掌握商务场景中的日语表达，包括邮件、会议、电话等。",
    icon: "💼",
    students: 4280,
    rating: 4.8,
    lessons: [],
  },
  {
    id: "6",
    title: "韩语日常会话",
    language: "ko",
    level: "A2",
    totalLessons: 22,
    completedLessons: 0,
    description: "提升韩语日常交流能力，涵盖餐厅、购物、旅行等场景。",
    icon: "🗣️",
    students: 5120,
    rating: 4.5,
    lessons: [],
  },
];

export const vocabularyData = [
  { id: 1, word: "hello", phonetic: "/həˈloʊ/", meaning: "你好", example: "Hello, how are you?", mastery: 90 },
  { id: 2, word: "beautiful", phonetic: "/ˈbjuːtɪfəl/", meaning: "美丽的", example: "What a beautiful day!", mastery: 75 },
  { id: 3, word: "adventure", phonetic: "/ədˈventʃər/", meaning: "冒险", example: "Life is an adventure.", mastery: 60 },
  { id: 4, word: "knowledge", phonetic: "/ˈnɑːlɪdʒ/", meaning: "知识", example: "Knowledge is power.", mastery: 45 },
  { id: 5, word: "courage", phonetic: "/ˈkɜːrɪdʒ/", meaning: "勇气", example: "She showed great courage.", mastery: 30 },
  { id: 6, word: "grateful", phonetic: "/ˈɡreɪtfəl/", meaning: "感激的", example: "I am grateful for your help.", mastery: 55 },
  { id: 7, word: "accomplish", phonetic: "/əˈkɑːmplɪʃ/", meaning: "完成；实现", example: "She accomplished her goal.", mastery: 20 },
  { id: 8, word: "enthusiastic", phonetic: "/ɪnˌθuːziˈæstɪk/", meaning: "热情的", example: "He is enthusiastic about learning.", mastery: 10 },
];

export const grammarData = [
  {
    id: 1,
    title: "一般现在时",
    description: "选择正确的动词形式填空",
    questions: [
      { id: "g1-1", type: "choice", question: "She ___ to school every day.", options: ["go", "goes", "going", "went"], answer: 1 },
      { id: "g1-2", type: "choice", question: "They ___ English very well.", options: ["speak", "speaks", "speaking", "spoke"], answer: 0 },
      { id: "g1-3", type: "fill", question: "The sun ___ (rise) in the east.", answer: "rises" },
      { id: "g1-4", type: "choice", question: "He ___ like chocolate.", options: ["don't", "doesn't", "isn't", "aren't"], answer: 1 },
    ],
  },
];

export const listeningData = [
  {
    id: 1,
    title: "机场对话",
    difficulty: "A2",
    duration: "2:30",
    transcript: "A: Good morning. I'd like to check in for flight BA249 to London.\nB: Certainly. May I see your passport and booking reference?\nA: Here you are.\nB: Thank you. Would you like a window or aisle seat?\nA: Window seat, please.\nB: All done. Here's your boarding pass. Gate 12, boarding starts at 10:30.\nA: Thank you very much.",
    questions: [
      { id: "l1-1", question: "What is the passenger's destination?", options: ["Paris", "London", "New York", "Tokyo"], answer: 1 },
      { id: "l1-2", question: "What type of seat did the passenger choose?", options: ["Aisle", "Window", "Middle", "No preference"], answer: 1 },
      { id: "l1-3", question: "What time does boarding start?", options: ["10:00", "10:15", "10:30", "11:00"], answer: 2 },
    ],
  },
];

export const achievements = [
  { id: 1, title: "初学者", description: "完成第一节课", icon: "🌟", unlocked: true, date: "2024-01-15" },
  { id: 2, title: "连续学习", description: "连续学习7天", icon: "🔥", unlocked: true, date: "2024-01-22" },
  { id: 3, title: "词汇达人", description: "掌握100个单词", icon: "📚", unlocked: true, date: "2024-02-01" },
  { id: 4, title: "语法大师", description: "完成所有语法练习", icon: "🎓", unlocked: false, progress: 65 },
  { id: 5, title: "口语之星", description: "完成10次口语练习", icon: "🎤", unlocked: false, progress: 40 },
  { id: 6, title: "听力高手", description: "听力测试全部答对", icon: "👂", unlocked: false, progress: 20 },
  { id: 7, title: "多语言者", description: "学习3种以上语言", icon: "🌍", unlocked: false, progress: 66 },
  { id: 8, title: "社区活跃", description: "发布20条帖子", icon: "💬", unlocked: false, progress: 30 },
  { id: 9, title: "坚持30天", description: "连续学习30天", icon: "💎", unlocked: false, progress: 53 },
  { id: 10, title: "完美通关", description: "课程获得满分评价", icon: "🏆", unlocked: false, progress: 0 },
];

export const communityPosts = [
  {
    id: 1,
    author: "小明",
    avatar: "🧑‍💻",
    title: "分享一个记忆日语单词的小技巧",
    content: "我发现用联想记忆法记日语单词特别有效。比如「さくら」(sakura) 樱花，可以想象一棵开满花的树在「撒」(sa)「酷」(ku)「辣」(ra) 阳光下。",
    likes: 128,
    comments: 23,
    time: "2小时前",
    tags: ["日语", "学习方法"],
  },
  {
    id: 2,
    author: "Sarah",
    avatar: "👩‍🎓",
    title: "English speaking practice partner needed!",
    content: "I'm preparing for IELTS and looking for a speaking practice partner. Anyone interested? We can do video calls twice a week.",
    likes: 89,
    comments: 15,
    time: "5小时前",
    tags: ["English", "Speaking"],
  },
  {
    id: 3,
    author: "지은",
    avatar: "👩‍🎨",
    title: "韩语TOPIK考试经验分享",
    content: "最近通过了TOPIK II 4级！分享一下备考经验：每天听韩语新闻30分钟，坚持写日记，多看韩剧记笔记。",
    likes: 256,
    comments: 42,
    time: "1天前",
    tags: ["韩语", "考试"],
  },
  {
    id: 4,
    author: "Alex",
    avatar: "🧑‍🔬",
    title: "学了3个月法语的心路历程",
    content: "从零开始学法语，现在已经能看简单的法语文章了。最大的感悟是：语言学习没有捷径，但有方法。",
    likes: 167,
    comments: 31,
    time: "2天前",
    tags: ["法语", "学习心得"],
  },
];

export const weeklyStats = [
  { day: "周一", minutes: 45, words: 12 },
  { day: "周二", minutes: 30, words: 8 },
  { day: "周三", minutes: 60, words: 15 },
  { day: "周四", minutes: 25, words: 6 },
  { day: "周五", minutes: 50, words: 18 },
  { day: "周六", minutes: 75, words: 22 },
  { day: "周日", minutes: 40, words: 10 },
];

export const monthlyProgress = [
  { month: "1月", vocabulary: 80, grammar: 60, speaking: 40, listening: 50 },
  { month: "2月", vocabulary: 150, grammar: 120, speaking: 90, listening: 110 },
  { month: "3月", vocabulary: 240, grammar: 180, speaking: 150, listening: 180 },
  { month: "4月", vocabulary: 320, grammar: 250, speaking: 210, listening: 240 },
  { month: "5月", vocabulary: 410, grammar: 310, speaking: 280, listening: 300 },
  { month: "6月", vocabulary: 520, grammar: 380, speaking: 350, listening: 370 },
];

export const leaderboard = [
  { rank: 1, name: "李华", avatar: "🧑‍🏫", xp: 12580, streak: 45 },
  { rank: 2, name: "Yuki", avatar: "👩‍💻", xp: 11240, streak: 38 },
  { rank: 3, name: "민수", avatar: "🧑‍🎨", xp: 10890, streak: 52 },
  { rank: 4, name: "Emma", avatar: "👩‍🔬", xp: 9750, streak: 28 },
  { rank: 5, name: "Alex", avatar: "🧑‍🎤", xp: 8920, streak: 33 },
];

export const userData = {
  name: "学习者",
  avatar: "🧑‍🎓",
  level: "A2",
  totalXP: 8560,
  streak: 15,
  todayXP: 120,
  weeklyGoal: 500,
  todayMinutes: 35,
  wordsLearned: 342,
  coursesEnrolled: 3,
  certificatesEarned: 1,
};
