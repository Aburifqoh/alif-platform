import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes that require authentication
const PROTECTED_ROUTES = ["/portal", "/hostel/portal", "/admin", "/executive"];

// Routes that additionally require one of the listed roles.
// Longest prefix wins, so /portal/hostel is checked before /portal.
// Applicants are not residents yet, so these stay open to any signed-in member.
const ROLE_EXEMPT = ["/portal/hostel/apply", "/portal/hostel/application"];

const ROLE_ROUTES: Record<string, string[]> = {
  "/executive": ["executive", "admin", "super_admin"],
  "/admin": ["admin", "super_admin"],
  "/portal/hostel": ["hostel_resident", "hostel_manager", "admin", "super_admin"],
  "/portal/teacher": ["teacher", "admin", "super_admin"],
};

function requiredRolesFor(pathname: string): string[] | null {
  const match = Object.keys(ROLE_ROUTES)
    .filter((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
    .sort((a, b) => b.length - a.length)[0];
  return match ? ROLE_ROUTES[match] : null;
}

export async function middleware(request: NextRequest) {
  try {
    let response = NextResponse.next({ request });

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      // Misconfiguration is logged server-side only. Echoing environment
      // details back to the client would disclose deployment internals.
      console.error("[middleware] Supabase environment variables are not configured");
      return new NextResponse("Service temporarily unavailable", { status: 503 });
    }

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    });

    const { data: { user } } = await supabase.auth.getUser();
    const pathname = request.nextUrl.pathname;

    const requiresAuth = PROTECTED_ROUTES.some((route) => pathname.startsWith(route));

    if (requiresAuth && !user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Role gate. Only queried for paths that actually declare required roles,
    // so ordinary portal traffic costs no extra round trip.
    if (user && !ROLE_EXEMPT.some((route) => pathname === route || pathname.startsWith(`${route}/`))) {
      const required = requiredRolesFor(pathname);
      if (required) {
        const { data: roleRows } = await supabase
          .from("user_roles")
          .select("roles(name)")
          .eq("user_id", user.id);

        const roleNames = (roleRows ?? [])
          .map((r) => {
            const role = (r as { roles: { name: string } | { name: string }[] | null }).roles;
            return Array.isArray(role) ? role.map((x) => x.name) : role?.name;
          })
          .flat()
          .filter((n): n is string => Boolean(n));

        if (!roleNames.some((r) => required.includes(r))) {
          const deniedUrl = new URL("/portal", request.url);
          deniedUrl.searchParams.set("denied", pathname);
          return NextResponse.redirect(deniedUrl);
        }
      }
    }

    // If user is logged in and trying to access auth pages, send them onward
    if (user && (pathname === "/login" || pathname === "/register")) {
      return NextResponse.redirect(new URL("/portal", request.url));
    }

    return response;
  } catch (err) {
    // Never return the message or stack to the client.
    console.error("[middleware] unhandled exception", err);
    return new NextResponse("Something went wrong", { status: 500 });
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|assets|api/webhooks|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
