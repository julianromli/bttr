import { Input } from "@bttr-saas/ui/components/input";
import { Label } from "@bttr-saas/ui/components/label";
import type { ReactNode } from "react";

const inputClassName =
  "rounded-[6px] border-gray-200 focus-visible:ring-[#111] focus-visible:ring-offset-0 focus-visible:border-[#111] h-11";

type AuthFormFieldProps = {
  name: string;
  label: ReactNode;
  type?: string;
  placeholder?: string;
  value: string;
  onBlur: () => void;
  onChange: (value: string) => void;
  errors: Array<{ message?: string } | undefined>;
};

export function AuthFormField({
  name,
  label,
  type = "text",
  placeholder,
  value,
  onBlur,
  onChange,
  errors,
}: AuthFormFieldProps) {
  return (
    <div className="space-y-2">
      {label}
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onBlur={onBlur}
        onChange={(e) => onChange(e.target.value)}
        className={inputClassName}
      />
      {errors.map((error) => (
        <p key={error?.message} className="text-red-500 text-xs mt-1">
          {error?.message}
        </p>
      ))}
    </div>
  );
}

export function AuthFieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <Label htmlFor={htmlFor} className="text-[#111] font-medium text-sm">
      {children}
    </Label>
  );
}

type AuthFormShellProps = {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthFormShell({ title, description, children, footer }: AuthFormShellProps) {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-medium tracking-tight text-[#111] mb-2">{title}</h1>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
      {children}
      {footer}
    </div>
  );
}

type AuthFormFooterProps = {
  prompt: string;
  actionLabel: string;
  onAction: () => void;
};

export function AuthFormFooter({ prompt, actionLabel, onAction }: AuthFormFooterProps) {
  return (
    <div className="mt-8 text-center text-sm text-gray-500">
      {prompt}{" "}
      <button
        type="button"
        onClick={onAction}
        className="text-[#111] font-medium hover:underline focus:outline-none"
      >
        {actionLabel}
      </button>
    </div>
  );
}
