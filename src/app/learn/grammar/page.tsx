"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { grammarData } from "@/data/mock";
import { Card, CardHeader, CardContent, ProgressBar, Button } from "@/components/UI";
import { Navbar, MobileNav } from "@/components/Navbar";

interface QuestionResult {
  questionId: string;
  correct: boolean;
  userAnswer: string | number;
}

const allQuestions = grammarData.flatMap((g) =>
  g.questions.map((q) => ({ ...q, moduleTitle: g.title, moduleDescription: g.description }))
);

export default function GrammarPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [fillAnswer, setFillAnswer] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const totalQuestions = allQuestions.length;
  const currentQuestion = allQuestions[currentIdx];
  const correctCount = results.filter((r) => r.correct).length;

  const isCorrect = currentQuestion
    ? currentQuestion.type === "choice"
      ? selectedOption === currentQuestion.answer
      : fillAnswer.trim().toLowerCase() ===
        (currentQuestion as { type: "fill"; answer: string }).answer.toLowerCase()
    : false;

  const canSubmit =
    currentQuestion &&
    (currentQuestion.type === "choice"
      ? selectedOption !== null
      : fillAnswer.trim() !== "");

  const handleSubmit = useCallback(() => {
    if (!canSubmit || isSubmitted) return;

    const result: QuestionResult = {
      questionId: currentQuestion.id,
      correct: isCorrect,
      userAnswer:
        currentQuestion.type === "choice"
          ? (selectedOption as number)
          : fillAnswer.trim(),
    };

    setResults((prev) => [...prev, result]);
    setIsSubmitted(true);
  }, [
    canSubmit,
    isSubmitted,
    currentQuestion,
    isCorrect,
    selectedOption,
    fillAnswer,
  ]);

  const handleNext = useCallback(() => {
    if (currentIdx >= totalQuestions - 1) return;

    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setFillAnswer("");
      setIsSubmitted(false);
      setIsTransitioning(false);
    }, 300);
  }, [currentIdx, totalQuestions]);

  const handleRestart = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIdx(0);
      setSelectedOption(null);
      setFillAnswer("");
      setIsSubmitted(false);
      setResults([]);
      setIsTransitioning(false);
    }, 300);
  }, []);

  const isFinished = isSubmitted && currentIdx === totalQuestions - 1;
  const percentage = results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 lg:pb-12">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            📝 语法练习
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isFinished
              ? "练习完成！查看你的成绩"
              : `第 ${currentIdx + 1} 题 / 共 ${totalQuestions} 题`}
          </p>
        </div>

        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            正确 {correctCount}/{results.length}
          </span>
          <span className="text-sm font-medium text-primary">{percentage}%</span>
        </div>
        <ProgressBar
          value={currentIdx + (isSubmitted ? 1 : 0)}
          max={totalQuestions}
          color="primary"
          className="mb-8"
        />

        {isFinished ? (
          <div className="animate-slide-up">
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 px-8 py-12 text-center">
                <div className="text-6xl mb-4">
                  {percentage >= 80 ? "🎉" : percentage >= 60 ? "👍" : "💪"}
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-2">
                  练习完成！
                </h2>
                <p className="text-muted-foreground">
                  {percentage >= 80
                    ? "太棒了！你对语法掌握得非常好！"
                    : percentage >= 60
                    ? "不错的表现，继续加油！"
                    : "需要多加练习，加油！"}
                </p>
              </div>
              <CardContent className="pt-8">
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-success">{correctCount}</p>
                    <p className="text-sm text-muted-foreground">答对</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-danger">
                      {results.length - correctCount}
                    </p>
                    <p className="text-sm text-muted-foreground">答错</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">{percentage}%</p>
                    <p className="text-sm text-muted-foreground">正确率</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {allQuestions.map((q, idx) => {
                    const r = results[idx];
                    return (
                      <div
                        key={q.id}
                        className={cn(
                          "flex items-start gap-3 p-3 rounded-xl border transition-colors",
                          r?.correct
                            ? "bg-success/5 border-success/20"
                            : "bg-danger/5 border-danger/20"
                        )}
                      >
                        <span
                          className={cn(
                            "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white",
                            r?.correct ? "bg-success" : "bg-danger"
                          )}
                        >
                          {r?.correct ? "✓" : "✘"}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-foreground leading-relaxed">
                            {q.question}
                          </p>
                          {q.type === "fill" && (
                            <p className="text-xs text-muted-foreground mt-1">
                              你的答案: <span className="font-medium">{String(r?.userAnswer)}</span>
                              {" → "}
                              正确答案:{" "}
                              <span className="font-medium text-success">
                                {(q as { type: "fill"; answer: string }).answer}
                              </span>
                            </p>
                          )}
                          {q.type === "choice" && !r?.correct && (
                            <p className="text-xs text-muted-foreground mt-1">
                              你的选择:{" "}
                              <span className="font-medium text-danger">
                                {q.options?.[r?.userAnswer as number]}
                              </span>
                              {" → "}
                              正确答案:{" "}
                              <span className="font-medium text-success">
                                {q.options?.[q.answer as number]}
                              </span>
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-3">
                  <Button variant="secondary" className="flex-1" href="/learn/vocabulary">
                    返回单词
                  </Button>
                  <Button variant="primary" className="flex-1" onClick={handleRestart}>
                    再练一次
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div
            className={cn(
              "transition-all duration-300",
              isTransitioning ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
            )}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {currentQuestion.moduleTitle}
                  </span>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-medium",
                      currentQuestion.type === "choice"
                        ? "bg-accent/10 text-accent"
                        : "bg-warning/10 text-warning"
                    )}
                  >
                    {currentQuestion.type === "choice" ? "选择题" : "填空题"}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {currentQuestion.moduleDescription}
                </p>
              </CardHeader>
              <CardContent>
                <div className="mb-8">
                  <h2 className="text-xl sm:text-2xl font-semibold text-foreground leading-relaxed">
                    {currentQuestion.question}
                  </h2>
                </div>

                {currentQuestion.type === "choice" && currentQuestion.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {currentQuestion.options.map((opt, idx) => {
                      const isChosen = selectedOption === idx;
                      const isRight = isSubmitted && idx === currentQuestion.answer;
                      const isWrong = isSubmitted && isChosen && !isRight;

                      return (
                        <button
                          key={idx}
                          onClick={() => !isSubmitted && setSelectedOption(idx)}
                          disabled={isSubmitted}
                          className={cn(
                            "p-4 rounded-xl border-2 text-left transition-all duration-200 font-medium",
                            isSubmitted
                              ? isRight
                                ? "border-success bg-success/10 text-success"
                                : isWrong
                                ? "border-danger bg-danger/10 text-danger"
                                : "border-border bg-muted/30 text-muted-foreground"
                              : isChosen
                              ? "border-primary bg-primary/10 text-primary shadow-md"
                              : "border-border hover:border-primary/40 hover:bg-muted/50 text-foreground"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors",
                                isSubmitted
                                  ? isRight
                                    ? "border-success bg-success text-white"
                                    : isWrong
                                    ? "border-danger bg-danger text-white"
                                    : "border-muted-foreground/30 text-muted-foreground"
                                  : isChosen
                                  ? "border-primary bg-primary text-white"
                                  : "border-border text-muted-foreground"
                              )}
                            >
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="text-sm sm:text-base">{opt}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestion.type === "fill" && (
                  <div className="mb-8">
                    <input
                      type="text"
                      value={fillAnswer}
                      onChange={(e) => setFillAnswer(e.target.value)}
                      disabled={isSubmitted}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && canSubmit && !isSubmitted) {
                          handleSubmit();
                        }
                      }}
                      placeholder="输入你的答案..."
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border-2 text-base font-medium bg-card text-foreground placeholder:text-muted-foreground/60 outline-none transition-all duration-200",
                        isSubmitted
                          ? isCorrect
                            ? "border-success bg-success/5"
                            : "border-danger bg-danger/5"
                          : "border-border focus:border-primary focus:ring-2 focus:ring-primary/20"
                      )}
                    />
                  </div>
                )}

                {isSubmitted && (
                  <div
                    className={cn(
                      "p-4 rounded-xl border mb-6 animate-slide-up",
                      isCorrect
                        ? "bg-success/5 border-success/20"
                        : "bg-danger/5 border-danger/20"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{isCorrect ? "🎉" : "😅"}</span>
                      <span
                        className={cn(
                          "font-bold text-base",
                          isCorrect ? "text-success" : "text-danger"
                        )}
                      >
                        {isCorrect ? "回答正确！" : "回答错误"}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {currentQuestion.type === "choice"
                        ? isCorrect
                          ? `太棒了！正确答案就是「${currentQuestion.options?.[currentQuestion.answer as number]}」`
                          : `正确答案是「${currentQuestion.options?.[currentQuestion.answer as number]}」。${currentQuestion.answer === 0 ? "第三人称单数主语用动词原形的第三人称形式。" : "注意主语和动词的搭配。"}`
                        : isCorrect
                        ? `太棒了！正确答案就是「${(currentQuestion as { type: "fill"; answer: string }).answer}」`
                        : `正确答案是「${(currentQuestion as { type: "fill"; answer: string }).answer}」。注意动词的第三人称单数变化形式。`}
                    </p>
                  </div>
                )}

                <div className="flex gap-3">
                  {!isSubmitted ? (
                    <Button
                      variant="primary"
                      className="flex-1"
                      onClick={handleSubmit}
                      disabled={!canSubmit}
                    >
                      提交答案
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      className="flex-1"
                      onClick={handleNext}
                    >
                      {currentIdx >= totalQuestions - 1 ? "查看成绩" : "下一题 →"}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center gap-1.5 mt-6 justify-center">
              {allQuestions.map((_, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    idx < results.length
                      ? results[idx].correct
                        ? "bg-success w-4"
                        : "bg-danger w-4"
                      : idx === currentIdx
                      ? "bg-primary w-6"
                      : "bg-muted-foreground/20 w-1.5"
                  )}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  );
}
