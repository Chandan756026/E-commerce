import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login", // Redirect unauthenticated users to the login page
  },
});

export const config = {
  matcher: ["/dashboard", "/profile", "/checkout"], // Protect these routes
};
