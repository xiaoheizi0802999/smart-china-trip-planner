"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Crown } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/confirm-dialog";

export function VipPlanCard({ isVip }: { isVip?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function openVip() {
    setLoading(true);
    const response = await fetch("/api/vip/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        planName: "中国旅行俱乐部月卡",
        planType: "monthly",
        price: 39
      })
    });
    const data = await response.json();
    setLoading(false);
    setOpen(false);

    if (!response.ok) {
      toast.error(data.error || "开通失败");
      return;
    }

    toast.success("VIP 已开通，今日额度已提升到 20 次");
    router.refresh();
  }

  return (
    <>
      <div className="soft-border rounded-lg bg-ink p-7 text-rice shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-gold">Travel Club</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold">中国旅行俱乐部月卡</h2>
          </div>
          <Crown className="h-8 w-8 text-gold" />
        </div>
        <p className="mt-5 text-sm leading-7 text-rice/70">
          每日 20 次 AI 规划、更详细路线、更多城市组合和更完整的历史收藏能力。
        </p>
        <div className="mt-7 flex items-end gap-2">
          <span className="font-serif text-5xl font-semibold">¥39</span>
          <span className="pb-2 text-rice/58">/ 30 天 mock payment</span>
        </div>
        <ul className="mt-7 space-y-3 text-sm text-rice/76">
          {["每日 20 次 AI 规划", "高级旅行偏好与详细路线", "更多收藏和历史记录", "优先生成与高级模板"].map(
            (item) => (
              <li key={item} className="flex items-center gap-3">
                <Check className="h-4 w-4 text-gold" />
                {item}
              </li>
            )
          )}
        </ul>
        <button
          onClick={() => setOpen(true)}
          disabled={loading || isVip}
          className="focus-ring mt-8 w-full rounded-full bg-rice px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isVip ? "你已是 VIP" : loading ? "处理中..." : "立即开通"}
        </button>
      </div>
      <ConfirmDialog
        open={open}
        title="确认开通 VIP"
        description="这将创建一笔模拟支付订单，不会接入真实支付。确认后你的会员状态会写入 Supabase，并获得 30 天 VIP 权益。"
        confirmText="确认模拟支付"
        onCancel={() => setOpen(false)}
        onConfirm={openVip}
      />
    </>
  );
}
