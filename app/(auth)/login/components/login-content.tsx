import { Suspense } from "react";

import LoginForm from "@/app/(auth)/login/components/LoginForm";

export default function LoginContent() {
  return (
    <div>
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </div>
  );
}