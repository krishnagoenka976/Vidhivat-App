import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardRedirect() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  if (session.user.role === "DEVELOPER") {
    redirect("/dashboard/developer");
  } else if (session.user.role === "ADMIN") {
    redirect("/admin");
  } else {
    redirect("/dashboard/buyer");
  }
}
