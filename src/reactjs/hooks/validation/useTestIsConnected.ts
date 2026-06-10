import { useCallback } from 'react';
import { TestContext } from 'yup';
import { getDrtChainId } from '../../../helpers/getDrtChainId';
import { TokenType } from '../../../types/token';
import { useAccount } from '../useAccount';

export const useTestIsConnected = ({
  isDrtConnected
}: {
  isDrtConnected: boolean;
}) => {
  const { address } = useAccount();

  return useCallback(
    <T extends string | undefined>(_value: T, context: TestContext) => {
      const firstToken = context.parent.firstToken as TokenType | undefined;
      const drtChainId = getDrtChainId();
      const isFromDrtChain = firstToken?.chainId === drtChainId;

      const isConnected = isFromDrtChain ? isDrtConnected : Boolean(address);

      if (isConnected) {
        return true;
      }

      return context.createError({
        message: 'Please connect your wallet',
        path: context.path
      });
    },
    [address, isDrtConnected]
  );
};
