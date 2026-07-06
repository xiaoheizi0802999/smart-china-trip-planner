import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

describe("password auth flow", () => {
  it("submits login and registration through a same-origin API route", () => {
    const authFormSource = readFileSync(join(process.cwd(), "components/auth-form.tsx"), "utf8");

    expect(existsSync(join(process.cwd(), "app/api/auth/password/route.ts"))).toBe(true);
    expect(authFormSource).toContain('fetch("/api/auth/password"');
    expect(authFormSource).not.toContain("supabase.auth.signUp");
    expect(authFormSource).not.toContain("supabase.auth.signInWithPassword");
    expect(authFormSource).toContain("注册或登录暂时无法连接");
  });

  it("keeps auth inputs readable on the cinematic login background", () => {
    const authFormSource = readFileSync(join(process.cwd(), "components/auth-form.tsx"), "utf8");

    expect(authFormSource).toContain("bg-rice/94");
    expect(authFormSource).toContain("text-ink");
    expect(authFormSource).toContain("placeholder:text-soot/55");
    expect(authFormSource).toContain("text-soot/78");
  });

  it("keeps the floating navigation readable over bright video frames", () => {
    const navbarSource = readFileSync(join(process.cwd(), "components/navbar-client.tsx"), "utf8");

    expect(navbarSource).toContain("bg-ink/48");
    expect(navbarSource).toContain("text-rice/95");
    expect(navbarSource).toContain("font-semibold");
    expect(navbarSource).toContain("shadow-[0_14px_40px_rgba(0,0,0,0.22)]");
  });
});
