import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, redirect } = context;

  // Paths that don't require authentication
  if (url.pathname === "/login" || url.pathname.startsWith("/_") || url.pathname.startsWith("/api")) {
    return next();
  }

  const isAuthenticated = cookies.get("auth_session")?.value === "true";

  if (!isAuthenticated) {
    return redirect("/login");
  }

  return next();
});
