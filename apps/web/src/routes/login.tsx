import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import SignInForm from "@/components/sign-in-form";
import SignUpForm from "@/components/sign-up-form";

export const Route = createFileRoute("/login")({
  component: RouteComponent,
});

type AuthMode = "sign-in" | "sign-up";

function RouteComponent() {
  const [mode, setMode] = useState<AuthMode>("sign-in");

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      <div className="w-full md:w-[40%] bg-white p-6 md:p-12 flex flex-col justify-between border-r border-gray-100">
        <BrandLogo className="w-fit" />

        <div className="hidden md:block my-auto max-w-sm">
          <h2 className="text-3xl font-medium tracking-tight mb-4 text-[#111]">
            Welcome to the future of people ops.
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed font-light">
            Manage your team effortlessly without the manual overhead. Let Taito.ai do the heavy
            lifting.
          </p>
        </div>

        <div className="hidden md:block text-xs text-gray-400">
          © {new Date().getFullYear()} Taito.ai. All rights reserved.
        </div>
      </div>

      <div className="w-full md:w-[60%] flex items-center justify-center p-6 md:p-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gray-100/50 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-gray-50/50 rounded-full blur-[80px]" />
        </div>

        <div className="w-full max-w-[400px] relative z-10">
          {mode === "sign-in" ? (
            <SignInForm onSwitchToSignUp={() => setMode("sign-up")} />
          ) : (
            <SignUpForm onSwitchToSignIn={() => setMode("sign-in")} />
          )}
        </div>
      </div>
    </div>
  );
}
