import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { useCallback, useMemo } from 'react';
import { DrtTokenType, TokenType } from '../../types/token';
import { useWeb3App } from '../context/useWeb3App';

export const useGetDrtTokensBalancesQuery = ({
  tokens,
  drtAddress,
  apiURL
}: {
  tokens: TokenType[];
  drtAddress?: string;
  apiURL: string;
}) => {
  const { nativeAuthToken } = useWeb3App();

  const tokenIdentifiers = useMemo(() => {
    return tokens.map(({ address }) => address);
  }, [tokens]);
  const url = `${apiURL}/accounts/${drtAddress}/tokens?identifiers=${tokenIdentifiers}`;

  const config: AxiosRequestConfig = {
    headers: {
      Authorization: `Bearer ${nativeAuthToken}`
    },
    timeout: 3000
  };

  const queryFn = async () => {
    const { data } = await axios.get<DrtTokenType[]>(url, config);

    return data.map((asset) => {
      const foundToken = tokens.find(
        (token) =>
          token.address.toLowerCase() === asset.identifier.toLowerCase()
      );

      if (!foundToken) {
        throw new Error('Token not found');
      }

      return {
        ...foundToken,
        balance: asset.balance?.toString() ?? '0',
        address: asset.identifier,
        symbol: asset.ticker ?? foundToken.symbol
      };
    });
  };

  const retry = (_failureCount: number, error: AxiosError) => {
    return error.response?.status === 404;
  };

  return useQuery({
    queryKey: ['drt-tokens-balances', drtAddress, tokenIdentifiers.sort()],
    queryFn,
    retry,
    enabled: Boolean(drtAddress) && tokenIdentifiers.length > 0,
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: true,
    refetchInterval: 20000,
    refetchOnReconnect: 'always',
    gcTime: 0
  });
};

export function useInvalidateDrtTokensBalancesQuery() {
  const queryClient = useQueryClient();
  return useCallback(() => {
    queryClient.invalidateQueries({
      queryKey: ['drt-tokens-balances']
    });
  }, [queryClient]);
}
