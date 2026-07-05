import Image from "next/image";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { pageHeroImages } from "@/lib/data";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-ink pt-20 text-rice">
      <section className="container-shell grid min-h-[calc(100vh-5rem)] items-center gap-10 py-12 lg:grid-cols-[1fr_0.8fr]">
        <div className="relative hidden h-[680px] overflow-hidden rounded-lg shadow-soft lg:block">
          <Image
            src={pageHeroImages.planner}
            alt="中国旅行街景"
            fill
            sizes="50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/18 to-transparent" />
          <div className="absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.5)]" />
          <div className="absolute bottom-8 left-8 right-8 text-rice">
            <p className="text-sm uppercase tracking-[0.24em] text-gold">Private Journey</p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight">
              登录后，影像灵感、AI 路线和收藏都会回到你的旅行空间。
            </h1>
          </div>
        </div>
        <Suspense fallback={<div className="rounded-lg bg-rice p-8 text-ink">正在准备登录表单...</div>}>
          <AuthForm />
        </Suspense>
      </section>
    </main>
  );
}
