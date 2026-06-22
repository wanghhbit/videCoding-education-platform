"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { languages } from "@/data/mock";
import { Button } from "@/components/UI";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    languages?: string;
    terms?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const toggleLanguage = (langId: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(langId) ? prev.filter((id) => id !== langId) : [...prev, langId]
    );
    if (errors.languages) {
      setErrors((prev) => ({ ...prev, languages: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
      languages?: string;
      terms?: string;
    } = {};

    if (!name) {
      newErrors.name = "请输入姓名";
    } else if (name.length < 2) {
      newErrors.name = "姓名至少需要2个字符";
    }

    if (!email) {
      newErrors.email = "请输入邮箱地址";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "请输入有效的邮箱地址";
    }

    if (!password) {
      newErrors.password = "请输入密码";
    } else if (password.length < 8) {
      newErrors.password = "密码至少需要8个字符";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      newErrors.password = "密码需包含大小写字母和数字";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "请确认密码";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "两次输入的密码不一致";
    }

    if (selectedLanguages.length === 0) {
      newErrors.languages = "请至少选择一种语言";
    }

    if (!agreeToTerms) {
      newErrors.terms = "请同意服务条款";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    alert("注册功能暂未实现");
  };

  return (
    <div className="min-h-screen flex bg-background">
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-primary via-accent to-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMC0zMHY2aDZ2LTZoLTZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40" />
        <div className="relative z-10 flex flex-col items-center justify-center w-full p-12 text-white">
          <Link href="/" className="flex items-center gap-3 mb-8">
            <span className="text-5xl">🌐</span>
            <span className="text-4xl font-bold">LinguaFlow</span>
          </Link>
          <h1 className="text-3xl font-bold text-center mb-4">
            开启语言学习之旅
          </h1>
          <p className="text-white/80 text-center text-lg max-w-md leading-relaxed">
            注册账号，选择你感兴趣的语言，开始沉浸式学习体验
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {languages.slice(0, 6).map((lang, index) => (
              <div
                key={lang.id}
                className="text-center animate-float"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <span className="text-4xl block mb-1">{lang.flag}</span>
                <span className="text-xs text-white/80">{lang.native}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🌐</span>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                LinguaFlow
              </span>
            </Link>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">创建账号</h2>
            <p className="text-muted-foreground">
              已有账号？{" "}
              <Link href="/auth/login" className="text-primary hover:text-primary/80 font-medium transition-colors">
                立即登录
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                姓名
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                className={cn(
                  "w-full px-4 py-3 rounded-xl border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200",
                  errors.name ? "border-danger" : "border-border"
                )}
                placeholder="请输入你的姓名"
              />
              {errors.name && (
                <p className="mt-1.5 text-sm text-danger">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                邮箱地址
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                className={cn(
                  "w-full px-4 py-3 rounded-xl border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200",
                  errors.email ? "border-danger" : "border-border"
                )}
                placeholder="请输入邮箱地址"
              />
              {errors.email && (
                <p className="mt-1.5 text-sm text-danger">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1.5">
                密码
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                className={cn(
                  "w-full px-4 py-3 rounded-xl border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200",
                  errors.password ? "border-danger" : "border-border"
                )}
                placeholder="请设置密码（至少8位，含大小写字母和数字）"
              />
              {errors.password && (
                <p className="mt-1.5 text-sm text-danger">{errors.password}</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-1.5">
                确认密码
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) {
                    setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                  }
                }}
                className={cn(
                  "w-full px-4 py-3 rounded-xl border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200",
                  errors.confirmPassword ? "border-danger" : "border-border"
                )}
                placeholder="请再次输入密码"
              />
              {errors.confirmPassword && (
                <p className="mt-1.5 text-sm text-danger">{errors.confirmPassword}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                感兴趣的语言（可多选）
              </label>
              <div className="grid grid-cols-2 gap-3">
                {languages.map((lang) => (
                  <label
                    key={lang.id}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-200",
                      selectedLanguages.includes(lang.id)
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={selectedLanguages.includes(lang.id)}
                      onChange={() => toggleLanguage(lang.id)}
                      className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20"
                    />
                    <span className="text-xl">{lang.flag}</span>
                    <span className="text-sm font-medium text-foreground">{lang.native}</span>
                  </label>
                ))}
              </div>
              {errors.languages && (
                <p className="mt-1.5 text-sm text-danger">{errors.languages}</p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeToTerms}
                  onChange={(e) => {
                    setAgreeToTerms(e.target.checked);
                    if (errors.terms) {
                      setErrors((prev) => ({ ...prev, terms: undefined }));
                    }
                  }}
                  className="w-4 h-4 mt-0.5 rounded border-border text-primary focus:ring-primary/20"
                />
                <span className="text-sm text-muted-foreground">
                  我已阅读并同意{" "}
                  <Link href="#" className="text-primary hover:text-primary/80 transition-colors">
                    服务条款
                  </Link>{" "}
                  和{" "}
                  <Link href="#" className="text-primary hover:text-primary/80 transition-colors">
                    隐私政策
                  </Link>
                </span>
              </label>
              {errors.terms && (
                <p className="mt-1.5 text-sm text-danger">{errors.terms}</p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  注册中...
                </>
              ) : (
                "创建账号"
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
