"use client";

import {
  Client,
  networks,
} from "contract";
import type { SignTransaction } from "@stellar/stellar-sdk/contract";
import { signTransaction } from "@stellar/freighter-api";
import {
  NETWORK_PASSPHRASE,
  RPC_URL,
} from "@/lib/utils";

function createClient(publicKey?: string): Client {
  const signTx: SignTransaction = async (xdr: string, opts?: { networkPassphrase?: string; address?: string }) => {
    const { signedTxXdr } = await signTransaction(xdr, {
      networkPassphrase: opts?.networkPassphrase ?? NETWORK_PASSPHRASE,
    });
    return { signedTxXdr };
  };

  return new Client({
    contractId: networks.testnet.contractId,
    networkPassphrase: NETWORK_PASSPHRASE,
    rpcUrl: RPC_URL,
    publicKey,
    signTransaction: signTx,
    allowHttp: false,
  });
}

export async function hello(to: string, publicKey?: string): Promise<string[]> {
  const client = createClient(publicKey);
  const tx = await client.hello({ to });
  return tx.result;
}
