import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardRedirect() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const role = (session.user as any)?.role || "STUDENT";

  if (role === "STUDENT") {
    redirect("/student/dashboard");
  } else if (role === "TUTOR") {
    redirect("/tutor/dashboard");
  } else if (role === "PARENT") {
    redirect("/parent/dashboard");
  } else {
    redirect("/");
  }
}
