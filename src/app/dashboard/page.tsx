"use client";

import { cn } from "@/lib/utils";
import { languages, levels, courses, userData, weeklyStats } from "@/data/mock";
import { Card, CardHeader, CardContent, Badge, ProgressBar, Avatar } from "@/components/UI";
import { Navbar, MobileNav } from "@/components/Navbar";
import Link from "next/link";

const todayTasks = [
  {
    id: 1,
    title: "词汇复习",
    description: "复习今日新增的 15 个单词",
    icon: "📝",
    progress: 8,
    total: 15,
    color: "primary" as const,
    xp: 40,
  },
  {
    id: 2,
    title: "语法练习",
    description: "完成一般现在时专项练习",
    icon: "📖",
    progress: 3,
    total: 5,
    color: "accent" as const,
    xp: 50,
  },
  {
    id: 3,
    title: "口语训练",
    description: "跟读日常对话场景对话",
    icon: "🎤",
    progress: 1,
    total: 3,
    color: "success" as const,
    xp: 30,
  },
];

const quickActions = [
  { label: "单词", icon: "🔤", href: "/learn/vocabulary", color: "bg-primary/10 text-primary" },
  { label: "语法", icon: "📖", href: "/learn/grammar", color: "bg-accent/10 text-accent-foreground" },
  { label: "口语", icon: "🎤", href: "/learn/speaking", color: "bg-emerald-100 text-emerald-700" },
  { label: "听力", icon: "👂", href: "/learn/listening", color: "bg-amber-100 text-amber-700" },
];

export default function DashboardPage() {
  const maxMinutes = Math.max(...weeklyStats.map((s) => s.minutes));

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 px-6 py-6">
                <div className="flex items-center gap-4">
                  <Avatar emoji={userData.avatar} size="lg" />
                  <div className="flex-1 min-w-0">
                    <h1 className="text-xl font-bold text-foreground">
                      欢迎回来，{userData.name} 👋
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                      今天也是充满活力的学习日！
                    </p>
                  </div>
                  <div className="hidden sm:flex flex-col items-end gap-1">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-full">
                      <span className="text-sm">🔥</span>
                      <span className="text-sm font-semibold text-orange-600">{userData.streak}天连续学习</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-full">
                      <span className="text-sm">⭐</span>
                      <span className="text-sm font-semibold text-primary">+{userData.todayXP} XP 今日</span>
                    </div>
                  </div>
                </div>
                <div className="sm:hidden flex items-center gap-3 mt-4">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-full">
                    <span className="text-sm">🔥</span>
                    <span className="text-sm font-semibold text-orange-600">{userData.streak}天</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-full">
                    <span className="text-sm">⭐</span>
                    <span className="text-sm font-semibold text-primary">+{userData.todayXP} XP</span>
                  </div>
                </div>
              </div>
            </Card>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">今日学习任务</h2>
                <Badge variant="success">
                  已完成 {todayTasks.filter((t) => t.progress >= t.total).length}/{todayTasks.length}
                </Badge>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {todayTasks.map((task) => {
                  const done = task.progress >= task.total;
                  return (
                    <Card key={task.id} className={cn("relative overflow-hidden", done && "ring-2 ring-success/30")}>
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-2xl">{task.icon}</span>
                          <div>
                            <h3 className="font-semibold text-foreground text-sm">{task.title}</h3>
                            <p className="text-xs text-muted-foreground">{task.description}</p>
                          </div>
                        </div>
                        <ProgressBar value={task.progress} max={task.total} color={task.color} className="mb-2" />
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {task.progress}/{task.total}
                          </span>
                          <span className="text-xs font-medium text-primary">+{task.xp} XP</span>
                        </div>
                        {done && (
                          <div className="absolute top-3 right-3">
                            <span className="text-lg">✅</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-foreground">本周学习时长</h2>
                  <Badge variant="default">{weeklyStats.reduce((s, w) => s + w.minutes, 0)} 分钟</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between gap-2 h-40">
                  {weeklyStats.map((stat) => (
                    <div key={stat.day} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[10px] font-medium text-muted-foreground">{stat.minutes}m</span>
                      <div className="w-full relative" style={{ height: `${(stat.minutes / maxMinutes) * 100}%` }}>
                        <div
                          className={cn(
                            "absolute inset-0 rounded-t-lg transition-all duration-500",
                            stat.minutes >= 60
                              ? "bg-gradient-to-t from-primary to-primary/70"
                              : stat.minutes >= 40
                                ? "bg-gradient-to-t from-accent to-accent/70"
                                : "bg-gradient-to-t from-muted to-muted/70"
                          )}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground font-medium">{stat.day}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                  <div className="p-2 bg-muted/50 rounded-lg">
                    <p className="text-lg font-bold text-foreground">{weeklyStats.reduce((s, w) => s + w.minutes, 0)}</p>
                    <p className="text-xs text-muted-foreground">总分钟数</p>
                  </div>
                  <div className="p-2 bg-muted/50 rounded-lg">
                    <p className="text-lg font-bold text-foreground">{weeklyStats.reduce((s, w) => s + w.words, 0)}</p>
                    <p className="text-xs text-muted-foreground">新学单词</p>
                  </div>
                  <div className="p-2 bg-muted/50 rounded-lg">
                    <p className="text-lg font-bold text-foreground">{Math.round(weeklyStats.reduce((s, w) => s + w.minutes, 0) / 7)}</p>
                    <p className="text-xs text-muted-foreground">日均分钟</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-bold text-foreground">快捷开始</h2>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action) => (
                    <Link
                      key={action.href}
                      href={action.href}
                      className={cn(
                        "flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95",
                        action.color
                      )}
                    >
                      <span className="text-3xl">{action.icon}</span>
                      <span className="text-sm font-semibold">{action.label}</span>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-lg font-bold text-foreground">学习统计</h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">📚</span>
                      <span className="text-sm text-muted-foreground">已学单词</span>
                    </div>
                    <span className="text-lg font-bold text-foreground">{userData.wordsLearned}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">📖</span>
                      <span className="text-sm text-muted-foreground">在学课程</span>
                    </div>
                    <span className="text-lg font-bold text-foreground">{userData.coursesEnrolled}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">⏱️</span>
                      <span className="text-sm text-muted-foreground">今日时长</span>
                    </div>
                    <span className="text-lg font-bold text-foreground">{userData.todayMinutes}分钟</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">🏅</span>
                      <span className="text-sm text-muted-foreground">证书</span>
                    </div>
                    <span className="text-lg font-bold text-foreground">{userData.certificatesEarned}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-foreground">推荐课程</h2>
                  <Link href="/courses" className="text-sm text-primary hover:underline">
                    查看全部
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {courses.slice(0, 3).map((course) => {
                    const lang = languages.find((l) => l.id === course.language);
                    const level = levels.find((l) => l.id === course.level);
                    return (
                      <Link
                        key={course.id}
                        href={`/courses/${course.id}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors"
                      >
                        <span className="text-2xl">{course.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">{course.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs">{lang?.flag}</span>
                            <Badge variant="default" className="text-[10px] px-1.5 py-0">
                              {level?.id}
                            </Badge>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {Math.round((course.completedLessons / course.totalLessons) * 100)}%
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
