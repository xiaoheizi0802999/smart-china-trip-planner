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
});
