import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@ai-powered/invoice-intake/components/LoginForm";

export default function IntakeLoginPage() {
  if (process.env.INTAKE_REQUIRE_AUTH !== "true") {
    redirect("/intake");
  }
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}