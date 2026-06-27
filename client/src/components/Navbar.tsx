"use client";

import { useState, useEffect, useCallback } from "react";
import { getWalletState, connectWallet } from "@/lib/utils";
import type { WalletState } from "@/lib/utils";

export default function Navbar() {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    isConnected: false,
  });
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    getWalletState().then(setWallet);
  }, []);

  const handleConnect = useCallback(async () => {
    setConnecting(true);
    try {
      const state = await connectWallet();
      setWallet(state);
    } catch (e) {
      alert(e instanceof Error ? e.message : "Failed to connect");
    } finally {
      setConnecting(false);
    }
  }, []);

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
      <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
        Soroban Hello Contract
      </h1>
      <div>
        {wallet.isConnected && wallet.address ? (
          <span className="text-sm text-zinc-500 dark:text-zinc-400 font-mono">
            {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
          </span>
        ) : (
          <button
            onClick={handleConnect}
            disabled={connecting}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-500 disabled:opacity-50 transition-colors"
          >
            {connecting ? "Connecting..." : "Connect Freighter"}
          </button>
        )}
      </div>
    </nav>
  );
}
