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

export default function SignUpForm({ onSwitchToSignIn }: { onSwitchToSignIn: () => void }) {
  const { isPending, handleAuthError, handleAuthSuccess } = useAuthNavigation();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
    onSubmit: async ({ value }) => {
      await authClient.signUp.email(
        {
          email: value.email,
          password: value.password,
          name: value.name,
        },
        {
          onSuccess: () => handleAuthSuccess("Sign up successful"),
          onError: handleAuthError,
        },
      );
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, "Name must be at least 2 characters"),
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
      title="Create account"
      description="Sign up to automate your people operations"
      footer={
        <AuthFormFooter
          prompt="Already have an account?"
          actionLabel="Log in"
          onAction={onSwitchToSignIn}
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
        <form.Field name="name">
          {(field) => (
            <AuthFormField
              name={field.name}
              label={<AuthFieldLabel htmlFor={field.name}>Full Name</AuthFieldLabel>}
              placeholder="Jane Doe"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={field.handleChange}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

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
              label={<AuthFieldLabel htmlFor={field.name}>Password</AuthFieldLabel>}
              type="password"
              placeholder="••••••••"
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
              {isSubmitting ? "Creating account..." : "Sign up"}
            </Button>
          )}
        </form.Subscribe>
      </form>
    </AuthFormShell>
  );
}
