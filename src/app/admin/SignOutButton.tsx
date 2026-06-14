"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={signOut}
      className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium transition hover:bg-muted"
    >
      <LogOut className="h-4 w-4" />
      Sign out
    </button>
  );
}
