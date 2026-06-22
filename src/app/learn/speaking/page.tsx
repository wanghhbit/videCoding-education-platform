"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Navbar, MobileNav } from "@/components/Navbar";
import { Card, CardHeader, CardContent, Badge, Button } from "@/components/UI";

const sentences = [
  { id: 1, text: "The weather is beautiful today.", phonetic: "ðə ˈwɛðər ɪz ˈbjuːtɪfəl təˈdeɪ", tips: "注意 weather 的 /ð/ 发音，舌尖轻触上齿" },
  { id: 2, text: "Could you please pass me the salt?", phonetic: "kʊd juː pliːz pæs miː ðə sɔːlt", tips: "Could you 连读时 /d/ 要弱化" },
  { id: 3, text: "I would like to reserve a table for two.", phonetic: "aɪ wʊd laɪk tuː rɪˈzɜːrv ə ˈteɪbəl fɔːr tuː", tips: "would like to 表示礼貌的请求" },
  { id: 4, text: "The concert starts at eight o'clock.", phonetic: "ðə ˈkɑːnsərt stɑːrts æt eɪt əˈklɑːk", tips: "注意 starts 和 at 之间的连读" },
  { id: 5, text: "She has been studying French for three years.", phonetic: "ʃiː hæz bɪn ˈstʌdiɪŋ frɛntʃ fɔːr θriː jɪərz", tips: "has been studying 是现在完成进行时" },
];

const tips = [
  { icon: "🎯", title: "放慢速度", desc: "刚开始练习时，放慢语速，确保每个单词发音清晰" },
  { icon: "🪞", title: "对着镜子练", desc: "观察自己的口型和面部表情，模仿母语者的发音方式" },
  { icon: "🔊", title: "大声朗读", desc: "不要害羞！大声朗读可以帮助你更好地掌握语音语调" },
  { icon: "📱", title: "录音对比", desc: "录下自己的发音，与原音对比，找出需要改进的地方" },
];

interface Attempt {
  sentenceId: number;
  sentence: string;
  score: number;
  stars: number;
  time: string;
}

export default function SpeakingPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);
  const [currentStars, setCurrentStars] = useState(0);
  const [attempts, setAttempts] = useState<Attempt[]>([]);

  const current = sentences[currentIdx];

  const handleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      const score = Math.floor(Math.random() * 30) + 70;
      const stars = score >= 95 ? 5 : score >= 85 ? 4 : score >= 75 ? 3 : score >= 60 ? 2 : 1;
      setCurrentScore(score);
      setCurrentStars(stars);
      setShowResult(true);
      setAttempts((prev) => [
        {
          sentenceId: current.id,
          sentence: current.text,
          score,
          stars,
          time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
        },
        ...prev,
      ]);
    } else {
      setShowResult(false);
      setIsRecording(true);
    }
  };

  const handleNext = () => {
    setShowResult(false);
    setCurrentIdx((prev) => (prev + 1) % sentences.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">口语跟读</h1>
          <p className="text-muted-foreground mt-1">大声朗读，提升你的口语表达能力</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="default">第 {currentIdx + 1}/{sentences.length} 句</Badge>
                    <Badge variant="accent">A2</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">点击按钮开始录音</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-muted/50 rounded-xl p-6 text-center">
                  <p className="text-xl sm:text-2xl font-semibold text-foreground leading-relaxed">{current.text}</p>
                  <p className="text-sm text-muted-foreground mt-3 font-mono">{current.phonetic}</p>
                </div>

                <div className="flex items-center justify-center gap-1.5 h-16">
                  {Array.from({ length: 24 }).map((_, i) => {
                    const height = isRecording
                      ? Math.random() * 48 + 8
                      : Math.sin((i / 24) * Math.PI) * 8 + 4;
                    return (
                      <div
                        key={i}
                        className={cn(
                          "w-1.5 rounded-full transition-all",
                          isRecording ? "bg-primary animate-pulse" : "bg-muted-foreground/20"
                        )}
                        style={{
                          height: `${height}px`,
                          animationDelay: isRecording ? `${i * 50}ms` : undefined,
                          animationDuration: isRecording ? `${300 + Math.random() * 400}ms` : undefined,
                        }}
                      />
                    );
                  })}
                </div>

                <div className="flex flex-col items-center gap-4">
                  <button
                    onClick={handleRecord}
                    className={cn(
                      "relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300",
                      isRecording
                        ? "bg-danger shadow-lg shadow-danger/30 scale-110"
                        : "bg-primary shadow-lg shadow-primary/30 hover:scale-105"
                    )}
                  >
                    {isRecording && (
                      <span className="absolute inset-0 rounded-full bg-danger/30 animate-ping" />
                    )}
                    <span className="relative text-3xl">{isRecording ? "⏹" : "🎤"}</span>
                  </button>
                  <span className="text-sm text-muted-foreground">
                    {isRecording ? "正在录音中... 点击停止" : "点击开始录音"}
                  </span>
                </div>

                {showResult && (
                  <div className="animate-slide-up bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-6 space-y-4">
                    <div className="text-center">
                      <div className="text-4xl mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={cn(i < currentStars ? "opacity-100" : "opacity-20")}>
                            {i < currentStars ? "⭐" : "☆"}
                          </span>
                        ))}
                      </div>
                      <p className="text-3xl font-bold text-primary">{currentScore} 分</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {currentStars >= 4 ? "太棒了！发音非常标准！" : currentStars >= 3 ? "不错，继续努力！" : "再试一次，你可以的！"}
                      </p>
                    </div>
                    <div className="bg-white/60 rounded-lg p-4">
                      <p className="text-sm font-medium text-foreground mb-1">💡 练习提示</p>
                      <p className="text-sm text-muted-foreground">{current.tips}</p>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="secondary" className="flex-1" onClick={() => { setShowResult(false); setIsRecording(false); }}>
                        再试一次
                      </Button>
                      <Button className="flex-1" onClick={handleNext}>
                        下一句 →
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {attempts.length > 0 && (
              <Card>
                <CardHeader>
                  <h2 className="text-sm font-semibold text-foreground">最近练习记录</h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {attempts.map((a, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary flex-shrink-0">
                          {a.score}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{a.sentence}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-muted-foreground">{a.time}</span>
                            <span className="text-xs">
                              {Array.from({ length: a.stars }).map((_, j) => (
                                <span key={j}>⭐</span>
                              ))}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-sm font-semibold text-foreground">📌 口语技巧</h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tips.map((tip, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="text-xl flex-shrink-0">{tip.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-foreground">{tip.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{tip.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-sm font-semibold text-foreground">📊 本次练习</h2>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-primary/5 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-primary">{attempts.length}</p>
                    <p className="text-xs text-muted-foreground">已练句子</p>
                  </div>
                  <div className="bg-accent/5 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-accent">
                      {attempts.length > 0 ? Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length) : 0}
                    </p>
                    <p className="text-xs text-muted-foreground">平均分</p>
                  </div>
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
