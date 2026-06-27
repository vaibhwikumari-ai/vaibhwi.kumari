"use client";

import { useState } from "react";
import { hello } from "@/hooks/contract";

export default function Contract() {
  const [name, setName] = useState("");
  const [result, setResult] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleHello = async () => {
    if (!name.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await hello(name.trim());
      setResult(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Transaction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md mx-auto">
      <div className="w-full space-y-2">
        <label
          htmlFor="name-input"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Enter your name
        </label>
        <div className="flex gap-2">
          <input
            id="name-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleHello()}
            placeholder="e.g. Stellar Dev"
            className="flex-1 px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleHello}
            disabled={loading || !name.trim()}
            className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-500 disabled:opacity-50 transition-colors"
          >
            {loading ? "Sending..." : "Say Hello"}
          </button>
        </div>
      </div>

      {error && (
        <div className="w-full p-4 text-sm text-red-700 bg-red-100 dark:bg-red-900/30 dark:text-red-400 rounded-lg">
          {error}
        </div>
      )}

      {result && (
        <div className="w-full p-4 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
          <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-2">
            Contract Response
          </h3>
          <p className="text-lg text-zinc-900 dark:text-zinc-100">
            {result.join(" ")}
          </p>
        </div>
      )}
    </div>
  );
}
