import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@bttr-saas/ui/components/dropdown-menu";
import { Skeleton } from "@bttr-saas/ui/components/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react";

import { authClient } from "@/lib/auth-client";

function getInitials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "U"
  );
}

function UserAvatar({ name, image }: { name: string; image?: string | null }) {
  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className="h-9 w-9 rounded-full object-cover ring-2 ring-gray-100"
      />
    );
  }

  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111] text-xs font-semibold text-white ring-2 ring-gray-100">
      {getInitials(name)}
    </div>
  );
}

export function UserMenuSkeleton() {
  return (
    <div className="flex items-center gap-6">
      <Skeleton className="h-5 w-12" />
      <Skeleton className="h-10 w-28 rounded-[6px]" />
    </div>
  );
}

export function UserMenuGuest() {
  return (
    <div className="flex items-center gap-6 text-[14px] font-medium">
      <Link to="/login" className="text-[#111] hover:text-black/60 transition-colors">
        Log in
      </Link>
      <button
        type="button"
        className="bg-[#111] text-white px-5 py-2.5 rounded-[6px] hover:bg-black/90 transition-colors"
      >
        Join waitlist
      </button>
    </div>
  );
}

type UserMenuAccountProps = {
  name: string;
  email: string;
  image?: string | null;
};

export function UserMenuAccount({ name, email, image }: UserMenuAccountProps) {
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="flex items-center gap-2 rounded-full outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#111]/20"
            aria-label="Open account menu"
          />
        }
      >
        <UserAvatar name={name} image={image} />
        <span className="hidden sm:block max-w-[120px] truncate text-[14px] font-medium text-[#111]">
          {name}
        </span>
        <ChevronDown className="hidden sm:block h-4 w-4 text-gray-400" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-lg bg-white">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-[#111]">{name}</span>
              <span className="text-xs text-gray-500 truncate">{email}</span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="cursor-pointer"
            onClick={() => {
              navigate({ to: "/dashboard" });
            }}
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            className="cursor-pointer"
            onClick={() => {
              authClient.signOut({
                fetchOptions: {
                  onSuccess: () => {
                    navigate({ to: "/" });
                  },
                },
              });
            }}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function UserMenu() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <UserMenuSkeleton />;
  }

  if (!session) {
    return <UserMenuGuest />;
  }

  return (
    <UserMenuAccount
      name={session.user.name}
      email={session.user.email}
      image={session.user.image}
    />
  );
}
