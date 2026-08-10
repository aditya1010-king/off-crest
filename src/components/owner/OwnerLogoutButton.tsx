"use client";

import { LogOut } from "lucide-react";
import { ownerLogoutAction } from "@/app/owner/actions";

export function OwnerLogoutButton() {
  return (
    <form action={ownerLogoutAction}>
      <button
        type="submit"
        className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider opacity-70 hover:opacity-100 transition-opacity"
      >
        <LogOut size={14} /> Log Out
      </button>
    </form>
  );
}
