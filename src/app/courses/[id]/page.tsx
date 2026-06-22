"use client";

import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { languages, levels, courses } from "@/data/mock";
import { Card, CardHeader, CardContent, Badge, ProgressBar, Button } from "@/components/UI";
import { Navbar, MobileNav } from "@/components/Navbar";
import Link from "next/link";

const typeConfig: Record<string, { icon: string; label: string; color: string; bg: string }> = {
  vocabulary: { icon: "📝", label: "词汇", color: "text-blue-600", bg: "bg-blue-50" },
  grammar: { icon: "📖", label: "语法", color: "text-violet-600", bg: "bg-violet-50" },
  speaking: { icon: "🎤", label: "口语", color: "text-emerald-600", bg: "bg-emerald-50" },
  listening: { icon: "👂", label: "听力", color: "text-amber-600", bg: "bg-amber-50" },
};

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;

  const course = courses.find((c) => c.id === courseId);
  const lang = course ? languages.find((l) => l.id === course.language) : undefined;
  const level = course ? levels.find((l) => l.id === course.level) : undefined;

  const completedCount = course?.lessons.filter((l) => l.completed).length ?? 0;
  const totalCount = course?.lessons.length ?? 0;
  const nextLesson = course?.lessons.find((l) => !l.completed);

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-6">
          <div className="text-center py-20">
            <span className="text-6xl block mb-4">🔍</span>
            <h2 className="text-xl font-bold text-foreground mb-2">课程未找到</h2>
            <p className="text-sm text-muted-foreground mb-6">该课程可能已被移除或不存在</p>
            <Button href="/courses" variant="primary">
              返回课程列表
            </Button>
          </div>
        </main>
        <MobileNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-6">
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <span>←</span>
          <span>返回课程列表</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 px-6 py-6">
                <div className="flex items-start gap-4">
                  <span className="text-5xl flex-shrink-0">{course.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className="text-sm">{lang?.flag}</span>
                      <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                        style={{ backgroundColor: `${level?.color}18`, color: level?.color }}
                      >
                        {level?.id} · {level?.name}
                      </span>
                    </div>
                    <h1 className="text-xl font-bold text-foreground mb-2">{course.title}</h1>
                    <p className="text-sm text-muted-foreground leading-relaxed">{course.description}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <span>👤</span>
                        <span>{course.students.toLocaleString()} 学生</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <span>⭐</span>
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <span>📚</span>
                        <span>{course.totalLessons} 课时</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-foreground">课程进度</h2>
                  <span className="text-sm font-medium text-primary">
                    {completedCount}/{totalCount} 已完成
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <ProgressBar
                  value={completedCount}
                  max={totalCount}
                  color="primary"
                  className="mb-4"
                />
                <div className="grid grid-cols-4 gap-3">
                  {Object.entries(typeConfig).map(([type, config]) => {
                    const count = course.lessons.filter((l) => l.type === type).length;
                    const done = course.lessons.filter((l) => l.type === type && l.completed).length;
                    return (
                      <div
                        key={type}
                        className={cn("flex flex-col items-center gap-1 p-3 rounded-xl", config.bg)}
                      >
                        <span className="text-xl">{config.icon}</span>
                        <span className={cn("text-xs font-semibold", config.color)}>
                          {done}/{count}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{config.label}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-lg font-bold text-foreground">课程列表</h2>
              </CardHeader>
              <CardContent>
                {course.lessons.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">课程内容准备中，敬请期待...</p>
                ) : (
                  <div className="space-y-2">
                    {course.lessons.map((lesson, index) => {
                      const config = typeConfig[lesson.type] ?? typeConfig.vocabulary;
                      const isNext = lesson.id === nextLesson?.id;
                      return (
                        <div
                          key={lesson.id}
                          className={cn(
                            "flex items-center gap-3 p-3 rounded-xl transition-all duration-200",
                            lesson.completed
                              ? "bg-muted/30"
                              : isNext
                                ? "bg-primary/5 border border-primary/20"
                                : "hover:bg-muted/50"
                          )}
                        >
                          <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center">
                            {lesson.completed ? (
                              <span className="text-emerald-500 text-lg">✅</span>
                            ) : (
                              <span className="text-muted-foreground text-sm font-medium">
                                {index + 1}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className={cn(
                                "text-sm font-medium truncate",
                                lesson.completed ? "text-muted-foreground line-through" : "text-foreground"
                              )}
                            >
                              {lesson.title}
                            </p>
                          </div>
                          <Badge
                            variant="default"
                            className={cn("text-[10px] px-1.5 py-0", config.bg, config.color)}
                          >
                            {config.icon} {config.label}
                          </Badge>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {lesson.duration}分钟
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-4xl">{course.icon}</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    {Math.round((completedCount / totalCount) * 100)}%
                  </p>
                  <p className="text-sm text-muted-foreground">课程完成度</p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">已学课时</span>
                    <span className="font-semibold text-foreground">{completedCount} / {totalCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">课程级别</span>
                    <span className="font-semibold text-foreground">{level?.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">学生人数</span>
                    <span className="font-semibold text-foreground">{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">课程评分</span>
                    <span className="font-semibold text-foreground">⭐ {course.rating}</span>
                  </div>
                </div>

                {nextLesson ? (
                  <Button variant="primary" size="lg" className="w-full">
                    {completedCount > 0 ? "继续学习" : "开始课程"}
                  </Button>
                ) : (
                  <Button variant="secondary" size="lg" className="w-full" disabled>
                    🎉 课程已完成
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
