import { NavbarClient } from "@/components/navbar-client";
import { getCurrentProfile } from "@/lib/auth";
import { getPrimaryNavigation } from "@/lib/content/config";

export async function Navbar() {
  const profile = await getCurrentProfile();

  return (
    <NavbarClient
      navItems={getPrimaryNavigation()}
      userLabel={profile ? profile.nickname || "个人中心" : "登录"}
      userHref={profile ? "/dashboard" : "/login"}
      isAdmin={profile?.role === "admin"}
    />
  );
}
