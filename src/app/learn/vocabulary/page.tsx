"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { vocabularyData } from "@/data/mock";
import { Card, ProgressBar } from "@/components/UI";
import { Navbar, MobileNav } from "@/components/Navbar";

type WordStatus = "new" | "learning" | "mastered";

interface WordState {
  id: number;
  status: WordStatus;
  reviewCount: number;
}

function initWordStates(): WordState[] {
  return vocabularyData.map((w) => ({
    id: w.id,
    status: w.mastery >= 80 ? "mastered" : w.mastery >= 40 ? "learning" : "new",
    reviewCount: 0,
  }));
}

export default function VocabularyPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [wordStates, setWordStates] = useState<WordState[]>(initWordStates);
  const [viewMode, setViewMode] = useState<"flashcard" | "list">("flashcard");
  const [isAnimating, setIsAnimating] = useState(false);

  const currentWord = vocabularyData[currentIndex];
  const currentState = wordStates[currentIndex];
  const totalWords = vocabularyData.length;

  const masteredCount = wordStates.filter((s) => s.status === "mastered").length;
  const learningCount = wordStates.filter((s) => s.status === "learning").length;
  const newCount = wordStates.filter((s) => s.status === "new").length;

  const handleFlip = useCallback(() => {
    if (!isAnimating) {
      setIsFlipped((prev) => !prev);
    }
  }, [isAnimating]);

  const advanceToNext = useCallback(() => {
    setIsAnimating(true);
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % totalWords);
      setIsAnimating(false);
    }, 300);
  }, [totalWords]);

  const handleStatus = useCallback(
    (status: WordStatus) => {
      setWordStates((prev) =>
        prev.map((s, i) =>
          i === currentIndex
            ? { ...s, status, reviewCount: s.reviewCount + 1 }
            : s
        )
      );
      advanceToNext();
    },
    [currentIndex, advanceToNext]
  );

  const getMasteryColor = (mastery: number) => {
    if (mastery >= 80) return "text-success";
    if (mastery >= 40) return "text-warning";
    return "text-danger";
  };

  const getStatusBadge = (status: WordStatus) => {
    const map = {
      mastered: { label: "已掌握", className: "bg-emerald-100 text-emerald-700" },
      learning: { label: "学习中", className: "bg-amber-100 text-amber-700" },
      new: { label: "新词", className: "bg-slate-100 text-slate-600" },
    };
    return map[status];
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 lg:pb-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              🔤 单词记忆
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              当前进度 {currentIndex + 1} / {totalWords}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("flashcard")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                viewMode === "flashcard"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              卡片
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                viewMode === "list"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              列表
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 sm:gap-4 mb-8">
          <Card className="text-center py-3">
            <p className="text-2xl font-bold text-foreground">{totalWords}</p>
            <p className="text-xs text-muted-foreground">总词汇</p>
          </Card>
          <Card className="text-center py-3">
            <p className="text-2xl font-bold text-success">{masteredCount}</p>
            <p className="text-xs text-muted-foreground">已掌握</p>
          </Card>
          <Card className="text-center py-3">
            <p className="text-2xl font-bold text-warning">{learningCount}</p>
            <p className="text-xs text-muted-foreground">学习中</p>
          </Card>
          <Card className="text-center py-3">
            <p className="text-2xl font-bold text-muted-foreground">{newCount}</p>
            <p className="text-xs text-muted-foreground">新词</p>
          </Card>
        </div>

        <ProgressBar value={currentIndex + 1} max={totalWords} color="primary" className="mb-8" />

        {viewMode === "flashcard" ? (
          <div className="flex flex-col items-center">
            <div
              className="w-full max-w-md cursor-pointer mb-8"
              onClick={handleFlip}
              style={{ perspective: "1000px" }}
            >
              <div
                className={cn(
                  "relative w-full min-h-[320px] sm:min-h-[360px] transition-transform duration-500 ease-in-out",
                  isAnimating && "opacity-0 scale-95"
                )}
                style={{
                  transformStyle: "preserve-3d",
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                <div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-card to-card/80 border border-border shadow-xl p-8 flex flex-col items-center justify-center"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div className="absolute top-4 right-4">
                    <span
                      className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                        getStatusBadge(currentState.status).className
                      )}
                    >
                      {getStatusBadge(currentState.status).label}
                    </span>
                  </div>
                  <span className="text-4xl sm:text-5xl font-bold text-foreground mb-3">
                    {currentWord.word}
                  </span>
                  <span className="text-lg text-muted-foreground mb-4 font-mono">
                    {currentWord.phonetic}
                  </span>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          currentWord.mastery >= 80
                            ? "bg-success"
                            : currentWord.mastery >= 40
                            ? "bg-warning"
                            : "bg-danger"
                        )}
                        style={{ width: `${currentWord.mastery}%` }}
                      />
                    </div>
                    <span className={cn("text-xs font-medium", getMasteryColor(currentWord.mastery))}>
                      {currentWord.mastery}%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-6 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    点击翻转查看释义
                  </p>
                </div>

                <div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 shadow-xl p-8 flex flex-col items-center justify-center"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <span className="text-sm font-medium text-primary mb-2 uppercase tracking-wider">
                    中文释义
                  </span>
                  <span className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                    {currentWord.meaning}
                  </span>
                  <div className="w-12 h-px bg-border my-2" />
                  <p className="text-base text-muted-foreground italic text-center px-4 mt-2">
                    &ldquo;{currentWord.example}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 w-full max-w-md">
              <button
                onClick={() => handleStatus("new")}
                className="flex-1 py-3 px-4 rounded-xl bg-danger/10 text-danger font-semibold text-sm border border-danger/20 hover:bg-danger/20 active:scale-95 transition-all duration-200"
              >
                <span className="block text-lg mb-0.5">✘</span>
                不认识
              </button>
              <button
                onClick={() => handleStatus("learning")}
                className="flex-1 py-3 px-4 rounded-xl bg-warning/10 text-warning font-semibold text-sm border border-warning/20 hover:bg-warning/20 active:scale-95 transition-all duration-200"
              >
                <span className="block text-lg mb-0.5">~</span>
                模糊
              </button>
              <button
                onClick={() => handleStatus("mastered")}
                className="flex-1 py-3 px-4 rounded-xl bg-success/10 text-success font-semibold text-sm border border-success/20 hover:bg-success/20 active:scale-95 transition-all duration-200"
              >
                <span className="block text-lg mb-0.5">✔</span>
                认识
              </button>
            </div>
          </div>
        ) : (
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">#</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">单词</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground hidden sm:table-cell">音标</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">释义</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground hidden sm:table-cell">例句</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">掌握度</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {vocabularyData.map((word, idx) => {
                    const state = wordStates[idx];
                    const badge = getStatusBadge(state.status);
                    return (
                      <tr
                        key={word.id}
                        className={cn(
                          "border-b border-border last:border-0 transition-colors hover:bg-muted/50",
                          idx === currentIndex && "bg-primary/5"
                        )}
                      >
                        <td className="py-3 px-4 text-muted-foreground">{idx + 1}</td>
                        <td className="py-3 px-4 font-semibold text-foreground">{word.word}</td>
                        <td className="py-3 px-4 text-muted-foreground font-mono hidden sm:table-cell">
                          {word.phonetic}
                        </td>
                        <td className="py-3 px-4 text-foreground">{word.meaning}</td>
                        <td className="py-3 px-4 text-muted-foreground italic hidden sm:table-cell max-w-[200px] truncate">
                          {word.example}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div
                                className={cn(
                                  "h-full rounded-full",
                                  word.mastery >= 80
                                    ? "bg-success"
                                    : word.mastery >= 40
                                    ? "bg-warning"
                                    : "bg-danger"
                                )}
                                style={{ width: `${word.mastery}%` }}
                              />
                            </div>
                            <span className={cn("text-xs font-medium", getMasteryColor(word.mastery))}>
                              {word.mastery}%
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={cn(
                              "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
                              badge.className
                            )}
                          >
                            {badge.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {viewMode === "flashcard" && (
          <div className="flex items-center justify-center gap-2 mt-6">
            {vocabularyData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsFlipped(false);
                  setIsAnimating(true);
                  setTimeout(() => {
                    setCurrentIndex(idx);
                    setIsAnimating(false);
                  }, 150);
                }}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-300",
                  idx === currentIndex
                    ? "bg-primary w-6"
                    : wordStates[idx].status === "mastered"
                    ? "bg-success/60"
                    : wordStates[idx].status === "learning"
                    ? "bg-warning/60"
                    : "bg-muted-foreground/30"
                )}
              />
            ))}
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  );
}
