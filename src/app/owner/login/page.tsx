import { AlertCircle, Lock } from "lucide-react";
import { ownerLoginAction } from "../actions";

export default function OwnerLoginPage({
  searchParams,
}: {
  searchParams: { next?: string; error?: string };
}) {
  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-24 bg-ink">
      <form
        action={ownerLoginAction}
        className="w-full max-w-sm p-8 rounded-md bg-charcoal border-2 border-charcoal-light"
      >
        <div className="w-11 h-11 rounded-full bg-ink flex items-center justify-center mb-5">
          <Lock size={18} className="text-crest-red" />
        </div>
        <h1 className="font-display text-3xl mb-2 text-paper">Owner Access</h1>
        <p className="text-sm opacity-60 mb-6">Enter the dashboard password to view and manage orders.</p>

        {searchParams.error && (
          <div className="flex items-center gap-2 mb-5 p-3 rounded-sm bg-crest-red/10 border border-crest-red text-xs" role="alert">
            <AlertCircle size={14} className="text-crest-red flex-shrink-0" />
            <span>Incorrect password. Try again.</span>
          </div>
        )}

        <input type="hidden" name="next" value={searchParams.next ?? "/owner/orders"} />

        <label htmlFor="password" className="font-mono text-xs uppercase tracking-widest opacity-60 block mb-2">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          className="w-full bg-ink border-2 border-charcoal-light focus:border-crest-red outline-none rounded-sm py-3 px-4 text-sm mb-6 text-paper"
        />

        <button
          type="submit"
          className="w-full font-mono text-sm font-bold uppercase tracking-wider px-7 py-3.5 rounded-sm bg-crest-red text-paper shadow-panel hover:-translate-y-0.5 transition-transform"
        >
          Enter Dashboard
        </button>
      </form>
    </main>
  );
}
