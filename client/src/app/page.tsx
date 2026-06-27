import Navbar from "@/components/Navbar";
import Contract from "@/components/Contract";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              Soroban Contract Demo
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Interact with the deployed{" "}
              <code className="px-1 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-indigo-600 dark:text-indigo-400">
                hello
              </code>{" "}
              contract on Stellar Testnet.
            </p>
          </div>
          <Contract />
        </div>
      </main>
      <footer className="py-4 text-center text-xs text-zinc-400">
        Powered by Soroban &middot; Stellar Testnet
      </footer>
    </div>
  );
}
