"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { communityPosts } from "@/data/mock";
import { Card, CardContent, Badge, Button, Avatar } from "@/components/UI";
import { Navbar, MobileNav } from "@/components/Navbar";

type Tab = "最新" | "热门" | "精华";

const allTags = ["日语", "英语", "韩语", "法语", "学习方法", "Speaking", "考试", "学习心得"];

const tagColors: Record<string, "default" | "success" | "warning" | "danger" | "accent"> = {
  日语: "danger",
  英语: "default",
  韩语: "accent",
  法语: "warning",
  学习方法: "success",
  Speaking: "default",
  考试: "danger",
  学习心得: "accent",
};

const tabs: Tab[] = ["最新", "热门", "精华"];

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<Tab>("最新");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [expandedPost, setExpandedPost] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newTags, setNewTags] = useState<string[]>([]);

  const filteredPosts = communityPosts.filter((post) => {
    if (selectedTag && !post.tags.includes(selectedTag)) return false;
    return true;
  });

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (activeTab === "热门") return b.likes - a.likes;
    if (activeTab === "精华") return b.comments - a.comments;
    return 0;
  });

  const handleTagToggle = (tag: string) => {
    setNewTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const handleSubmit = () => {
    setShowModal(false);
    setNewTitle("");
    setNewContent("");
    setNewTags([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-bold text-foreground mb-2">社区交流</h1>
          <p className="text-muted-foreground">与 {communityPosts.length * 320 + 1280} 位学习者一起交流学习心得</p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-1 bg-muted rounded-xl p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  activeTab === tab
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          <Button onClick={() => setShowModal(true)}>✏️ 发帖</Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 animate-slide-up" style={{ animationDelay: "0.15s" }}>
          <button
            onClick={() => setSelectedTag(null)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border",
              !selectedTag
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/50"
            )}
          >
            全部
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border",
                selectedTag === tag
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50"
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {sortedPosts.map((post, index) => (
            <Card
              key={post.id}
              className="cursor-pointer animate-slide-up group"
              style={{ animationDelay: `${0.2 + index * 0.05}s` }}
              onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Avatar emoji={post.avatar} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-foreground">{post.author}</span>
                      <span className="text-xs text-muted-foreground">{post.time}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className={cn(
                      "text-sm text-muted-foreground leading-relaxed mb-3 transition-all duration-300",
                      expandedPost === post.id ? "" : "line-clamp-2"
                    )}>
                      {post.content}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant={tagColors[tag] || "default"}>
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5 hover:text-danger transition-colors">
                        <span>❤️</span>
                        <span>{post.likes}</span>
                      </span>
                      <span className="flex items-center gap-1.5 hover:text-primary transition-colors">
                        <span>💬</span>
                        <span>{post.comments}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sortedPosts.length === 0 && (
          <Card className="animate-slide-up">
            <CardContent className="py-16 text-center">
              <span className="text-5xl block mb-4">🔍</span>
              <h3 className="text-lg font-semibold text-foreground mb-2">没有找到相关帖子</h3>
              <p className="text-sm text-muted-foreground">试试其他标签或查看全部帖子</p>
            </CardContent>
          </Card>
        )}
      </main>

      <MobileNav />

      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <Card className="relative w-full max-w-lg animate-slide-up z-10">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">发表新帖</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors text-muted-foreground"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">标题</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="输入帖子标题..."
                    className="w-full px-4 py-2.5 bg-muted border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">内容</label>
                  <textarea
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="分享你的想法..."
                    rows={5}
                    className="w-full px-4 py-2.5 bg-muted border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">标签</label>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagToggle(tag)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border",
                          newTags.includes(tag)
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-muted text-muted-foreground border-border hover:border-primary/50"
                        )}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button variant="secondary" className="flex-1" onClick={() => setShowModal(false)}>
                    取消
                  </Button>
                  <Button className="flex-1" onClick={handleSubmit}>
                    发布
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
