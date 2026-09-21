import { createClient } from "@alif/database/server";
import { redirect } from "next/navigation";

export const HOSTEL_ROLES = ["admin", "super_admin", "hostel_manager"] as const;

type RoleRow = { roles: { name: string } | { name: string }[] | null };

/** Flattens the nested user_roles -> roles(name) shape Supabase returns. */
export function flattenRoleNames(rows: RoleRow[] | null): string[] {
  return (rows ?? [])
    .map((r) => {
      const role = r.roles;
      if (Array.isArray(role)) return role.map((x) => x.name);
      return role?.name;
    })
    .flat()
    .filter((n): n is string => Boolean(n));
}

/**
 * Resolves the signed-in user and their roles.
 * Returns null instead of redirecting, so server actions can return an
 * error shape rather than throwing a navigation.
 */
export async function getCurrentUserRoles() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: roles } = await supabase
    .from("user_roles")
    .select("roles(name)")
    .eq("user_id", user.id);

  return { supabase, user, roleNames: flattenRoleNames(roles) };
}

/** Page-level guard: redirects when the user may not manage the hostel. */
export async function requireHostelAccess() {
  const ctx = await getCurrentUserRoles();
  if (!ctx) redirect("/login?redirect=/hostel");
  if (!ctx.roleNames.some((r) => (HOSTEL_ROLES as readonly string[]).includes(r))) {
    redirect("/");
  }
  return ctx;
}

/** Action-level guard: returns an error shape instead of redirecting. */
export async function checkHostelAccess() {
  const ctx = await getCurrentUserRoles();
  if (!ctx) return { ok: false as const, error: "You are not signed in." };
  if (!ctx.roleNames.some((r) => (HOSTEL_ROLES as readonly string[]).includes(r))) {
    return { ok: false as const, error: "You do not have permission to manage the hostel." };
  }
  return { ok: true as const, ...ctx };
}
