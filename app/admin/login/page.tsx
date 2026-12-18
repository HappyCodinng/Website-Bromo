import { redirect } from "next/navigation";
import { requireAuth } from "@/lib/auth-guard";
import LoginForm from "@/components/admin/LoginForm";

export default async function AdminLoginPage() {
  if (await requireAuth()) redirect("/admin");
  return <LoginForm />;
}