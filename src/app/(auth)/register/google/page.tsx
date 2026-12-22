import type { Metadata } from "next";
import { GoogleSignupForm } from "@/components/auth/google-signup-form";

export const metadata: Metadata = { title: "Finish your account" };

export default function GoogleSignupPage() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">One last question</h1>
      <p className="mt-2 text-muted-foreground">Google confirmed your email. How will you use CareSync?</p>
      <GoogleSignupForm />
    </>
  );
}
