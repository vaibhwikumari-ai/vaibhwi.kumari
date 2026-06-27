import {
  isConnected,
  isAllowed,
  setAllowed,
  getAddress,
  signTransaction,
} from "@stellar/freighter-api";

export type WalletState = {
  address: string | null;
  isConnected: boolean;
};

export async function getWalletState(): Promise<WalletState> {
  try {
    const connected = await isConnected();
    if (!connected.isConnected) {
      return { address: null, isConnected: false };
    }
    const allowed = await isAllowed();
    if (!allowed.isAllowed) {
      return { address: null, isConnected: false };
    }
    const addr = await getAddress();
    return { address: addr.address, isConnected: true };
  } catch {
    return { address: null, isConnected: false };
  }
}

export async function connectWallet(): Promise<WalletState> {
  try {
    const connected = await isConnected();
    if (!connected.isConnected) {
      throw new Error("Freighter not detected. Please install Freighter.");
    }
    const allowed = await setAllowed();
    if (!allowed.isAllowed) {
      throw new Error("Please allow this app in Freighter.");
    }
    const addr = await getAddress();
    return { address: addr.address, isConnected: true };
  } catch (e) {
    throw e;
  }
}

export async function signAndSend(
  xdr: string,
  networkPassphrase: string
): Promise<string> {
  const { signedTxXdr } = await signTransaction(xdr, {
    networkPassphrase,
  });
  return signedTxXdr;
}

export const NETWORK_PASSPHRASE = "Test SDF Network ; September 2015";
export const RPC_URL = "https://soroban-testnet.stellar.org";
export const CONTRACT_ADDRESS =
  "CBBLFK3LVFNEIBLA3EJIAYQ3V276XJVSO3PXTK5MHN2UHMYCUMESN2YF";
