import { PublicKey } from '@solana/web3.js';
import { address as btcAddress, networks } from 'bitcoinjs-lib';
import { isAddress as isEvmAddress } from 'viem';
import { ChainType } from '../types/chainType';

// DRT bech32 addresses: prefix 'drt1', 58 bech32 chars, total 62 chars
const DRT_ADDRESS_REGEX = /^drt1[0-9a-z]{58}$/;
// Sui normalized addresses: 0x + exactly 64 hex chars (32 bytes)
const SUI_ADDRESS_REGEX = /^0x[0-9a-fA-F]{64}$/;

const BURN_ADDRESSES = new Set([
  // EVM all-zero (20 bytes)
  '0x0000000000000000000000000000000000000000',
  // Sui all-zero (32 bytes)
  '0x0000000000000000000000000000000000000000000000000000000000000000',
  // DharitrI dead address
  'drt1deaddeaddeaddeaddeaddeaddeaddeaddeaddeaddeaddeaddeaqksct7k',
  // BTC
  '1111111111111111111114oLvT2'
]);

const isBurnAddress = (address: string): boolean => {
  const lower = address.toLowerCase();
  return BURN_ADDRESSES.has(lower) || BURN_ADDRESSES.has(address);
};

export const isValidAddressForChainType = (
  address: string | undefined,
  chainType: ChainType | undefined
): boolean => {
  if (!address || !chainType) {
    return false;
  }
  if (isBurnAddress(address)) {
    return false;
  }
  try {
    switch (chainType) {
      case ChainType.evm:
        return isEvmAddress(address);
      case ChainType.drt:
        return DRT_ADDRESS_REGEX.test(address);
      case ChainType.sol:
        try {
          new PublicKey(address);
          return true;
        } catch {
          return false;
        }
      case ChainType.sui:
        return SUI_ADDRESS_REGEX.test(address);
      case ChainType.btc:
        try {
          btcAddress.toOutputScript(address, networks.bitcoin);
          return true;
        } catch {
          return false;
        }
      default:
        return false;
    }
  } catch {
    return false;
  }
};
