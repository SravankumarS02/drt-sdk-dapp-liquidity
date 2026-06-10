import { useFetchTokens } from './useFetchTokens';
import { useGetChainsQuery } from '../queries/useGetChains.query';

export const useFetchBridgeData = ({
  refetchTrigger,
  drtAddress,
  drtApiURL
}: {
  refetchTrigger?: number;
  drtAddress?: string;
  drtApiURL: string;
}) => {
  const {
    isTokensError,
    isTokensLoading,
    evmTokensWithBalances,
    isLoadingEvmTokensBalances,
    isErrorDrtTokensBalances,
    drtTokensWithBalances,
    isLoadingDrtTokensBalances,
    isErrorEvmTokensBalances,
    tokens
  } = useFetchTokens({
    drtApiURL,
    drtAddress,
    refetchTrigger
  });

  const {
    data: chains,
    isLoading: isChainsLoading,
    isError: isChainsError
  } = useGetChainsQuery();

  return {
    isTokensError,
    isTokensLoading,
    evmTokensWithBalances,
    isLoadingEvmTokensBalances,
    isErrorDrtTokensBalances,
    drtTokensWithBalances,
    isLoadingDrtTokensBalances,
    isErrorEvmTokensBalances,
    chains,
    isChainsLoading,
    isChainsError,
    tokens
  };
};
