import { Button } from "@bttr-saas/ui/components/button";
import { useForm } from "@tanstack/react-form";
import z from "zod";

import { authClient } from "@/lib/auth-client";

import Loader from "./loader";
import {
  AuthFieldLabel,
  AuthFormField,
  AuthFormFooter,
  AuthFormShell,
} from "./auth/auth-form-primitives";
import { useAuthNavigation } from "./auth/use-auth-form";

export default function SignInForm({ onSwitchToSignUp }: { onSwitchToSignUp: () => void }) {
  const { isPending, handleAuthError, handleAuthSuccess } = useAuthNavigation();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      await authClient.signIn.email(
        {
          email: value.email,
          password: value.password,
        },
        {
          onSuccess: () => handleAuthSuccess("Sign in successful"),
          onError: handleAuthError,
        },
      );
    },
    validators: {
      onSubmit: z.object({
        email: z.email("Invalid email address"),
        password: z.string().min(8, "Password must be at least 8 characters"),
      }),
    },
  });

  if (isPending) {
    return <Loader />;
  }

  return (
    <AuthFormShell
      title="Log in"
      description="Enter your email and password to access your account"
      footer={
        <AuthFormFooter
          prompt="Don't have an account?"
          actionLabel="Sign up"
          onAction={onSwitchToSignUp}
        />
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="space-y-5"
      >
        <form.Field name="email">
          {(field) => (
            <AuthFormField
              name={field.name}
              label={<AuthFieldLabel htmlFor={field.name}>Email</AuthFieldLabel>}
              type="email"
              placeholder="you@company.com"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={field.handleChange}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

        <form.Field name="password">
          {(field) => (
            <AuthFormField
              name={field.name}
              label={
                <div className="flex justify-between items-center">
                  <AuthFieldLabel htmlFor={field.name}>Password</AuthFieldLabel>
                  <a href="#" className="text-xs text-gray-500 hover:text-[#111] transition-colors">
                    Forgot password?
                  </a>
                </div>
              }
              type="password"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={field.handleChange}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

        <form.Subscribe
          selector={(state) => ({ canSubmit: state.canSubmit, isSubmitting: state.isSubmitting })}
        >
          {({ canSubmit, isSubmitting }) => (
            <Button
              type="submit"
              className="w-full h-11 bg-[#111] text-white hover:bg-black rounded-[6px] text-sm font-medium mt-6 transition-colors"
              disabled={!canSubmit || isSubmitting}
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          )}
        </form.Subscribe>
      </form>
    </AuthFormShell>
  );
}
