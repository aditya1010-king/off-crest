"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { OwnerLogoutButton } from "@/components/owner/OwnerLogoutButton";

export default function OwnerOrdersError({ error }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Owner orders dashboard error:", error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center px-5 bg-ink">
      <div className="text-center max-w-md">
        <AlertTriangle size={40} className="text-crest-red mx-auto mb-5" strokeWidth={1.3} />
        <h1 className="font-display text-2xl mb-3">Couldn&apos;t load orders</h1>
        <p className="opacity-60 text-sm mb-8">
          The dashboard couldn&apos;t connect to the database. Check that <code className="font-mono text-xs bg-charcoal px-1.5 py-0.5 rounded-sm">SUPABASE_URL</code> and{" "}
          <code className="font-mono text-xs bg-charcoal px-1.5 py-0.5 rounded-sm">SUPABASE_SERVICE_ROLE_KEY</code> are set correctly in your environment.
        </p>
        <div className="flex items-center justify-center gap-4">
          <OwnerLogoutButton />
        </div>
      </div>
    </main>
  );
}
