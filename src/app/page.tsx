"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { languages } from "@/data/mock";
import { Card, CardHeader, CardContent, Button } from "@/components/UI";

const features = [
  {
    icon: "📚",
    title: "分级课程体系",
    description: "从入门到精通，科学划分A1-C2六个等级，匹配你的语言水平",
    color: "from-primary to-accent",
  },
  {
    icon: "🎮",
    title: "互动学习模块",
    description: "单词记忆、语法练习、口语对话、听力训练，全方位提升语言能力",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: "📈",
    title: "进度追踪",
    description: "实时学习数据统计，清晰掌握每日学习时长、词汇量、连续学习天数",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: "💬",
    title: "社区交流",
    description: "与全球语言学习者互动，分享学习心得，寻找语伴，共同进步",
    color: "from-rose-500 to-pink-500",
  },
];

const stats = [
  { value: "50,000+", label: "活跃学员", icon: "👥" },
  { value: "100+", label: "精品课程", icon: "📖" },
  { value: "6", label: "主流语言", icon: "🌍" },
  { value: "98%", label: "满意好评", icon: "⭐" },
];

const testimonials = [
  {
    name: "李华",
    avatar: "🧑‍🏫",
    role: "英语学习者",
    content: "LinguaFlow让我从零基础到能够流利对话，分级课程设计非常科学，每天的学习都充满动力！",
    rating: 5,
  },
  {
    name: "Yuki",
    avatar: "👩‍💻",
    role: "日语学习者",
    content: "日语N5备考课程帮我顺利通过了考试，互动练习让记忆单词变得轻松有趣。",
    rating: 5,
  },
  {
    name: "민수",
    avatar: "🧑‍🎨",
    role: "韩语学习者",
    content: "社区功能很棒，找到了志同道合的语伴，进步速度比自己学习快了很多。",
    rating: 5,
  },
];

const displayLanguages = languages.slice(0, 6);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🌐</span>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                LinguaFlow
              </span>
            </Link>
            <div className="flex items-center gap-3">
              <Button variant="ghost" href="/auth/login">
                登录
              </Button>
              <Button variant="primary" href="/auth/register">
                免费注册
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10 py-24 lg:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMC0zMHY2aDZ2LTZoLTZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                LinguaFlow
              </span>
            </h1>
            <p className="text-3xl lg:text-4xl font-semibold text-foreground mb-6 animate-slide-up">
              沉浸式语言学习体验
            </p>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
              汇聚全球优质语言课程，从单词记忆到口语对话，从语法练习到听力训练，
              用科学的方法助你掌握一门新语言。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Button variant="primary" size="lg" href="/auth/register">
                立即开始学习
              </Button>
              <Button variant="secondary" size="lg" href="/auth/login">
                已有账号？登录
              </Button>
            </div>
          </div>

          <div className="mt-16 flex justify-center gap-8 opacity-60 animate-float">
            {displayLanguages.slice(0, 3).map((lang) => (
              <span key={lang.id} className="text-6xl">
                {lang.flag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              支持6种主流语言
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              无论你想学习哪种语言，LinguaFlow都能为你提供专业的课程和学习路径
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {displayLanguages.map((lang) => (
              <Card key={lang.id} className="group cursor-pointer hover:scale-105 transition-all duration-300">
                <CardContent className="pt-6 pb-4 flex flex-col items-center text-center">
                  <span className="text-5xl mb-3 group-hover:animate-float">
                    {lang.flag}
                  </span>
                  <h3 className="font-semibold text-foreground mb-1">{lang.name}</h3>
                  <p className="text-sm text-muted-foreground">{lang.native}</p>
                  <div
                    className="w-full h-1 mt-3 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: lang.color }}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              为什么选择 LinguaFlow？
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              我们提供全方位的语言学习解决方案，让学习变得高效而有趣
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="text-center group hover:scale-105 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-8 pb-6">
                  <div className={cn("w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br flex items-center justify-center text-3xl text-white shadow-lg", feature.color)}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              受到全球学习者的信赖
            </h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              数千名学员正在通过LinguaFlow实现他们的语言学习目标
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-4xl mb-3 block">{stat.icon}</span>
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/80 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              学员真实评价
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              听听已经加入LinguaFlow的学习者怎么说
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={testimonial.name}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400">★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-2xl">
                      {testimonial.avatar}
                    </span>
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            准备好开始你的语言学习之旅了吗？
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            加入LinguaFlow，和全球50,000+学员一起，用最科学的方法掌握新语言
          </p>
          <Button variant="primary" size="lg" href="/auth/register">
            免费注册，立即开始
          </Button>
        </div>
      </section>

      <footer className="py-12 bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🌐</span>
                <span className="text-xl font-bold">LinguaFlow</span>
              </Link>
              <p className="text-white/60 text-sm leading-relaxed">
                沉浸式语言学习体验，让每个人都能轻松掌握一门新语言。
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">产品</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><Link href="/courses" className="hover:text-white transition-colors">课程中心</Link></li>
                <li><Link href="/community" className="hover:text-white transition-colors">学习社区</Link></li>
                <li><Link href="/progress" className="hover:text-white transition-colors">学习报告</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">支持</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">帮助中心</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">联系我们</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">常见问题</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">关注我们</h4>
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                  📱
                </span>
                <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                  💬
                </span>
                <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
                  🐦
                </span>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-white/60 text-sm">
            © 2024 LinguaFlow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
