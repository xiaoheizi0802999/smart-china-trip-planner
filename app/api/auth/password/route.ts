import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const passwordAuthSchema = z.object({
  mode: z.enum(["login", "register"]),
  email: z.string().email(),
  password: z.string().min(6)
});

export async function POST(request: Request) {
  const payload = passwordAuthSchema.safeParse(await request.json().catch(() => null));

  if (!payload.success) {
    return NextResponse.json({ error: "请输入有效邮箱，密码至少 6 位" }, { status: 400 });
  }

  const { mode, email, password } = payload.data;

  try {
    const supabase = await createSupabaseServerClient();
    const result =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { nickname: email.split("@")[0] }
            }
          });

    if (result.error) {
      return NextResponse.json({ error: result.error.message }, { status: 400 });
    }

    return NextResponse.json({
      hasSession: Boolean(result.data.session),
      message:
        mode === "login"
          ? "欢迎回来"
          : result.data.session
            ? "注册成功"
            : "注册成功，请检查邮箱确认邮件后登录"
    });
  } catch (error) {
    const message =
      error instanceof Error && error.message.toLowerCase().includes("fetch")
        ? "注册或登录暂时无法连接，请检查网络或稍后重试。"
        : "注册或登录暂时无法连接，请稍后重试。";

    return NextResponse.json({ error: message }, { status: 502 });
  }
}
