"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, LockKeyhole, UserPlus } from "lucide-react";
import { toast } from "sonner";

export function AuthForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.includes("@") || password.length < 6) {
      toast.error("请输入有效邮箱，密码至少 6 位");
      return;
    }

    setLoading(true);
    let response: Response;
    try {
      response = await fetch("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, email, password })
      });
    } catch {
      setLoading(false);
      toast.error("注册或登录暂时无法连接，请检查网络后重试");
      return;
    }

    const result = await response.json().catch(() => ({}));
    setLoading(false);

    if (!response.ok) {
      toast.error(result.error || "注册或登录暂时无法连接，请稍后重试");
      return;
    }

    if (result.hasSession) {
      await fetch("/api/profile/ensure", { method: "POST" });
      toast.success(result.message || (mode === "login" ? "欢迎回来" : "注册成功"));
      router.push(params.get("next") || "/dashboard");
      router.refresh();
      return;
    }

    toast.success(result.message || "注册成功，请检查邮箱确认邮件后登录");
    setMode("login");
  }

  return (
    <div className="glass-panel w-full max-w-md rounded-lg bg-rice/94 p-7 text-ink shadow-soft ring-1 ring-ink/10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-wine">
          Account
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-ink">
          {mode === "login" ? "回到你的旅行空间" : "创建旅行账户"}
        </h1>
        <p className="mt-3 text-sm leading-7 text-soot/78">
          登录后可以生成 AI 行程、保存历史记录、收藏旅行方案和开通 VIP。
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">邮箱</span>
          <span className="flex items-center gap-3 rounded-lg border border-soot/22 bg-white/92 px-4 py-3 transition focus-within:border-bamboo focus-within:bg-white">
            <Mail className="h-4 w-4 text-soot/62" />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-soot/55"
              placeholder="you@example.com"
            />
          </span>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">密码</span>
          <span className="flex items-center gap-3 rounded-lg border border-soot/22 bg-white/92 px-4 py-3 transition focus-within:border-bamboo focus-within:bg-white">
            <LockKeyhole className="h-4 w-4 text-soot/62" />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-soot/55"
              placeholder="至少 6 位"
            />
          </span>
        </label>
        <button
          type="submit"
          disabled={loading}
          className="focus-ring flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-rice transition hover:-translate-y-0.5 hover:bg-moss disabled:cursor-not-allowed disabled:opacity-60"
        >
          <UserPlus className="h-4 w-4" />
          {loading ? "处理中..." : mode === "login" ? "登录" : "注册"}
        </button>
      </form>
      <button
        onClick={() => setMode(mode === "login" ? "register" : "login")}
        className="mt-5 text-sm font-semibold text-soot/78 transition hover:text-wine"
      >
        {mode === "login" ? "还没有账户？创建一个" : "已有账户？去登录"}
      </button>
    </div>
  );
}
