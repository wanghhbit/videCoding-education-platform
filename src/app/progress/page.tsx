"use client";

import { cn } from "@/lib/utils";
import { userData, weeklyStats, monthlyProgress, achievements } from "@/data/mock";
import { Navbar, MobileNav } from "@/components/Navbar";
import { Card, CardHeader, CardContent, Badge, ProgressBar } from "@/components/UI";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

const languageProgress = [
  { name: "英语", flag: "🇬🇧", color: "#3B82F6", progress: 65, words: 210, hours: 48 },
  { name: "日语", flag: "🇯🇵", color: "#EF4444", progress: 40, words: 96, hours: 24 },
  { name: "韩语", flag: "🇰🇷", color: "#8B5CF6", progress: 20, words: 36, hours: 10 },
];

const heatmapData = (() => {
  const weeks: { week: number; days: { level: number }[] }[] = [];
  for (let w = 0; w < 4; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      days.push({ level: Math.floor(Math.random() * 5) });
    }
    weeks.push({ week: w, days });
  }
  return weeks;
})();

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-border p-3 text-sm">
        <p className="font-medium text-foreground mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color }} className="text-xs">
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ProgressPage() {
  const overviewStats = [
    { label: "已学单词", value: userData.wordsLearned, icon: "📚", color: "primary" },
    { label: "学习时长", value: `${Math.round(userData.todayMinutes * 18.5)}h`, icon: "⏱", color: "accent" },
    { label: "连续学习", value: `${userData.streak}天`, icon: "🔥", color: "warning" },
    { label: "完成课程", value: userData.coursesEnrolled, icon: "🎓", color: "success" },
  ];

  const colorMap: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    warning: "bg-amber-100 text-amber-600",
    success: "bg-emerald-100 text-emerald-600",
  };

  const heatmapColors = [
    "bg-muted/50",
    "bg-primary/20",
    "bg-primary/40",
    "bg-primary/60",
    "bg-primary",
  ];

  const dayLabels = ["一", "二", "三", "四", "五", "六", "日"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">学习进度</h1>
          <p className="text-muted-foreground mt-1">追踪你的学习旅程，见证每一步成长</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {overviewStats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="py-5">
                <div className="flex items-center gap-3">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-xl", colorMap[stat.color])}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          <Card>
            <CardHeader>
              <h2 className="text-sm font-semibold text-foreground">📊 本周学习时长 & 单词量</h2>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyStats} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
                    <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      iconType="circle"
                      iconSize={8}
                      wrapperStyle={{ fontSize: 12 }}
                    />
                    <Bar dataKey="minutes" name="学习分钟" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="words" name="新增单词" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-sm font-semibold text-foreground">📈 月度能力趋势</h2>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyProgress}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
                    <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      iconType="circle"
                      iconSize={8}
                      wrapperStyle={{ fontSize: 12 }}
                    />
                    <Line type="monotone" dataKey="vocabulary" name="词汇" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="grammar" name="语法" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="speaking" name="口语" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="listening" name="听力" stroke="#10B981" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          <Card>
            <CardHeader>
              <h2 className="text-sm font-semibold text-foreground">🌐 语言进度</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                {languageProgress.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{lang.flag}</span>
                        <span className="text-sm font-medium text-foreground">{lang.name}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{lang.words} 词</span>
                        <span>{lang.hours}h</span>
                        <span className="font-semibold text-foreground">{lang.progress}%</span>
                      </div>
                    </div>
                    <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${lang.progress}%`, backgroundColor: lang.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-sm font-semibold text-foreground">🗓️ 学习热力图</h2>
              <p className="text-xs text-muted-foreground">最近4周学习活跃度</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <div className="grid grid-cols-[24px_repeat(7,1fr)] gap-1 mb-1">
                  <div />
                  {dayLabels.map((d) => (
                    <div key={d} className="text-[10px] text-muted-foreground text-center">{d}</div>
                  ))}
                </div>
                {heatmapData.map((week, wi) => (
                  <div key={wi} className="grid grid-cols-[24px_repeat(7,1fr)] gap-1">
                    <div className="text-[10px] text-muted-foreground flex items-center justify-end pr-1">
                      第{wi + 1}周
                    </div>
                    {week.days.map((day, di) => (
                      <div
                        key={di}
                        className={cn(
                          "aspect-square rounded-sm transition-colors",
                          heatmapColors[day.level]
                        )}
                        title={`活跃度: ${day.level}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-end gap-1 mt-3">
                <span className="text-[10px] text-muted-foreground">少</span>
                {heatmapColors.map((c, i) => (
                  <div key={i} className={cn("w-3 h-3 rounded-sm", c)} />
                ))}
                <span className="text-[10px] text-muted-foreground">多</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <h2 className="text-sm font-semibold text-foreground">🏆 成就进度</h2>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={cn(
                    "relative p-4 rounded-xl border transition-all duration-200",
                    ach.unlocked
                      ? "bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20"
                      : "bg-muted/30 border-border opacity-70"
                  )}
                >
                  <div className="text-3xl mb-2">{ach.icon}</div>
                  <p className="text-sm font-semibold text-foreground">{ach.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{ach.description}</p>
                  {ach.unlocked ? (
                    <Badge variant="success" className="mt-2 text-[10px]">
                      已解锁 · {ach.date}
                    </Badge>
                  ) : (
                    <div className="mt-2">
                      <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                        <span>进度</span>
                        <span>{ach.progress}%</span>
                      </div>
                      <ProgressBar value={ach.progress || 0} color="accent" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
      <MobileNav />
    </div>
  );
}
