import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { safePath } from "@/lib/user";

export const metadata: Metadata = { title: "Login" };

const googleProblems: Record<string, string> = {
  unavailable: "Google login is not set up yet. Please use your email and password.",
  cancelled: "Google login was cancelled.",
  failed: "Google login did not work. Please try again.",
  "email-taken": "This email already has a CareSync password. Please log in with it below.",
  suspended: "This account is suspended. Please contact support.",
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next, google } = await searchParams;
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Log in to CareSync</h1>
      <p className="mt-2 text-muted-foreground">See your appointments, payments and prescriptions in one place.</p>
      <LoginForm nextPath={safePath(next)} problem={typeof google === "string" ? googleProblems[google] : undefined} />
    </>
  );
}
