"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { languages, levels, courses } from "@/data/mock";
import { Card, CardContent, ProgressBar } from "@/components/UI";
import { Navbar, MobileNav } from "@/components/Navbar";
import Link from "next/link";

const languageTabs = [
  { id: "all", name: "全部", flag: "🌐" },
  ...languages.filter((l) => ["en", "ja", "ko"].includes(l.id)),
];

export default function CoursesPage() {
  const [selectedLang, setSelectedLang] = useState("all");
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  const toggleLevel = (id: string) => {
    setSelectedLevels((prev) => (prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]));
  };

  const filtered = courses.filter((c) => {
    if (selectedLang !== "all" && c.language !== selectedLang) return false;
    if (selectedLevels.length > 0 && !selectedLevels.includes(c.level)) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">课程中心</h1>
          <p className="text-sm text-muted-foreground mt-1">探索多语种课程，开启你的语言之旅</p>
        </div>

        <div className="relative mb-6">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">🔍</span>
          <input
            type="text"
            placeholder="搜索课程..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          />
        </div>

        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 scrollbar-none">
          {languageTabs.map((lang) => (
            <button
              key={lang.id}
              onClick={() => setSelectedLang(lang.id)}
              className={cn(
                "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
                selectedLang === lang.id
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <span className="text-xs text-muted-foreground mr-1">级别:</span>
          {levels.map((level) => (
            <button
              key={level.id}
              onClick={() => toggleLevel(level.id)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 border",
                selectedLevels.includes(level.id)
                  ? "text-white shadow-sm"
                  : "bg-card text-muted-foreground border-border hover:border-primary/30"
              )}
              style={
                selectedLevels.includes(level.id)
                  ? { backgroundColor: level.color, borderColor: level.color }
                  : undefined
              }
            >
              {level.id}
            </button>
          ))}
          {selectedLevels.length > 0 && (
            <button
              onClick={() => setSelectedLevels([])}
              className="px-3 py-1 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              清除筛选
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <Card className="py-16 text-center">
            <span className="text-5xl block mb-4">📭</span>
            <h3 className="text-lg font-semibold text-foreground mb-2">没有找到匹配的课程</h3>
            <p className="text-sm text-muted-foreground">试试调整筛选条件或搜索关键词</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((course) => {
              const lang = languages.find((l) => l.id === course.language);
              const level = levels.find((l) => l.id === course.level);
              const progress = Math.round((course.completedLessons / course.totalLessons) * 100);
              return (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <Card className="h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-4xl group-hover:scale-110 transition-transform duration-200">
                          {course.icon}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm">{lang?.flag}</span>
                          <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                            style={{ backgroundColor: `${level?.color}18`, color: level?.color }}
                          >
                            {level?.id} · {level?.name}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
                        {course.description}
                      </p>

                      <ProgressBar value={course.completedLessons} max={course.totalLessons} color="primary" className="mb-2" />

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <span>👤</span>
                            {(course.students / 1000).toFixed(1)}k
                          </span>
                          <span className="flex items-center gap-1">
                            <span>⭐</span>
                            {course.rating}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-primary">
                          {course.completedLessons}/{course.totalLessons} 课时
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  );
}
