import { useEffect, useMemo } from 'react';
import { useAccount } from './useAccount';
import { useBridgeApiChainId } from './useBridgeApiChainId';
import { DRT_CHAIN_IDS } from '../../constants';
import { useWeb3App } from '../context/useWeb3App.ts';
import { useGetAllTokensQuery } from '../queries/useGetAllTokens.query';
import {
  useInvalidateDrtTokensBalancesQuery,
  useGetDrtTokensBalancesQuery
} from '../queries/useGetDrtTokensBalances.query';
import {
  useInvalidateEvmTokensBalances,
  useGetNonDrtTokensBalancesQuery
} from '../queries/useGetNonDrtTokensBalances.query';

export const useFetchTokens = ({
  drtAddress,
  drtApiURL,
  refetchTrigger
}: {
  drtAddress?: string;
  drtApiURL: string;
  refetchTrigger?: number;
}) => {
  const bridgeApiChainId = useBridgeApiChainId();
  const account = useAccount();
  const { nativeAuthToken, bridgeOnly } = useWeb3App();
  const invalidateDrtTokensBalancesQuery =
    useInvalidateDrtTokensBalancesQuery();
  const invalidateEvmTokensBalances = useInvalidateEvmTokensBalances();

  const {
    data: tokens,
    isLoading: isTokensLoading,
    isError: isTokensError
  } = useGetAllTokensQuery({
    nativeAuthToken,
    bridgeOnly
  });

  const nonDrtTokens = useMemo(
    () =>
      tokens?.filter(
        (token) =>
          !DRT_CHAIN_IDS.includes(token.chainId.toString()) &&
          token.chainId.toLowerCase() !== 'fiat'
      ),
    [tokens]
  );

  const drtTokens = useMemo(
    () =>
      tokens?.filter((token) =>
        DRT_CHAIN_IDS.includes(token.chainId.toString())
      ),
    [tokens]
  );

  const {
    data: nonDrtTokensBalances,
    isLoading: isLoadingNonDrtTokensBalances,
    isError: isErrorNonDrtTokensBalances
  } = useGetNonDrtTokensBalancesQuery({
    tokens: nonDrtTokens ?? [],
    chainId: bridgeApiChainId
  });

  const {
    data: drtTokensBalances,
    isLoading: isLoadingDrtTokensBalances,
    isError: isErrorDrtTokensBalances
  } = useGetDrtTokensBalancesQuery({
    tokens: drtTokens ?? [],
    drtAddress,
    apiURL: drtApiURL
  });

  const drtTokensWithBalances = useMemo(() => {
    return drtTokens?.map((token) => {
      const foundToken = drtTokensBalances?.find(
        (drtToken) =>
          drtToken.address.toLowerCase() === token.address.toLowerCase()
      );

      if (!foundToken) {
        return {
          ...token,
          balance: '0'
        };
      }

      return {
        ...foundToken,
        balance: foundToken.balance.toString()
      };
    });
  }, [drtTokens, drtTokensBalances]);

  const nonDrtTokensWithBalances = useMemo(() => {
    return nonDrtTokens?.map((token) => {
      const foundToken = nonDrtTokensBalances?.find(
        (nonDrtToken) =>
          nonDrtToken.address.toLowerCase() === token.address.toLowerCase() &&
          nonDrtToken.chainId.toLowerCase() === token.chainId.toLowerCase()
      );

      if (!foundToken) {
        return {
          ...token,
          balance: '0'
        };
      }

      return {
        ...foundToken,
        balance: foundToken.balance.toString()
      };
    });
  }, [nonDrtTokens, nonDrtTokensBalances]);

  useEffect(() => {
    if (drtAddress) {
      invalidateDrtTokensBalancesQuery();
    }
  }, [refetchTrigger, drtAddress, invalidateDrtTokensBalancesQuery]);

  useEffect(() => {
    if (!account.address) {
      return;
    }

    invalidateEvmTokensBalances();
  }, [
    refetchTrigger,
    bridgeApiChainId,
    account.address,
    invalidateEvmTokensBalances
  ]);

  return {
    isTokensLoading,
    isTokensError,
    isLoadingEvmTokensBalances: isLoadingNonDrtTokensBalances,
    isErrorEvmTokensBalances: isErrorNonDrtTokensBalances,
    evmTokensWithBalances: nonDrtTokensWithBalances,
    isLoadingDrtTokensBalances,
    isErrorDrtTokensBalances,
    drtTokensWithBalances,
    tokens
  };
};
