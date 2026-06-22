"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { achievements, leaderboard, userData } from "@/data/mock";
import { Card, CardContent, Badge, ProgressBar, Avatar } from "@/components/UI";
import { Navbar, MobileNav } from "@/components/Navbar";

type Tab = "我的成就" | "排行榜";

const tabs: Tab[] = ["我的成就", "排行榜"];

const medals = ["🥇", "🥈", "🥉"];

export default function AchievementsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("我的成就");

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalXP = userData.totalXP;
  const streak = userData.streak;

  const stats = [
    { label: "已解锁徽章", value: unlockedCount, icon: "🏅", color: "text-primary" },
    { label: "总经验值", value: `${totalXP.toLocaleString()} XP`, icon: "⭐", color: "text-warning" },
    { label: "连续学习", value: `${streak}天`, icon: "🔥", color: "text-danger" },
  ];

  const top3 = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-bold text-foreground mb-2">成就激励</h1>
          <p className="text-muted-foreground">记录你的学习里程碑，挑战排行榜</p>
        </div>

        <div className="flex items-center gap-1 bg-muted rounded-xl p-1 mb-8 w-fit animate-slide-up" style={{ animationDelay: "0.1s" }}>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                activeTab === tab
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "我的成就" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-slide-up" style={{ animationDelay: "0.15s" }}>
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl">
                        {stat.icon}
                      </div>
                      <div>
                        <p className={cn("text-2xl font-bold", stat.color)}>{stat.value}</p>
                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <Card
                  key={achievement.id}
                  className={cn(
                    "animate-slide-up transition-all duration-300 hover:scale-[1.02] hover:shadow-lg group",
                    achievement.unlocked
                      ? "hover:border-primary/30"
                      : "opacity-75 hover:opacity-100"
                  )}
                  style={{ animationDelay: `${0.2 + index * 0.05}s` }}
                >
                  <CardContent className="py-5">
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        "w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 transition-all duration-300",
                        achievement.unlocked
                          ? "bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 animate-pulse-glow"
                          : "bg-muted grayscale group-hover:grayscale-0"
                      )}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground truncate">{achievement.title}</h3>
                          {achievement.unlocked && (
                            <Badge variant="success">已解锁</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>

                        {achievement.unlocked ? (
                          <p className="text-xs text-success font-medium">✨ {achievement.date} 解锁</p>
                        ) : (
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">进度</span>
                              <span className="text-xs font-medium text-primary">{achievement.progress}%</span>
                            </div>
                            <ProgressBar
                              value={achievement.progress || 0}
                              color={achievement.progress && achievement.progress >= 50 ? "accent" : "primary"}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "排行榜" && (
          <div className="space-y-8">
            <div className="flex items-end justify-center gap-4 sm:gap-6 pt-4 pb-8 animate-slide-up" style={{ animationDelay: "0.15s" }}>
              {[top3[1], top3[0], top3[2]].map((entry, displayIndex) => {
                const rank = entry.rank;
                const height = rank === 1 ? "h-36 sm:h-44" : rank === 2 ? "h-28 sm:h-36" : "h-24 sm:h-30";
                const podiumBg = rank === 1
                  ? "bg-gradient-to-t from-primary/20 to-primary/5 border-primary/30"
                  : rank === 2
                    ? "bg-gradient-to-t from-accent/20 to-accent/5 border-accent/30"
                    : "bg-gradient-to-t from-success/20 to-success/5 border-success/30";

                return (
                  <div key={entry.rank} className="flex flex-col items-center gap-2">
                    <div className={cn("text-4xl sm:text-5xl mb-1", rank === 1 && "animate-float")}>
                      {medals[rank - 1]}
                    </div>
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-3xl sm:text-4xl border-4 border-card shadow-lg">
                      {entry.avatar}
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-foreground text-sm sm:text-base">{entry.name}</p>
                      <p className="text-xs text-primary font-medium">{entry.xp.toLocaleString()} XP</p>
                    </div>
                    <div className={cn("w-20 sm:w-28 rounded-t-xl border border-b-0 flex items-center justify-center pb-2", podiumBg, height)}>
                      <span className="text-2xl sm:text-3xl font-bold text-foreground/30">#{rank}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <Card className="animate-slide-up" style={{ animationDelay: "0.25s" }}>
              <CardContent className="pt-6">
                <div className="space-y-1">
                  {leaderboard.map((entry) => {
                    const isCurrentUser = entry.name === userData.name;

                    return (
                      <div
                        key={entry.rank}
                        className={cn(
                          "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200",
                          isCurrentUser
                            ? "bg-primary/10 border border-primary/20"
                            : "hover:bg-muted"
                        )}
                      >
                        <div className="w-8 text-center">
                          {entry.rank <= 3 ? (
                            <span className="text-xl">{medals[entry.rank - 1]}</span>
                          ) : (
                            <span className="text-sm font-bold text-muted-foreground">#{entry.rank}</span>
                          )}
                        </div>

                        <Avatar emoji={entry.avatar} size="sm" />

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              "font-semibold text-sm",
                              isCurrentUser ? "text-primary" : "text-foreground"
                            )}>
                              {entry.name}
                            </span>
                            {isCurrentUser && (
                              <Badge variant="default">你</Badge>
                            )}
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-semibold text-foreground">{entry.xp.toLocaleString()} XP</p>
                          <p className="text-xs text-muted-foreground">🔥 {entry.streak}天</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  );
}
