"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { listeningData } from "@/data/mock";
import { Navbar, MobileNav } from "@/components/Navbar";
import { Card, CardHeader, CardContent, Badge, Button, ProgressBar } from "@/components/UI";

const totalExercises = listeningData.length;

interface AnswerState {
  questionId: string;
  selected: number;
  correct: boolean;
}

export default function ListeningPage() {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [answers, setAnswers] = useState<AnswerState[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  const exercise = listeningData[currentExercise];
  const questions = exercise.questions;
  const currentQuestion = questions[currentQuestionIdx];

  const exerciseAnswers = answers.filter((a) =>
    questions.some((q) => q.id === a.questionId)
  );
  const correctCount = exerciseAnswers.filter((a) => a.correct).length;

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      let p = progress;
      const interval = setInterval(() => {
        p += 2;
        if (p >= 100) {
          clearInterval(interval);
          setIsPlaying(false);
          setProgress(100);
          return;
        }
        setProgress(p);
      }, 100);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const handleAnswer = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentQuestion.answer;
    setAnswers((prev) => [...prev, { questionId: currentQuestion.id, selected: optionIdx, correct: isCorrect }]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleNextExercise = () => {
    setCurrentExercise((prev) => (prev + 1) % totalExercises);
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setProgress(0);
    setIsPlaying(false);
    setShowTranscript(false);
  };

  const formatTime = (pct: number) => {
    const [min, sec] = exercise.duration.split(":").map(Number);
    const totalSec = min * 60 + sec;
    const current = Math.floor((pct / 100) * totalSec);
    const m = Math.floor(current / 60);
    const s = current % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">听力训练</h1>
          <p className="text-muted-foreground mt-1">仔细聆听，提升你的听力理解能力</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="default">练习 {currentExercise + 1}/{totalExercises}</Badge>
                    <Badge variant={exercise.difficulty === "A2" ? "success" : "warning"}>{exercise.difficulty}</Badge>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <span>⏱</span>
                    <span>{exercise.duration}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">{exercise.title}</h2>
                  <div className="flex items-center gap-3 mt-3">
                    <Button
                      onClick={handlePlay}
                      className={cn("w-14 h-14 rounded-full text-xl flex-shrink-0", isPlaying && "bg-danger hover:bg-danger/90 shadow-danger/20")}
                    >
                      {isPlaying ? "⏸" : "▶"}
                    </Button>
                    <div className="flex-1 space-y-1">
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden cursor-pointer" onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const pct = ((e.clientX - rect.left) / rect.width) * 100;
                        setProgress(Math.max(0, Math.min(100, pct)));
                      }}>
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-100"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{formatTime(progress)}</span>
                        <span>{exercise.duration}</span>
                      </div>
                    </div>
                    <button onClick={handleReset} className="text-muted-foreground hover:text-foreground transition-colors text-lg">
                      🔄
                    </button>
                  </div>
                </div>

                {progress > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">播放速度:</span>
                    {["0.75x", "1.0x", "1.25x", "1.5x"].map((speed) => (
                      <button
                        key={speed}
                        className={cn(
                          "px-2 py-0.5 rounded text-xs font-medium transition-colors",
                          speed === "1.0x" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                        )}
                      >
                        {speed}
                      </button>
                    ))}
                  </div>
                )}

                <div>
                  <button
                    onClick={() => setShowTranscript(!showTranscript)}
                    className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                  >
                    <span>{showTranscript ? "🔽" : "▶️"}</span>
                    {showTranscript ? "隐藏原文" : "查看听力原文"}
                  </button>
                  {showTranscript && (
                    <div className="mt-3 bg-muted/50 rounded-xl p-4 animate-slide-up">
                      <pre className="text-sm text-foreground whitespace-pre-wrap leading-relaxed font-sans">
                        {exercise.transcript}
                      </pre>
                    </div>
                  )}
                </div>

                <div className="border-t border-border pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-foreground">
                      问题 {currentQuestionIdx + 1}/{questions.length}
                    </h3>
                    {exerciseAnswers.length > 0 && (
                      <Badge variant={correctCount === exerciseAnswers.length ? "success" : "default"}>
                        {correctCount}/{exerciseAnswers.length} 正确
                      </Badge>
                    )}
                  </div>

                  <p className="text-foreground font-medium mb-4">{currentQuestion.question}</p>

                  <div className="space-y-2">
                    {currentQuestion.options.map((option, i) => {
                      const answerForQ = answers.find((a) => a.questionId === currentQuestion.id);
                      const isThisSelected = selectedOption === i;
                      const isCorrectOption = i === currentQuestion.answer;
                      const isAnswered = answerForQ !== undefined;

                      return (
                        <button
                          key={i}
                          onClick={() => handleAnswer(i)}
                          disabled={isAnswered}
                          className={cn(
                            "w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all duration-200",
                            isAnswered
                              ? isCorrectOption
                                ? "border-success bg-success/5 text-success"
                                : isThisSelected && !isCorrectOption
                                  ? "border-danger bg-danger/5 text-danger"
                                  : "border-border bg-muted/30 text-muted-foreground"
                              : isThisSelected
                                ? "border-primary bg-primary/5 text-primary"
                                : "border-border hover:border-primary/30 hover:bg-muted/50 text-foreground"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <span className={cn(
                              "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border",
                              isAnswered && isCorrectOption
                                ? "bg-success text-white border-success"
                                : isAnswered && isThisSelected
                                  ? "bg-danger text-white border-danger"
                                  : "border-border text-muted-foreground"
                            )}>
                              {isAnswered && isCorrectOption ? "✓" : isAnswered && isThisSelected ? "✗" : String.fromCharCode(65 + i)}
                            </span>
                            <span>{option}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div className="mt-4 animate-slide-up">
                      <div className={cn(
                        "p-4 rounded-xl text-sm",
                        selectedOption === currentQuestion.answer
                          ? "bg-success/5 text-success"
                          : "bg-danger/5 text-danger"
                      )}>
                        {selectedOption === currentQuestion.answer ? (
                          <p className="font-medium">✅ 回答正确！</p>
                        ) : (
                          <p className="font-medium">❌ 回答错误，正确答案是 {String.fromCharCode(65 + currentQuestion.answer)}</p>
                        )}
                      </div>
                      {currentQuestionIdx < questions.length - 1 && (
                        <Button className="mt-3 w-full" onClick={handleNextQuestion}>
                          下一个问题 →
                        </Button>
                      )}
                      {currentQuestionIdx === questions.length - 1 && (
                        <Button className="mt-3 w-full" onClick={handleNextExercise}>
                          {currentExercise < totalExercises - 1 ? "下一个练习 →" : "重新开始"}
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-sm font-semibold text-foreground">📊 得分统计</h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-primary/5 rounded-xl p-3 text-center">
                      <p className="text-2xl font-bold text-primary">{correctCount}</p>
                      <p className="text-xs text-muted-foreground">正确</p>
                    </div>
                    <div className="bg-muted rounded-xl p-3 text-center">
                      <p className="text-2xl font-bold text-muted-foreground">{exerciseAnswers.length - correctCount}</p>
                      <p className="text-xs text-muted-foreground">错误</p>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>正确率</span>
                      <span>{exerciseAnswers.length > 0 ? Math.round((correctCount / exerciseAnswers.length) * 100) : 0}%</span>
                    </div>
                    <ProgressBar
                      value={exerciseAnswers.length > 0 ? correctCount : 0}
                      max={exerciseAnswers.length || 1}
                      color={correctCount >= exerciseAnswers.length * 0.8 ? "success" : "warning"}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-sm font-semibold text-foreground">🎧 练习列表</h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {listeningData.map((ex, i) => {
                    const exAnswers = answers.filter((a) => ex.questions.some((q) => q.id === a.questionId));
                    const exCorrect = exAnswers.filter((a) => a.correct).length;
                    return (
                      <button
                        key={ex.id}
                        onClick={() => {
                          setCurrentExercise(i);
                          setCurrentQuestionIdx(0);
                          setSelectedOption(null);
                          setProgress(0);
                          setIsPlaying(false);
                          setShowTranscript(false);
                        }}
                        className={cn(
                          "w-full text-left p-3 rounded-xl transition-all duration-200",
                          i === currentExercise
                            ? "bg-primary/10 border border-primary/20"
                            : "hover:bg-muted/50"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-foreground">{ex.title}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs text-muted-foreground">⏱ {ex.duration}</span>
                              <Badge variant={ex.difficulty === "A2" ? "success" : "warning"} className="text-[10px]">
                                {ex.difficulty}
                              </Badge>
                            </div>
                          </div>
                          {exAnswers.length > 0 && (
                            <span className={cn(
                              "text-xs font-bold",
                              exCorrect === exAnswers.length ? "text-success" : "text-muted-foreground"
                            )}>
                              {exCorrect}/{exAnswers.length}
                            </span>
                          )}
                        </div>
                      </button>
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
